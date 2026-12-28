import { Schema, model } from "mongoose";
export const notificationSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
    readAt: Date,
}, { timestamps: true });
export const Notification = model("Notification", notificationSchema);
