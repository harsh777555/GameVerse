const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to:", process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Error Name:", error.name);
    console.error("MongoDB Error Message:", error.message);
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;