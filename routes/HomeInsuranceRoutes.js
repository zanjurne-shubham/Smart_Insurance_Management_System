import express from "express";
import HomeInsurance from "../models/HomeInsurance.js";

const router = express.Router();

// price tables
const PLAN_PRICES = { basic: 7000, standard: 12000, premium: 20000 };
const ADDON_PRICES = { burglary: 1500, flood: 2000, fire: 1000, earthquake: 2500 };

router.post("/", async (req, res) => {
  try {
    const {
      fullName, email, propertyType, builtYear, address, city, pincode, homeValue,
      plan, addons = [], policyNumber
    } = req.body;

    // basic validation
    if (!fullName || !email || !propertyType || !builtYear || !address || !city || !pincode || !homeValue || !plan || !policyNumber) {
      return res.status(400).json({ message: "All required fields must be provided." });
    }
    if (!PLAN_PRICES[plan]) return res.status(400).json({ message: "Invalid plan." });

    // compute pricing on server
    const basePrice = PLAN_PRICES[plan];
    let addonsPrice = 0;
    const validAddons = [];
    for (const a of addons) {
      if (ADDON_PRICES[a]) {
        addonsPrice += ADDON_PRICES[a];
        validAddons.push(a);
      }
    }
    const totalPrice = basePrice + addonsPrice;

    const policy = new HomeInsurance({
      fullName, email, propertyType, builtYear, address, city, pincode, homeValue,
      plan, basePrice, addons: validAddons, addonsPrice, totalPrice,
      policyNumber
    });

    await policy.save();
    res.status(201).json({ message: "Home insurance policy created successfully", policyId: policy._id });
  } catch (err) {
    console.error("❌ HomeInsurance create error:", err);
    if (err.code === 11000) {
      return res.status(409).json({ message: "Duplicate policyNumber. Please retry." });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// list all (admin/dev)
router.get("/", async (_req, res) => {
  try {
    const list = await HomeInsurance.find().sort({ createdAt: -1 });
    res.json(list);
  } catch {
    res.status(500).json({ message: "Failed to fetch policies" });
  }
});

// get by email (dashboard)
router.get("/by-email/:email", async (req, res) => {
  try {
    const rows = await HomeInsurance.find({ email: req.params.email }).sort({ createdAt: -1 });
    res.json(rows);
  } catch {
    res.status(500).json({ message: "Failed to fetch user's policies" });
  }
});

export default router;
