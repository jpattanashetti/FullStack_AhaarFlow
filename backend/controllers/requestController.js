import Request from "../models/Request.js";
import FoodDonation from "../models/FoodDonation.js";
import Notification from "../models/Notification.js";

export const createRequest = async (req, res) => {
  try {
    const { requestedQuantity, message } = req.body;

    const food = await FoodDonation.findById(req.params.foodId);

    if (!food || food.status !== "available" || food.expiryDate <= new Date()) {
      return res.status(404).json({ message: "Food is not available" });
    }

    if (food.donor.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot request your own donation" });
    }

    if (
      !Number.isInteger(Number(requestedQuantity)) ||
      requestedQuantity <= 0 ||
      requestedQuantity > food.quantity
    ) {
      return res.status(400).json({ message: "Invalid requested quantity" });
    }

    const reservedFood = await FoodDonation.findOneAndUpdate(
      { _id: food._id, status: "available", expiryDate: { $gt: new Date() } },
      { status: "requested" },
      { new: true }
    );
    if (!reservedFood) {
      return res.status(409).json({ message: "This donation has already been requested or is no longer available" });
    }

    let request;
    try {
      request = await Request.create({
      foodDonation: food._id,
      ngo: req.user._id,
      donor: food.donor,
      requestedQuantity: Number(requestedQuantity),
      message
      });
    } catch (error) {
      await FoodDonation.updateOne({ _id: reservedFood._id, status: "requested" }, { status: "available" });
      throw error;
    }

    await Notification.create({
      user: food.donor,
      message: `New food request received for ${food.foodName}`,
      type: "food_request"
    });

    res.status(201).json({
      message: "Food request submitted successfully",
      request
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyRequests = async (req, res) => {
  try {
    const filter = req.user.role === "ngo"
      ? { ngo: req.user._id }
      : { donor: req.user._id };

    const requests = await Request.find(filter)
      .populate("foodDonation")
      .populate("ngo", "name organizationName email phone address")
      .populate("donor", "name email phone address")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid request status" });
    }

    const request = await Request.findOne({
      _id: req.params.id,
      donor: req.user._id,
      status: "pending"
    });

    if (!request) {
      return res.status(404).json({ message: "Pending request not found" });
    }

    const food = await FoodDonation.findById(request.foodDonation);

    if (!food || !["available", "requested"].includes(food.status)) {
      return res.status(409).json({ message: "Donation is no longer available" });
    }

    request.status = status;
    await request.save();

    if (status === "approved") {
      food.status = "approved";
    } else {
      food.status = "available";
    }

    await food.save();

    await Notification.create({
      user: request.ngo,
      message: `Your food request has been ${status}`,
      type: "request_update"
    });

    res.json({
      message: `Request ${status} successfully`,
      request
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCollectionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["collected", "completed"].includes(status)) {
      return res.status(400).json({ message: "Invalid collection status" });
    }

    const request = await Request.findOne({
      _id: req.params.id,
      ngo: req.user._id,
      status: status === "collected" ? "approved" : "collected"
    });

    if (!request) {
      return res.status(404).json({ message: "Request not found or invalid status" });
    }

    request.status = status;
    await request.save();

    if (status === "completed") {
      const food = await FoodDonation.findById(request.foodDonation);

      if (food) {
        food.status = "completed";
        await food.save();
      }
    }

    await Notification.create({
      user: request.donor,
      message: `Food request has been marked as ${status}`,
      type: "collection_update"
    });

    res.json({ message: `Collection marked as ${status}`, request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
