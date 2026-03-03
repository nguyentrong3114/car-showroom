import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAccessory extends Document {
    name: string;
    slug: string;
    categoryId?: mongoose.Types.ObjectId;
    price: number;
    discountPrice?: number;
    description: string;
    images: string[];
    stock: number;
    compatibleCars?: string[];
    status: "available" | "out_of_stock";
    createdAt: Date;
    updatedAt: Date;
}

const accessorySchema = new Schema<IAccessory>(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true },
        categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
        price: { type: Number, required: true },
        discountPrice: { type: Number },
        description: { type: String },
        images: [{ type: String }],
        stock: { type: Number, default: 0 },
        compatibleCars: [{ type: String }], // Array of car models or keywords
        status: {
            type: String,
            enum: ["available", "out_of_stock"],
            default: "available"
        }
    },
    { timestamps: true }
);

accessorySchema.pre("save", function () {
    if (!this.slug) {
        this.slug = this.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "");
    }
});

const Accessory: Model<IAccessory> =
    mongoose.models.Accessory ||
    mongoose.model<IAccessory>("Accessory", accessorySchema);

export default Accessory;
