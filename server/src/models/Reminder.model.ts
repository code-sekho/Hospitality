import { Schema, model } from "mongoose";

export const reminderSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    medicine: { type: String, required: true, trim: true },
    dosage: String,
    times: [{ type: String, match: /^([01]\d|2[0-3]):[0-5]\d$/ }],
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    timezone: { type: String, default: "Asia/Kolkata" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
reminderSchema.index({ isActive: 1, times: 1 });

export const Reminder = model("Reminder", reminderSchema);
