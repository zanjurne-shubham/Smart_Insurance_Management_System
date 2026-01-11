


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/authRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";
import healthInsuranceRoutes from "./routes/HealthInsuranceRoutes.js";
import VehicleInsurance from "./routes/vehicle-insurance.js";
import travelInsuranceRoutes from "./routes/TravelInsuranceRoutes.js";
import lifeInsuranceRoutes from "./routes/LifeInsuranceRoutes.js";
import homeInsuranceRoutes from "./routes/HomeInsuranceRoutes.js";
import theftInsuranceRoutes from "./routes/theftInsuranceRoutes.js";

dotenv.config(); // ✅ Load .env before using it


const app = express(); 
const PORT = process.env.PORT || 5000;

// ✅ Middleware 
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // Serve static HTML, CSS, JS from /public

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/claim", claimRoutes);
app.use("/api/health-insurance", healthInsuranceRoutes);
app.use("/api/vehicle-insurance", VehicleInsurance);
app.use("/api/travel-insurance", travelInsuranceRoutes);
app.use("/api/life-insurance", lifeInsuranceRoutes);
app.use("/api/home-insurance", homeInsuranceRoutes);
app.use("/api/theft-insurance", theftInsuranceRoutes);


// ✅ MongoDB Connection

mongoose.connect(process.env.MONGO_URI);

mongoose.connection.on("error", (err) => {
  console.error(`❌ MongoDB connection error: ${err.message}`);
  process.exit(1);
});

mongoose.connection.once("open", () => {
  console.log("✅ Connected to MongoDB");
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});











