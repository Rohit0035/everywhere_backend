const DropCustomer = require("../models/DropCustomer");

// ✅ Get all customers
exports.getDropCustomer = async (req, res) => {
  try {
    const customers = await DropCustomer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Add new customer
exports.postDropCustomer = async (req, res) => {
  try {
    const { 
      fullName, email, phone, storageLocation, 
      dropoffDate, dropoffTime, pickupDate, pickupTime, 
      numberOfBags, bagSize, needPickupService, additionalNotes 
    } = req.body;

    const newCustomer = new DropCustomer({
      fullName,
      email,
      phone,
      storageLocation,
      dropoffDate,
      dropoffTime,
      pickupDate,
      pickupTime,
      numberOfBags,
      bagSize,
      needPickupService,
      additionalNotes,
      photo: req.file ? req.file.filename : null, 
    });

    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ View one customer
exports.viewOneDropCustomer = async (req, res) => {
  try {
    const customer = await DropCustomer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update customer
exports.updateDropCustomer = async (req, res) => {
  try {
    const updated = await DropCustomer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Delete customer
exports.deleteDropCustomer = async (req, res) => {
  try {
    const deleted = await DropCustomer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
