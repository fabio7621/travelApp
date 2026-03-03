const mongoose = require('mongoose');

const connectDB = async () => {
  if (process.env.DATA_SOURCE === 'json') {
    console.log('DATA_SOURCE=json, skipping MongoDB connection');
    return;
  }

  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travel_footprint';

    await mongoose.connect(mongoURI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
