import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDealer extends Document {
    name: string;
    slug: string;
    address: string;
    city: string;
    phone: string;
    email?: string;
    workingHours: string;
    mapsUrl?: string; // For embedding Google Maps iframe or link
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const dealerSchema = new Schema<IDealer>(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true },
        address: { type: String, required: true },
        city: { type: String, required: true, index: true },
        phone: { type: String, required: true },
        email: { type: String },
        workingHours: { type: String, default: "08:00 - 18:00" },
        mapsUrl: { type: String },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

dealerSchema.pre("save", function () {
    if (!this.slug) {
        this.slug = this.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "");
    }
});

const Dealer: Model<IDealer> =
    mongoose.models.Dealer || mongoose.model<IDealer>("Dealer", dealerSchema);

export default Dealer;
