import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";
import reportRoutes from "./routes/report.routes.js";
import userRoutes from "./routes/user.routes.js";
import path from "path";
import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();
connectDB();

const app = express();

// Global Shield Security Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use("/api/v1/tickets", ticketRoutes);
app.use("/api/v1/reports", reportRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));


// Safeguard core authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutes
  max: 100,
  message: "Sustained high volume access requests blocked from current network IP routing."
});

// Routing Interfaces
app.use("/api/v1/auth", authLimiter, authRoutes);

// Fallback Route Handling
app.use("*", (req, res, next) => {
  res.status(404).json({ success: false, message: "Target system microservice route unavailable." });
});

// Global Centralized Error Catching Middleware Pipeline
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`BLW Automation Backend live in ${process.env.NODE_ENV} environment configuration on Port ${PORT}`);
});