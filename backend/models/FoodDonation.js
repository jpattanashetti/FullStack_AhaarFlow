
import mongoose from "mongoose";

const foodDonationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    foodName: {
      type: String,
      required: true
    },
    description: String,
    category: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unit: {
      type: String,
      default: "plates"
    },
    expiryDate: {
      type: Date,
      required: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    area: {
      type: String,
      required: true,
      trim: true
    },
    pickupLocation: {
      type: String,
      required: true,
      trim: true
    },
    pickupCoordinates: {
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    },
    image: String,
    status: {
      type: String,
      enum: ["available", "requested", "approved", "completed", "expired"],
      default: "available"
    }
  },
  { timestamps: true }
);

export default mongoose.model("FoodDonation", foodDonationSchema);
