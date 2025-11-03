const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Import cors
const app = express();

dotenv.config();

// Use CORS
app.use(cors()); // This enables CORS for all origins. You can customize it as needed

app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

// Routes
app.use('/api/admin', require('./app/admin/routes/admin'));
app.use('/api/auth', require('./app/admin/routes/auth'));
app.use('/api/dropcustomers', require('./app/admin/routes/dropCustomerRoutes'));
app.use('/api/pickupcustomers', require('./app/admin/routes/pickupCustomerRoutes'));


// Set up the port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
