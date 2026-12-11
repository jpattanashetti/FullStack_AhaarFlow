import express from "express";

import {
  createRequest,
  getMyRequests,
  updateRequestStatus,
  updateCollectionStatus
} from "../controllers/requestController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/:foodId",
  protect,
  authorize("ngo"),
  createRequest
);

router.get(
  "/my",
  protect,
  authorize("donor", "ngo"),
  getMyRequests
);

router.patch(
  "/:id/status",
  protect,
  authorize("donor"),
  updateRequestStatus
);

router.patch(
  "/:id/collection",
  protect,
  authorize("ngo"),
  updateCollectionStatus
);

export default router;