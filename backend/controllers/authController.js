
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

// Configure Nodemailer lazily so missing mail credentials produce a clear API
// response instead of breaking backend startup. Gmail uses Nodemailer's
// built-in service transport and does not need SMTP host/port settings.
function createEmailTransporter() {
  const service = process.env.EMAIL_SERVICE || (process.env.EMAIL_APP_PASSWORD ? "gmail" : "");
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const password = process.env.EMAIL_APP_PASSWORD || process.env.SMTP_PASS;

  if (service) {
    if (!user || !password) {
      throw new Error("Configure EMAIL_USER and EMAIL_APP_PASSWORD for the Nodemailer email service.");
    }

    return nodemailer.createTransport({ service, auth: { user, pass: password } });
  }

  if (!process.env.SMTP_HOST || !user || !password) {
    throw new Error("Configure EMAIL_SERVICE=gmail, EMAIL_USER, and EMAIL_APP_PASSWORD to send recovery codes.");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass: password }
  });
}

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
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }

    const user = await User.findOne({ email });
    const genericMessage = "If an account exists for this email, a verification code will be sent.";
    if (!user) return res.json({ message: genericMessage });

    const now = Date.now();
    const lastSent = user.resetPasswordOtpLastSent?.getTime();
    if (lastSent && now - lastSent < 60_000) {
      return res.json({ message: genericMessage });
    }

    const otp = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
    user.resetPasswordOtpHash = crypto.createHash("sha256").update(otp).digest("hex");
    user.resetPasswordOtpExpires = new Date(now + 10 * 60 * 1000);
    user.resetPasswordOtpAttempts = 0;
    user.resetPasswordOtpLastSent = new Date(now);
    await user.save();

    try {
      const transporter = createEmailTransporter();
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER || process.env.SMTP_USER,
        to: user.email,
        subject: "Your AhaarFlow verification code",
        text: `Your AhaarFlow password reset code is ${otp}. It expires in 10 minutes. If you did not request it, you can ignore this email.`,
        html: `<div style="font-family:Arial,sans-serif;color:#26382e;max-width:520px;margin:auto;padding:28px"><h2 style="color:#205a3a">Reset your password</h2><p>Hello,</p><p>Enter this verification code in AhaarFlow to choose a new password:</p><p style="font-size:32px;font-weight:700;letter-spacing:8px;color:#205a3a;background:#edf5e9;padding:18px;text-align:center;border-radius:12px">${otp}</p><p>This code expires in 10 minutes and can only be used once.</p><p>If you did not request a password reset, you can ignore this email.</p></div>`
      });
    } catch (emailError) {
      console.error("Password reset email delivery failed:", emailError.message);
      user.resetPasswordOtpHash = null;
      user.resetPasswordOtpExpires = null;
      user.resetPasswordOtpAttempts = 0;
      await user.save();
      return res.status(503).json({ message: "We couldn't send the code right now. Check the email service settings and try again later." });
    }

    return res.json({ message: genericMessage });
  } catch (error) {
    console.error("Forgot password error:", error.message);
    return res.status(500).json({ message: "Unable to start password reset right now." });
  }
};


// ================= RESET PASSWORD =================

export const resetPassword = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(req.body.otp || "").trim();
    const { password } = req.body;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: "Enter the email address and 6-digit code." });
    }

    if (!password || !isValidPassword(password)) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters, including uppercase, lowercase, a number and a special character."
      });
    }

    const user = await User.findOne({ email });
    if (!user || !user.resetPasswordOtpHash || !user.resetPasswordOtpExpires) {
      return res.status(400).json({ message: "That code is invalid or expired. Request a new code and try again." });
    }

    if (user.resetPasswordOtpExpires.getTime() <= Date.now()) {
      user.resetPasswordOtpHash = null;
      user.resetPasswordOtpExpires = null;
      user.resetPasswordOtpAttempts = 0;
      await user.save();
      return res.status(400).json({ message: "That code has expired. Request a new code and try again." });
    }

    if (Number(user.resetPasswordOtpAttempts || 0) >= 5) {
      return res.status(429).json({ message: "Too many incorrect codes. Request a new code to continue." });
    }

    const submittedHash = crypto.createHash("sha256").update(otp).digest();
    const expectedHash = Buffer.from(user.resetPasswordOtpHash, "hex");
    const matches = expectedHash.length === submittedHash.length && crypto.timingSafeEqual(expectedHash, submittedHash);
    if (!matches) {
      user.resetPasswordOtpAttempts = Number(user.resetPasswordOtpAttempts || 0) + 1;
      await user.save();
      return res.status(400).json({ message: "That code is incorrect. Check the email and try again." });
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordOtpHash = null;
    user.resetPasswordOtpExpires = null;
    user.resetPasswordOtpAttempts = 0;
    user.resetPasswordOtpLastSent = null;

    await user.save();

    return res.json({ message: "Password updated. You can now sign in with your new password." });

  } catch (error) {
    console.error("Reset password error:", error.message);
    return res.status(500).json({ message: "Unable to reset your password right now." });
  }
};
