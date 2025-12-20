import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const connectToMongoDB = async () => {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/secNodeProj";
    try {
        await mongoose.connect(mongoUri);
        console.log("Connected to database:", mongoUri);
    } catch (error) {
        console.error(`Error while connecting to database: ${error}`);
        throw error;
    }
};

export default connectToMongoDB;