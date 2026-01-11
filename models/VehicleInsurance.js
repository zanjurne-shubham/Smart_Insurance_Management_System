// models/VehicleInsurance.mjs

import mongoose from "mongoose";

const vehicleInsuranceSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true,
  },
  vehicleNumber: {
    type: String,
    required: true,
  },
  vehicleType: {
    type: String,
    required: true,
  },
  planType: {
    type: String,
    required: true,
  },
  premiumAmount: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  policyNumber: {
    type: String,
    required: true,
  },
});

const VehicleInsurance = mongoose.model("VehicleInsurance", vehicleInsuranceSchema);

export default VehicleInsurance;
