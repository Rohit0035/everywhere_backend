const PickupCustomer = require("../models/PickupCustomer");

// ✅ Get all pickup customers
exports.getPickupCustomer = async (req, res) => {
  try {
    const customers = await PickupCustomer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Add new pickup customer
exports.postPickupCustomer = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      storageLocation,
      pickupDate,
      pickupTime,
      numberOfBags,
      bagSize,
      needPickupService,
      additionalNotes,
    } = req.body;

    const newCustomer = new PickupCustomer({
      fullName,
      email,
      phone,
      storageLocation,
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

// ✅ View one pickup customer
exports.viewOnePickupCustomer = async (req, res) => {
  try {
    const customer = await PickupCustomer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update pickup customer
exports.updatePickupCustomer = async (req, res) => {
  try {
    const updated = await PickupCustomer.findByIdAndUpdate(
      req.params.id,
      { ...req.body, photo: req.file ? req.file.filename : req.body.photo },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Delete pickup customer
exports.deletePickupCustomer = async (req, res) => {
  try {
    const deleted = await PickupCustomer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
