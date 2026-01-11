import mongoose from "mongoose";

const lifeInsuranceSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  plan: { type: String, required: true, enum: ["term", "whole", "ulip"] },
  price: { type: Number, required: true },
  policyNumber: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("LifeInsurance", lifeInsuranceSchema, "lifeinsurances");
