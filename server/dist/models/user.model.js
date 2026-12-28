import { Schema, model } from "mongoose";
export const userSchema = new Schema({
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, unique: true },
    email: { type: String, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "doctor", "compounder", "admin"], default: "user" },
    phoneVerified: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    refreshTokenHash: {
        type: String,
        default: null
    }
}, { timestamps: true });
export const User = model("User", userSchema);
