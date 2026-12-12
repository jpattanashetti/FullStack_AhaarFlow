import mongoose from "mongoose";

let connectionAttempt;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured in the backend environment.");
  }

  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!connectionAttempt) {
    connectionAttempt = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    }).then(() => {
      connectionAttempt = null;
      console.log("MongoDB Connected Successfully");
      return mongoose.connection;
    }).catch(error => {
      connectionAttempt = null;
      throw error;
    });
  }

  return connectionAttempt;
};

export default connectDB;
