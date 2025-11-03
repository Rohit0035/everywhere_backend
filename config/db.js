const mongoose = require('mongoose');
mongoose.set('strictQuery', false); // Handle deprecation warning

const CONNECTION_URL = 'mongodb://127.0.0.1:27017/everywhere_backend'; // Local MongoDB connection

const connectDB = async () => {
  try {
    await mongoose.connect(CONNECTION_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to local MongoDB');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);
  }
};

module.exports = connectDB;
