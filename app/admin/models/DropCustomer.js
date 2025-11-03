const mongoose = require("mongoose");

const DropCustomerSchema = new mongoose.Schema({
  fullName: { type: String, required: false, trim: true },
  email: { type: String, required: false, lowercase: true },
  phone: { type: String, required: false },
  storageLocation: { type: String, required: false },
  dropoffDate: { type: String, required: false },
  dropoffTime: { type: String, required: false },
  pickupDate: { type: String, required: false },
  pickupTime: { type: String, required: false },
  numberOfBags: { type: Number, required: false },
  bagSize: { type: String, required: false },
  needPickupService: { type: Boolean, default: false },
  additionalNotes: { type: String },
  photo: { type: String }, // store image URL
}, { timestamps: true });

module.exports = mongoose.model("DropCustomer", DropCustomerSchema);
