const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Middleware to protect admin routes

// Sample protected admin route
router.get('/dashboard', auth, (req, res) => {
  res.json({ message: 'Welcome, Admin!' });
});

// test route
router.get('/', (req, res) => {
  res.json({ message: 'Admin route working ✅' });
});

module.exports = router;