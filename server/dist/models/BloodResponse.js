import { Schema, model } from "mongoose";
export const responseSchema = new Schema({
    requestId: { type: Schema.Types.ObjectId, ref: "BloodRequest", required: true },
    donorId: { type: Schema.Types.ObjectId, ref: "BloodDonor", required: true },
    status: { type: String, enum: ["notified", "accepted", "declined"], default: "notified" },
    respondedAt: Date,
}, { timestamps: true });
responseSchema.index({ requestId: 1, donorId: 1 }, { unique: true });
export const BloodResponse = model("BloodResponse", responseSchema);
