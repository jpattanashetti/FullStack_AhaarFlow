import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    foodDonation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodDonation",
      required: true
    },
    ngo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    requestedQuantity: {
      type: Number,
      required: true,
      min: 1
    },
    message: String,
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "collected", "completed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);