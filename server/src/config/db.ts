import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectDb(): Promise<void> {
    const mongoUri = config.MONGO_URI;

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing in environment variables");
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB connected successfully");
}
}
