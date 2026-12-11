import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MongoDB is not configured. Set MONGO_URI in backend/.env.");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error(`MongoDB connection failed (${error.name}): ${error.message}`);

    for (const [server, details] of error.reason?.servers ?? []) {
      if (details.error) {
        console.error(`MongoDB server ${server}: ${details.error.message}`);
      }
    }

    console.error("Check the Atlas IP access list, database user credentials, and network connection.");
    process.exit(1);
  }
};

export default connectDB;
