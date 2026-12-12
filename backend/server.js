import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

const app = express();

const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "AhaarFlow API is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: ({
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting"
    })[mongoose.connection.readyState] || "unknown"
  });
});

app.use("/api", async (req, res, next) => {
  if (!process.env.JWT_SECRET) {
    return res.status(503).json({
      message: "The API is missing JWT_SECRET. Add it to the backend deployment environment."
    });
  }

  try {
    await connectDB();
    next();
  } catch (error) {
    console.error(`API database unavailable (${error.name}): ${error.message}`);
    return res.status(503).json({
      message: "The database is unavailable. Check MONGO_URI, the Atlas IP access list, and database credentials."
    });
  }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admin", adminRoutes);

// Start the API even when Atlas is temporarily unavailable. Database-backed
// routes are guarded above and return a useful 503 response until it recovers.
app.listen(port, () => {
  console.log(`AhaarFlow API listening on port ${port}`);
});
