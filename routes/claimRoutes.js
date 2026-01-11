import express from "express";
import multer from "multer";
import Claim from "../models/Claim.js";

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// POST /api/claim
router.post("/", upload.array("files"), async (req, res) => {
  try {
    const { policyNumber, issueDescription } = req.body;
    const files = req.files.map((file) => file.filename);

    const newClaim = new Claim({
      policyNumber,
      issueDescription,
      uploadedFiles: files,
    });

    await newClaim.save();
    res.status(201).json({ message: "✅ Claim submitted successfully!" });
  } catch (err) {
    console.error("❌ Error submitting claim:", err);
    res.status(500).json({ error: "Failed to submit claim" });
  }
});

export default router;
