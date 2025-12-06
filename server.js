import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config.js";

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// simple test route
app.get("/", (req, res) => {
  res.send("Event Booking Backend running ✅");
});

// Mongo connect
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ DB connection error:", error.message);
    process.exit(1);
  }
};

startServer();
