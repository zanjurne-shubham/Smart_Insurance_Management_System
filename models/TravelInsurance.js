import mongoose from "mongoose";

const travelerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  passportNumber: { type: String, required: true },
  relation: { type: String, required: true }
});

const travelInsuranceSchema = new mongoose.Schema({
  email: { type: String, required: true },
  travelers: { type: [travelerSchema], required: true },
  destination: { type: String, required: true },
  tripDuration: { type: Number, required: true }, // days
  plan: { type: String, required: true, enum: ["basic", "standard", "premium"] },
  policyNumber: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("TravelInsurance", travelInsuranceSchema, "travelinsurances");
