import { Schema, model } from "mongoose";
export const pointSchema = new Schema({
    type: { type: String, enum: ["Point"], required: true, default: "Point" },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
}, { _id: false });
export const timingSchema = new Schema({
    day: { type: Number, min: 0, max: 6, required: true },
    start: { type: String, required: true, trim: true },
    end: { type: String, required: true, trim: true },
    maxPatients: { type: Number, default: 30, min: 1 },
}, { _id: false });
export const doctorSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    name: { type: String, required: true, trim: true },
    speciality: { type: String, required: true, trim: true },
    registrationNo: { type: String, required: true, trim: true, unique: true },
    documentUrl: { type: String, required: true, trim: true },
    clinicName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    location: { type: pointSchema, required: true },
    fee: { type: Number, default: 0, min: 0 },
    timings: [timingSchema],
    status: {
        type: String,
        enum: [
            "pending_payment",
            "pending_approval",
            "approved",
            "rejected",
            "blocked",
        ],
        default: "pending_payment",
    },
}, { timestamps: true });
doctorSchema.index({ location: "2dsphere" });
doctorSchema.index({ name: "text", clinicName: "text", speciality: "text" });
doctorSchema.index({ city: 1, status: 1 });
export const Doctor = model("Doctor", doctorSchema);
