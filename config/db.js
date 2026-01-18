import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectToDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    await mongoose.connect(mongoURI);

    console.log("Connected to Database");

  } catch (error) {
    console.log(`Error connecting to Database: ${error}`);
    process.exit(1);
  }
};

export default connectToDB;