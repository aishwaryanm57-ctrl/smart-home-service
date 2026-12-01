// ==========================================
// CREATE / RESET ADMIN ACCOUNT
// ==========================================

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");


// ==========================================
// CREATE ADMIN
// ==========================================

const createAdmin = async () => {
  try {

    // ------------------------------------------
    // Connect to MongoDB
    // ------------------------------------------

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");


    // ------------------------------------------
    // Admin login details
    // ------------------------------------------

    const email = "admin@smartserve.com";
    const password = "Admin@123";


    // ------------------------------------------
    // Hash password
    // ------------------------------------------

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    // ------------------------------------------
    // Create or update admin
    // ------------------------------------------

    const admin = await User.findOneAndUpdate(
      {
        email: email,
      },
      {
        name: "SmartServe Admin",
        email: email,
        password: hashedPassword,
        phone: "9999999999",
        role: "admin",
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );


    // ------------------------------------------
    // Success message
    // ------------------------------------------

    console.log("");
    console.log("=================================");
    console.log("ADMIN ACCOUNT READY");
    console.log("=================================");
    console.log("Name:", admin.name);
    console.log("Email:", admin.email);
    console.log("Password:", password);
    console.log("Phone:", admin.phone);
    console.log("Role:", admin.role);
    console.log("=================================");
    console.log("");


    // ------------------------------------------
    // Disconnect MongoDB
    // ------------------------------------------

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
    console.log("Admin setup completed!");

  } catch (error) {

    console.error("");
    console.error("=================================");
    console.error("ADMIN CREATION FAILED");
    console.error("=================================");
    console.error(error);
    console.error("=================================");

    // Make sure MongoDB is disconnected
    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error(
        "MongoDB disconnect error:",
        disconnectError.message
      );
    }

    process.exit(1);
  }
};


// ==========================================
// RUN
// ==========================================

createAdmin();