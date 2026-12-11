
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { verifyFirebaseIdToken } from "../utils/firebaseAdmin.js";

// Password validation
function isValidPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
}

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// ================= REGISTER USER =================

export const registerUser = async (req, res) => {
  try {
    let {
      name,
      email,
      password,
      phone,
      role,
      address,
      location
    } = req.body;

    if (!name || !email || !password || !phone || !address) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    name = name.trim();
    email = email.trim().toLowerCase();

    if (!/^[\p{L}\s]+$/u.test(name)) {
      return res.status(400).json({
        message: "Name must contain letters and spaces only"
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Enter a valid email address"
      });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters, including uppercase, lowercase, a number and a special character."
      });
    }

    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return res.status(400).json({
        message: "Enter a valid country code and phone number"
      });
    }

    if (role && !["donor", "ngo"].includes(role)) {
      return res.status(400).json({
        message: "Invalid registration role"
      });
    }

    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(409).json({
        message: "This email is already registered. Please use another email."
      });
    }

    const existingName = await User.findOne({ name })
      .collation({ locale: "en", strength: 2 });

    if (existingName) {
      return res.status(409).json({
        message: "This name is already registered. Please use a unique name."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "donor",
      address: address.trim(),
      location
    });

    res.status(201).json({
      message: "Registration successful",
      token: generateToken(user._id),
      user: profilePayload(user)
    });

  } catch (error) {
    console.error("Registration backend error:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];

      return res.status(409).json({
        message: field === "name"
          ? "This name is already registered."
          : "This email is already registered."
      });
    }

    res.status(500).json({
      message: "Registration failed due to a server error."
    });
  }
};


// ================= LOGIN USER =================

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(user._id),
      user: profilePayload(user)
    });

  } catch (error) {
    console.error("Login backend error:", error);

    res.status(500).json({
      message: "Login failed due to a server error."
    });
  }
};

// ================= GOOGLE SIGN-IN =================

export const googleLoginUser = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ message: "Google sign-in token is required." });
    }

    const identity = await verifyFirebaseIdToken(idToken);
    if (!identity.email || !identity.email_verified) {
      return res.status(401).json({ message: "Use a verified Google email to sign in." });
    }

    const user = await User.findOne({ email: identity.email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "No AhaarFlow account uses this Google email. Register first, then sign in with Google." });
    }

    return res.json({
      message: "Google sign-in successful",
      token: generateToken(user._id),
      user: profilePayload(user)
    });
  } catch (error) {
    console.error("Google sign-in error:", error.message);
    const configurationError = error.message?.includes("FIREBASE_SERVICE_ACCOUNT_JSON") || error instanceof SyntaxError;
    return res.status(configurationError ? 503 : 401).json({
      message: configurationError
        ? "Google sign-in is not configured on the server. Add the Firebase Admin service account to the environment."
        : "Google sign-in could not be verified. Please try again."
    });
  }
};

function profilePayload(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    organizationName: user.organizationName || "",
    role: user.role,
    createdAt: user.createdAt
  };
}

export const getCurrentUser = async (req, res) => {
  res.json({ user: profilePayload(req.user) });
};

export const updateCurrentUser = async (req, res) => {
  try {
    const updates = {};
    const { name, email, phone, address, organizationName } = req.body;

    if (name !== undefined) {
      const normalizedName = String(name).trim();
      if (!normalizedName || !/^[\p{L}\s]+$/u.test(normalizedName)) {
        return res.status(400).json({ message: "Name must contain letters and spaces only" });
      }
      const duplicateName = await User.findOne({
        _id: { $ne: req.user._id },
        name: normalizedName
      }).collation({ locale: "en", strength: 2 });
      if (duplicateName) return res.status(409).json({ message: "This name is already in use. Please choose another." });
      updates.name = normalizedName;
    }

    if (email !== undefined) {
      const normalizedEmail = String(email).trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({ message: "Enter a valid email address" });
      }
      const duplicateEmail = await User.findOne({ _id: { $ne: req.user._id }, email: normalizedEmail });
      if (duplicateEmail) return res.status(409).json({ message: "This email is already registered. Please use another email." });
      updates.email = normalizedEmail;
    }

    if (phone !== undefined) {
      const normalizedPhone = String(phone).trim();
      if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
        return res.status(400).json({ message: "Enter a valid phone number with country code, such as +919876543210" });
      }
      updates.phone = normalizedPhone;
    }

    if (address !== undefined) {
      const normalizedAddress = String(address).trim();
      if (!normalizedAddress) return res.status(400).json({ message: "Address cannot be empty" });
      updates.address = normalizedAddress;
    }

    if (organizationName !== undefined && req.user.role === "ngo") {
      updates.organizationName = String(organizationName).trim();
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    res.json({ message: "Profile updated successfully", user: profilePayload(user) });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      return res.status(409).json({ message: field === "name" ? "This name is already in use." : "This email is already registered." });
    }
    res.status(500).json({ message: "Unable to update your profile right now." });
  }
};


// ================= FORGOT PASSWORD =================

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Please enter your registered email"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    // Use the same response whether the email exists or not.
    const successMessage =
      "If an account exists with this email, a password reset link will be sent.";

    if (!user) {
      return res.status(200).json({
        message: successMessage
      });
    }

    // Generate secure random token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Store only the hashed token in MongoDB
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Link expires after 15 minutes
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetLink =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: user.email,
        subject: "AhaarFlow - Password Reset",
        html: `
          <h2>Password Reset Request</h2>
          <p>Hello ${user.name},</p>
          <p>Click the link below to reset your AhaarFlow password.</p>
          <a href="${resetLink}">Reset My Password</a>
          <p>This link expires in 15 minutes.</p>
          <p>If you did not request this, you can ignore this email.</p>
        `
      });
    } catch (emailError) {
      console.error("Reset email error:", emailError);

      user.resetPasswordToken = null;
      user.resetPasswordExpires = null;
      await user.save();

      return res.status(500).json({
        message: "Unable to send reset email. Please try again later."
      });
    }

    res.status(200).json({
      message: successMessage
    });

  } catch (error) {
    console.error("Forgot password error:", error);

    res.status(500).json({
      message: "Unable to process password reset request."
    });
  }
};


// ================= RESET PASSWORD =================

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || !isValidPassword(password)) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters, including uppercase, lowercase, a number and a special character."
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        message: "Reset link is invalid or expired. Please request a new one."
      });
    }

    user.password = await bcrypt.hash(password, 10);

    // Make the reset link unusable after successful reset
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.status(200).json({
      message: "Password reset successful. You can now log in."
    });

  } catch (error) {
    console.error("Reset password error:", error);

    res.status(500).json({
      message: "Unable to reset password."
    });
  }
};
