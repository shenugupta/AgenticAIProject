import dotenv from "dotenv";

import express from "express";
import { Database } from "./config/db";

// Load environment variables
const result = dotenv.config();
console.log(result);
console.log(process.env.MONGO_URI);


const app = express();

app.use(express.json());

async function startServer(): Promise<void> {
  try {
    // Debug (remove after confirming it works)
    console.log("MONGO_URI:", process.env.MONGO_URI);

    // Connect MongoDB
    await Database.connect();

    const PORT = process.env.PORT || 3001;

    app.listen(PORT, () => {
      console.log(`🚀 Agentic AI Server Running on ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Server Startup Failed");
    console.error(error);
    process.exit(1);
  }
}

startServer();