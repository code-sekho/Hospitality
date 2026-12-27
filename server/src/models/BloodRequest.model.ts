import { Schema, model } from "mongoose";

export const pointSchema = new Schema(
  {
    type: { type: String, enum: ["Point"], required: true, default: "Point" },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
  { _id: false },
);

export const requestSchema = new Schema(
  {
    requesterId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    patientName: { type: String, required: true, trim: true },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      required: true,
    },
    units: { type: Number, required: true, min: 1, max: 10 },
    hospital: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    location: pointSchema,
    neededBy: { type: Date, required: true },
    status: {
      type: String,
      enum: ["open", "fulfilled", "cancelled", "expired"],
      default: "open",
    },
  },
  { timestamps: true },
);
requestSchema.index({ status: 1, city: 1, bloodGroup: 1 });
requestSchema.index({ location: "2dsphere" });

export const BloodRequest = model("BloodRequest", requestSchema);
