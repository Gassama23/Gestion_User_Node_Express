import mongoose from "mongoose";
import { DB_Name } from "./constants.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI, {
            dbName: DB_Name,
            serverSelectionTimeoutMS: 10000,
        });

        console.log(`MongoDB connected: ${connectionInstance.connection.host}/${DB_Name}`);
    } catch (error) {
        console.log("MongoDB connection failed", error);
        process.exit(1);
    }
};

export default connectDB;
