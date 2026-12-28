import { Schema, model } from "mongoose";
export const paymentSchema = new Schema({
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true, index: true },
    orderId: { type: String, required: true, trim: true, unique: true },
    paymentId: { type: String, unique: true, sparse: true },
    amount: { type: Number, required: true, min: 100 },
    currency: { type: String, enum: ["INR"], default: "INR" },
    status: { type: String, enum: ["created", "paid", "failed", "refunded"], default: "created" },
}, { timestamps: true });
export const Payment = model("Payment", paymentSchema);
