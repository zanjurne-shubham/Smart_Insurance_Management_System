import mongoose from "mongoose";

const claimSchema = new mongoose.Schema({
  policyNumber: {
    type: String,
    required: true,
  },
  issueDescription: {
    type: String,
    required: true,
  },
  uploadedFiles: {
    type: [String],
    default: [],
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Claim", claimSchema);
