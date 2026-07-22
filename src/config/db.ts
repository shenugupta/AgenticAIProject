import mongoose from "mongoose";

export class Database {
  static async connect(): Promise<void> {
    try {
      const uri = process.env.MONGO_URI;
      if (!uri) {
        throw new Error("MONGO_URI not found");
      }
      await mongoose.connect(uri);
      console.log("✅ MongoDB Connected");
    } catch (error) {
      console.error("❌ MongoDB Connection Failed");
      console.error(error);
      process.exit(1);
    }
  }
}
