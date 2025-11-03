const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { 
  getDropCustomer,
  postDropCustomer,
  deleteDropCustomer,
  updateDropCustomer,
  viewOneDropCustomer, 
  } = require("../controllers/dropCustomerController");

// Routes
router.get("/", getDropCustomer);           
router.post("/", upload.single("photo"), postDropCustomer); 
router.get("/:id", viewOneDropCustomer);     
router.put("/:id", updateDropCustomer);      
router.delete("/:id", deleteDropCustomer);   

module.exports = router;
