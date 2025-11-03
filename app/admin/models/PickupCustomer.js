const mongoose = require("mongoose");

const PickupCustomerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    storageLocation: { type: String, required: true },
    pickupDate: { type: String, required: true },
    pickupTime: { type: String, required: true },
    numberOfBags: { type: Number, required: true },
    bagSize: { type: String, default: "Regular" },
    needPickupService: { type: Boolean, default: false },
    additionalNotes: { type: String },
    photo: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PickupCustomer", PickupCustomerSchema);
