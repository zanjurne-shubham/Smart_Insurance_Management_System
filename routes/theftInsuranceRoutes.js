import express from "express";
import TheftInsurance from "../models/TheftInsurance.js";

const router = express.Router();

// ✅ Create theft insurance
router.post("/", async (req, res) => {
  try {
    const newPolicy = new TheftInsurance(req.body);
    await newPolicy.save();
    res.status(201).json({ message: "Theft insurance policy created successfully", policy: newPolicy });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Get all theft insurance policies
router.get("/", async (req, res) => {
  try {
    const policies = await TheftInsurance.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
