
import FoodDonation from "../models/FoodDonation.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

export const addFood = async (req, res) => {
  try {
    const {
      foodName,
      description,
      category,
      quantity,
      unit,
      expiryDate,
      city,
      area,
      pickupLocation,
      pickupCoordinates,
      image
    } = req.body;

    if (
      !foodName?.trim() ||
      !category ||
      !quantity ||
      !expiryDate ||
      !city?.trim() ||
      !area?.trim() ||
      !pickupLocation?.trim() ||
      !pickupCoordinates
    ) {
      return res.status(400).json({
        message: "Please fill all required fields and select a map location."
      });
    }

    const latitude = Number(pickupCoordinates.latitude);
    const longitude = Number(pickupCoordinates.longitude);
    const expiry = new Date(expiryDate);

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({
        message: "Please select a valid pickup location on the map."
      });
    }

    if (
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) <= 0 ||
      Number.isNaN(expiry.getTime()) ||
      expiry <= new Date()
    ) {
      return res.status(400).json({
        message: "Enter a valid quantity and future expiry date/time."
      });
    }

    const donation = await FoodDonation.create({
      donor: req.user._id,
      foodName: foodName.trim(),
      description,
      category,
      quantity: Number(quantity),
      unit,
      expiryDate: expiry,
      city: city.trim(),
      area: area.trim(),
      pickupLocation: pickupLocation.trim(),
      pickupCoordinates: {
        latitude,
        longitude
      },
      image
    });

    const ngos = await User.find({ role: "ngo" }).select("_id");
    if (ngos.length) {
      await Notification.insertMany(ngos.map(ngo => ({
        user: ngo._id,
        message: `New donation posted: ${donation.foodName} (${donation.quantity} ${donation.unit}).`,
        type: "new_donation"
      })));
    }

    res.status(201).json({
      message: "Food donation added successfully",
      donation
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFood = async (req, res) => {
  try {
    const food = await FoodDonation.find({
      status: "available",
      expiryDate: { $gt: new Date() }
    })
      .populate("donor", "name phone address")
      .sort({ createdAt: -1 });

    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFoodForNGO = async (req, res) => {
  try {
    const food = await FoodDonation.find()
      .populate("donor", "name phone address")
      .sort({ createdAt: -1 });

    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyFood = async (req, res) => {
  try {
    const food = await FoodDonation.find({
      donor: req.user._id
    }).sort({ createdAt: -1 });

    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const food = await FoodDonation.findOne({
      _id: req.params.id,
      donor: req.user._id,
      status: "available"
    });

    if (!food) {
      return res.status(404).json({
        message: "Available donation not found"
      });
    }

    await food.deleteOne();

    res.json({ message: "Donation deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
