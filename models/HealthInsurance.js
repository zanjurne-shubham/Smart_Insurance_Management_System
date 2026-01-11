import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  relation: { type: String, required: true },
});

const healthInsuranceSchema = new mongoose.Schema({
  email: { type: String, required: true },
  members: [memberSchema],
  plan: { type: String, required: true },
  policyNumber: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("HealthInsurance", healthInsuranceSchema);
