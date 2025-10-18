const dotenv = require('dotenv').config();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MD_URL;
const mongoose = require('mongoose');



const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");

     
  } catch (error) {
    console.error(" MongoDB connection error:", error.message);
      process.exit(1); // ← arrête le serveur si échec

   }
};

module.exports = connectDB;


