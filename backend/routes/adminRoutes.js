import express from "express";

import {
  getDashboardStats,
  getAllUsers,
  getAllDonations
} from "../controllers/adminController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);
router.get("/donations", getAllDonations);

export default router;