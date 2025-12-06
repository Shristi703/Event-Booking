// index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ----- Middlewares -----
app.use(cors());
app.use(express.json());

// ----- MongoDB Connect -----
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error(" MONGODB_URI is not defined in .env");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// ----- Booking Schema & Model -----
const bookingSchema = new mongoose.Schema(
  {
    // eventName optional + default, taki form me na bhi ho to chale
    eventName: {
      type: String,
      trim: true,
      default: "Event Booking",
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    tickets: {
      type: Number,
      required: true,
      min: 1,
    },
    eventDate: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

// ----- Routes -----

// Health check
app.get("/", (req, res) => {
  res.send("API is working successfully!");
});

// Create booking
app.post("/api/bookings", async (req, res) => {
  try {
    const { eventName, fullName, email, phone, tickets, eventDate, notes } =
      req.body;

    // NOTE: yaha eventName required nahi rakha
    if (!fullName || !email || !phone || !tickets || !eventDate) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const newBooking = await Booking.create({
      eventName,
      fullName,
      email,
      phone,
      tickets,
      eventDate,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      data: newBooking,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// Get all bookings (for testing / admin)
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// ----- Start Server -----
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
