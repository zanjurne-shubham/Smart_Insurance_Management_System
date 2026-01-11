// routes/vehicle-insurance.js
import express from "express";
import VehicleInsurance from "../models/VehicleInsurance.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newPolicy = new VehicleInsurance(req.body);
    await newPolicy.save();
    res.status(201).json({ message: "Vehicle insurance policy saved." });
  } catch (err) {
    console.error("Error saving vehicle insurance:", err);
    res.status(500).json({ error: "Server error." });
  }
});

export default router;
