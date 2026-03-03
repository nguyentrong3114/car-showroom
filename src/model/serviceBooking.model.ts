import mongoose, { Schema, Document, Model } from "mongoose";

export interface IServiceBooking extends Document {
    userId?: mongoose.Types.ObjectId;
    fullName: string;
    phone: string;
    email: string;
    carBrand: string;
    carModel: string;
    licensePlate: string;
    serviceType: "Maintenance" | "Repair" | "Inspection" | "Other";
    preferredDate: Date;
    timeSlot: string;
    notes?: string;
    status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    createdAt: Date;
    updatedAt: Date;
}

const serviceBookingSchema = new Schema<IServiceBooking>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String, required: true },
        carBrand: { type: String, required: true },
        carModel: { type: String, required: true },
        licensePlate: { type: String, required: true },
        serviceType: {
            type: String,
            enum: ["Maintenance", "Repair", "Inspection", "Other"],
            required: true
        },
        preferredDate: { type: Date, required: true },
        timeSlot: { type: String, required: true },
        notes: { type: String },
        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
            default: "Pending",
            index: true
        }
    },
    { timestamps: true }
);

const ServiceBooking: Model<IServiceBooking> =
    mongoose.models.ServiceBooking ||
    mongoose.model<IServiceBooking>("ServiceBooking", serviceBookingSchema);

export default ServiceBooking;
