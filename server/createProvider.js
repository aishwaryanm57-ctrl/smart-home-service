require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createProvider = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const email = "provider@smartserve.com";
    const password = "Provider@123";

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const provider = await User.findOneAndUpdate(
      { email },
      {
        name: "SmartServe Provider",
        email,
        password: hashedPassword,
        phone: "9876543210",
        role: "provider",
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    console.log("");
    console.log("=================================");
    console.log("PROVIDER ACCOUNT READY");
    console.log("=================================");
    console.log("Name:", provider.name);
    console.log("Email:", provider.email);
    console.log("Password:", password);
    console.log("Phone:", provider.phone);
    console.log("Role:", provider.role);
    console.log("=================================");

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
    console.log("Provider setup completed!");

  } catch (error) {
    console.error("Provider creation failed:", error);

    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error(
        "Disconnect error:",
        disconnectError.message
      );
    }

    process.exit(1);
  }
};

createProvider();