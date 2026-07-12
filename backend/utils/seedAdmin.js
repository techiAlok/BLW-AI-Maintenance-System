import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.model.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database attached for admin seeding routine...");

    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      console.log("Initialization cancelled: Administrative accounts already exist inside collection records.");
      process.exit(0);
    }

    await User.create({
      name: "BLW Admin Principal",
      email: "admin@blw.railnet.gov.in",
      password: "BlwAdminSecurePass123!",
      role: "admin",
      department: "IT Services & Assets"
    });

    console.log("SUCCESS: Initial administrative user populated successfully.");
    console.log("Credentials -> Email: admin@blw.railnet.gov.in | Password: BlwAdminSecurePass123!");
    process.exit(0);
  } catch (error) {
    console.error(`Seeding critical malfunction breakdown: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();