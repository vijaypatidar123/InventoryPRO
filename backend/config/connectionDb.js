import dotenv from 'dotenv';
import mongoose from "mongoose";
dotenv.config();



export const connectionToDatabase = async () => {
    try {
        console.log("Connecting to the database...");

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to the database successfully");
    } catch (error) {
        console.error("Error connecting to the database:", error);
        
    }
};

export default connectionToDatabase;