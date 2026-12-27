import { Schema, model } from "mongoose";
export const pointSchema = new Schema(
  {
    type: { type: String, enum: ["Point"], required: true, default: "Point" },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
  { _id: false },
);

export const donorSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      required: true,
    },
    city: { type: String, required: true, trim: true },
    location: pointSchema,
    lastDonatedAt: Date,
    isAvailable: { type: Boolean, default: true },
    consentAt: { type: Date, required: true },
  },
  { timestamps: true },
);
donorSchema.index({ bloodGroup: 1, city: 1, isAvailable: 1 });
donorSchema.index({ location: "2dsphere" });

export const BloodDonor = model("BloodDonor", donorSchema);
