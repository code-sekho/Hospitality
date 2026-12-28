import { Schema, model } from "mongoose";
export const otpSchema = new Schema({
    phone: { type: String, required: true, trim: true, index: true },
    codeHash: { type: String, required: true, trim: true },
    attempts: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, expires: 0 },
});
export const Otp = model("Otp", otpSchema);
