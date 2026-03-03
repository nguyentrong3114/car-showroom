import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITestDrive extends Document {
    userId?: mongoose.Types.ObjectId;
    carName: string;
    fullName: string;
    phone: string;
    email: string;
    preferredDate: Date;
    timeSlot: string;
    notes?: string;
    status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    createdAt: Date;
    updatedAt: Date;
}

const testDriveSchema = new Schema<ITestDrive>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        carName: { type: String, required: true },
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String, required: true },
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

const TestDrive: Model<ITestDrive> =
    mongoose.models.TestDrive ||
    mongoose.model<ITestDrive>("TestDrive", testDriveSchema);

export default TestDrive;
