import express from "express";
import { registerUser, loginUser, googleLoginUser, getCurrentUser, updateCurrentUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleLoginUser);
router.get("/me", protect, getCurrentUser);
router.patch("/me", protect, updateCurrentUser);

export default router;
