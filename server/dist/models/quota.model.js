import { Schema, model } from "mongoose";
export const quotaSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true, trim: true }, // booking day (IST)
    count: { type: Number, default: 0 },
});
quotaSchema.index({ userId: 1, date: 1 }, { unique: true });
export const Quota = model("Quota", quotaSchema);
