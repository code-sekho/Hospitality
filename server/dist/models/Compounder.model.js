import { Schema, model } from "mongoose";
export const compounderSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    doctorId: {
        type: Schema.Types.ObjectId,
        ref: "Doctor",
        required: true,
        index: true,
    },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
export const Compounder = model("Compounder", compounderSchema);
