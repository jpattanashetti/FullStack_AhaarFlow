
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["donor", "ngo", "admin"],
      default: "donor"
    },

    address: {
      type: String,
      required: true
    },

    organizationName: {
      type: String,
      trim: true
    },

    location: {
      latitude: Number,
      longitude: Number
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    // Email OTP password reset fields (store only a hash of the code).
    resetPasswordOtpHash: {
      type: String,
      default: null
    },

    resetPasswordOtpExpires: {
      type: Date,
      default: null
    },

    resetPasswordOtpAttempts: {
      type: Number,
      default: 0
    },

    resetPasswordOtpLastSent: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

// Unique email across all account roles.
userSchema.index(
  { email: 1 },
  { unique: true }
);

// Unique name, ignoring uppercase/lowercase differences.
userSchema.index(
  { name: 1 },
  {
    unique: true,
    collation: { locale: "en", strength: 2 }
  }
);

export default mongoose.model("User", userSchema);
