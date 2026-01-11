import express from "express";
import HealthInsurance from "../models/HealthInsurance.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email, members, plan, policyNumber } = req.body;

    const newEntry = new HealthInsurance({
      email,
      members,
      plan,
      policyNumber,
    });

    await newEntry.save();
    res.status(201).json({ message: "Insurance saved successfully" });
  } catch (error) {
    console.error("Error saving insurance:", error);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
