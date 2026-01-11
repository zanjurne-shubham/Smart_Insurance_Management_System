import express from "express";
import LifeInsurance from "../models/LifeInsurance.js";

const router = express.Router();

// Create Life Insurance
router.post("/", async (req, res) => {
  try {
    const { fullName, age, email, plan, price, policyNumber } = req.body;

    if (!fullName || !age || !email || !plan || !price || !policyNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newLife = new LifeInsurance({ fullName, age, email, plan, price, policyNumber });
    await newLife.save();

    res.status(201).json({ message: "Life insurance policy created successfully" });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get All Life Insurance
router.get("/", async (req, res) => {
  try {
    const policies = await LifeInsurance.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch policies" });
  }
});

export default router;
