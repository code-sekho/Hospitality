import { Schema, model } from "mongoose";
export const reportSchema = new Schema({
    reporterId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    reportedUserId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    requestId: { type: Schema.Types.ObjectId, ref: "BloodRequest" },
    reason: { type: String, required: true, trim: true },
    resolved: { type: Boolean, default: false },
}, { timestamps: true });
export const Report = model("Report", reportSchema);
