import mongoose from "mongoose";

const homeInsuranceSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email:   { type: String, required: true },
  propertyType: { type: String, enum: ["apartment", "independent", "rowhouse"], required: true },
  builtYear: { type: Number, required: true },
  address: { type: String, required: true },
  city:    { type: String, required: true },
  pincode: { type: String, required: true },
  homeValue: { type: Number, required: true },

  // pricing (computed on server)
  plan: { type: String, enum: ["basic", "standard", "premium"], required: true },
  basePrice: { type: Number, required: true },
  addons: [{ type: String, enum: ["burglary", "flood", "fire", "earthquake"] }],
  addonsPrice: { type: Number, required: true },
  totalPrice: { type: Number, required: true },

  policyNumber: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("HomeInsurance", homeInsuranceSchema, "homeinsurances");
