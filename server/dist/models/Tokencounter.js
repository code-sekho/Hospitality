import { Schema, model } from "mongoose";
export const tokenSchema = new Schema({
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: String, required: true, trim: true }, // appointment day
    seq: { type: Number, default: 0 },
});
tokenSchema.index({ doctorId: 1, date: 1 }, { unique: true });
export const TokenCounter = model("TokenCounter", tokenSchema);
