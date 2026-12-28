import { Schema, model } from "mongoose";

export const appointmentSchema = new Schema(
const appointmentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" }, // empty for walk-ins
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientName: { type: String, required: true, trim: true },
    patientPhone: { type: String, required: true, trim: true },
    patientAge: { type: Number, min: 0, max: 130 },
    date: {
      type: String,
      required: true,
      trim: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    token: { type: Number, required: true },
    type: { type: String, enum: ["emergency", "normal"], default: "normal" },
    status: {
      type: String,
      enum: ["booked", "arrived", "completed", "cancelled", "no_show"],
      default: "booked",
    },
    reason: { type: String, maxlength: 500 },
  },
  { timestamps: true },
);
appointmentSchema.index({ doctorId: 1, date: 1, type: 1, createdAt: 1 });
appointmentSchema.index({ doctorId: 1, date: 1, token: 1 }, { unique: true });
appointmentSchema.index({ userId: 1, createdAt: -1 });

export const Appointment = model("Appointment", appointmentSchema);
