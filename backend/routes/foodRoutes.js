import express from "express";
import {
  addFood,
  getFood,
  getFoodForNGO,
  getMyFood,
  deleteFood
} from "../controllers/foodController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, authorize("ngo"), getFood);

router.get("/ngo", protect, authorize("ngo"), getFoodForNGO);

router.post("/", protect, authorize("donor"), addFood);

router.get("/my", protect, authorize("donor"), getMyFood);

router.delete("/:id", protect, authorize("donor"), deleteFood);

export default router;
