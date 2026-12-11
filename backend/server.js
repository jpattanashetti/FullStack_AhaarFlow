import "dotenv/config";
import cors from "cors";
import express from "express";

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
    status: "ok"
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admin", adminRoutes);

// Connect Database and Start Server
await connectDB();

app.listen(port, () => {
  console.log(`AhaarFlow API listening on port ${port}`);
});
