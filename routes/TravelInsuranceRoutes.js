import express from "express";
import TravelInsurance from "../models/TravelInsurance.js";

const router = express.Router();

// ✅ Save new travel insurance
router.post("/", async (req, res) => {
  try {
    const { email, travelers, destination, tripDuration, plan, policyNumber } = req.body;

    if (!email || !travelers || !destination || !tripDuration || !plan || !policyNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTravel = new TravelInsurance({
      email,
      travelers,
      destination,
      tripDuration,
      plan,
      policyNumber
    });

    await newTravel.save();
    res.status(201).json({ message: "Travel insurance saved successfully" });
  } catch (err) {
    console.error("❌ Error saving travel insurance:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get all policies
router.get("/", async (req, res) => {
  try {
    const policies = await TravelInsurance.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch policies" });
  }
});

// ✅ Get policies by email
router.get("/:email", async (req, res) => {
  try {
    const policies = await TravelInsurance.find({ email: req.params.email });
    res.json(policies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch policies" });
  }
});

export default router;
