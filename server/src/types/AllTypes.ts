import type { InferSchemaType, HydratedDocument } from "mongoose";
import type { appointmentSchema } from "../models/Appointment.model.js";
import type { donorSchema } from "../models/BloodDonor.model.js";
import type { requestSchema } from "../models/BloodRequest.model.js";
import type { responseSchema } from "../models/BloodResponse.js";
import type { compounderSchema } from "../models/Compounder.model.js";
import type { doctorSchema } from "../models/doctor.model.js";
import type { notificationSchema } from "../models/Notification.model.js";
import type { otpSchema } from "../models/Otp.model.js";
import type { paymentSchema } from "../models/Payment.model.js";
import type { quotaSchema } from "../models/quota.model.js";
import type { reminderSchema } from "../models/Reminder.model.js";
import type { reportSchema } from "../models/Report.model.js";
import type { tokenSchema } from "../models/Tokencounter.js";
import type { userSchema } from "../models/user.model.js";

// Appointment
export type AppointmentType = InferSchemaType<typeof appointmentSchema>;
export type AppointmentDocument = HydratedDocument<AppointmentType>;

// BloodDonor
export type BloodDonorType = InferSchemaType<typeof donorSchema>;
export type BloodDonorDocument = HydratedDocument<BloodDonorType>;

// BloodRequest
export type BloodRequestType = InferSchemaType<typeof requestSchema>;
export type BloodRequestDocument = HydratedDocument<BloodRequestType>;

// BloodResponse
export type BloodResponseType = InferSchemaType<typeof responseSchema>;
export type BloodResponseDocument = HydratedDocument<BloodResponseType>;

// Compounder
export type CompounderType = InferSchemaType<typeof compounderSchema>;
export type CompounderDocument = HydratedDocument<CompounderType>;

// Doctor
export type DoctorType = InferSchemaType<typeof doctorSchema>;
export type DoctorDocument = HydratedDocument<DoctorType>;

// Notification
export type NotificationType = InferSchemaType<typeof notificationSchema>;
export type NotificationDocument = HydratedDocument<NotificationType>;

// Otp
export type OtpType = InferSchemaType<typeof otpSchema>;
export type OtpDocument = HydratedDocument<OtpType>;

// Payment
export type PaymentType = InferSchemaType<typeof paymentSchema>;
export type PaymentDocument = HydratedDocument<PaymentType>;

// Quota
export type QuotaType = InferSchemaType<typeof quotaSchema>;
export type QuotaDocument = HydratedDocument<QuotaType>;

// Reminder
export type ReminderType = InferSchemaType<typeof reminderSchema>;
export type ReminderDocument = HydratedDocument<ReminderType>;

// Report
export type ReportType = InferSchemaType<typeof reportSchema>;
export type ReportDocument = HydratedDocument<ReportType>;

// TokenCounter
export type TokenCounterType = InferSchemaType<typeof tokenSchema>;
export type TokenCounterDocument = HydratedDocument<TokenCounterType>;

// User
export type UserType = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<UserType>;

// Values taken from the schemas
export type Role = UserType["role"];
export type DoctorStatus = DoctorType["status"];
export type AppointmentKind = AppointmentType["type"];
export type AppointmentStatus = AppointmentType["status"];
export type BloodGroup = BloodDonorType["bloodGroup"];
