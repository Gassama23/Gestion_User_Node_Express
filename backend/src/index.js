import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";

dotenv.config({
    path: "./.env",
});

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required in the .env file");
}

const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.log("ERROR", error);
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server running on port: ${process.env.PORT || 8000}`);
        });
    } catch (error) {
        console.log("MongoDB connection failed !!", error);
    }
};

startServer();
