import mongoose from "mongoose";

export async function connectDb(): Promise<void> {
    const mongoUri = "mongodb:127.0.0.1:27017/myDatabase";

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing in environment variables");
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB connected successfully");
}