import mongoose from "mongoose";
import { config } from "dotenv";
config();

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("✅ Database connect");
  } catch (error) {
    console.log("❌ Database deconnect", error.message);
  }
};
