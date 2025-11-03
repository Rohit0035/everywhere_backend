const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // multer setup
const { 
  getPickupCustomer,
  postPickupCustomer,
  viewOnePickupCustomer,
  deletePickupCustomer,
  updatePickupCustomer,
  } = require("../controllers/pickupCustomerController");

// Routes
router.get("/", getPickupCustomer);            
router.post("/", upload.single("photo"), postPickupCustomer); 
router.get("/:id", viewOnePickupCustomer);     
router.put("/:id", updatePickupCustomer);      
router.delete("/:id", deletePickupCustomer);   

module.exports = router;
