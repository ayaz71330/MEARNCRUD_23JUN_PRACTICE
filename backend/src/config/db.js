const mongoose = require('mongoose');
const { mongoUri } = require('./env');

/**
 * Connect to MongoDB Atlas
 * TODO: Backend developers - implement connection error handling and retry logic
 */
const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('<username>')) {
    console.warn('MongoDB: MONGO_URI not configured. Set it in .env to connect.');
    return;
  }
  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    if (process.env.NODE_ENV === 'production') process.exit(1);
  }
};

module.exports = connectDB;
