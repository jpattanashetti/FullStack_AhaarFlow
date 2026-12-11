import User from "../models/User.js";
import FoodDonation from "../models/FoodDonation.js";
import Request from "../models/Request.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [users, donors, ngos, donations, requests, completed] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "donor" }),
        User.countDocuments({ role: "ngo" }),
        FoodDonation.countDocuments(),
        Request.countDocuments(),
        Request.countDocuments({ status: "completed" })
      ]);

    res.json({
      users,
      donors,
      ngos,
      donations,
      requests,
      completed
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllDonations = async (req, res) => {
  try {
    const donations = await FoodDonation.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};