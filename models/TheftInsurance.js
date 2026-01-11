import mongoose from "mongoose";

const TheftInsuranceSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  itemName: { type: String, required: true },
  value: { type: Number, required: true },
  purchaseDate: { type: Date, required: true },
  plan: { type: String, required: true },
  price: { type: Number, required: true },
  policyNumber: { type: String, unique: true, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("TheftInsurance", TheftInsuranceSchema);
