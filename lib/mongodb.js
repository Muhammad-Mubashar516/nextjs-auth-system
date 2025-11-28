import mongoose from "mongoose";

export const connectMongoDB = async () => {
  try {
    // Agar pehle se connect hai to wapas wahi connection use karo
    if (mongoose.connection.readyState >= 1) {
      return;
    }
    // Naya connection banao
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.log("❌ MongoDB Connection Error: ", error);
  }
};