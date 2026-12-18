import { config } from "dotenv";
import mongoose from "mongoose";
async function connectDB() {
  await mongoose.connect(config.MONGO_URI);
  console.log("database is connected");
}

export default connectDB;
