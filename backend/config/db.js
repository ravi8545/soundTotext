const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Fallback: continue without DB (in-memory mode)
    console.log('⚠️  Running in memory-only mode (no MongoDB)');
  }
};

module.exports = connectDB;
