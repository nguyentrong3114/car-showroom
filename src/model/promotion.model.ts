import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPromotion extends Document {
    title: string;
    slug: string;
    description: string;
    banner?: string;
    discountPercentage?: number;
    discountAmount?: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    applicableCars?: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const promotionSchema = new Schema<IPromotion>(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true },
        description: { type: String, required: true },
        banner: { type: String },
        discountPercentage: { type: Number, min: 0, max: 100 }, // e.g. 10 for 10%
        discountAmount: { type: Number, min: 0 },
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
        isActive: { type: Boolean, default: true },
        applicableCars: [{ type: Schema.Types.ObjectId, ref: "Car" }],
    },
    { timestamps: true }
);

promotionSchema.pre("save", function () {
    if (!this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "");
    }
});

const Promotion: Model<IPromotion> =
    mongoose.models.Promotion ||
    mongoose.model<IPromotion>("Promotion", promotionSchema);

export default Promotion;
