import mongoose, { Schema, Document, Model } from "mongoose";

/* =========================
   MongoDB Connection
========================= */

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
    throw new Error("Please define MONGODB_URI in .env");
}

let cached = (global as any).mongoose;

if (!cached) {
    cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectDB() {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
            return mongoose;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

/* =========================
   Car Interface
========================= */

export interface ICar {
    name: string;
    slug: string;

    brand: string;
    model: string;
    year: number;

    price: number;
    discountPrice?: number;

    condition: "New" | "Used";
    mileage?: number;

    type: "SUV" | "Sedan" | "Hatchback" | "Pickup";
    transmission: "Automatic" | "Manual";
    fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";

    engine?: string;
    horsepower?: number;
    seats: number;

    colors: string[];
    images: string[];

    // URL video demo/intro sản phẩm (Cloudinary, MP4, YouTube,...)
    introVideoUrl?: string;

    // Gắn cờ xe nổi bật (hiển thị đầu tiên trên trang chủ)
    isFeatured?: boolean;

    stock: number;
    status: "available" | "reserved" | "sold";

    description: string;

    views: number;
    soldCount: number;

    createdAt: Date;
    updatedAt: Date;
}

/* =========================
   Car Schema
========================= */

const carSchema = new Schema<ICar>(
    {
        name: { type: String, required: true, trim: true },
        // Slug có thể truyền từ client; nếu bỏ trống sẽ tự sinh từ name
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },

        brand: { type: String, required: true, index: true },
        model: { type: String, required: true },
        year: { type: Number, required: true },

        price: { type: Number, required: true },
        discountPrice: { type: Number },

        condition: {
            type: String,
            enum: ["New", "Used"],
            default: "New",
            index: true
        },
        mileage: { type: Number, default: 0 },

        type: {
            type: String,
            enum: ["SUV", "Sedan", "Hatchback", "Pickup"],
            required: true,
            index: true
        },

        transmission: {
            type: String,
            enum: ["Automatic", "Manual"],
            required: true
        },

        fuel: {
            type: String,
            enum: ["Petrol", "Diesel", "Hybrid", "Electric"],
            required: true
        },

        engine: { type: String },
        horsepower: { type: Number },
        seats: { type: Number, required: true },

        colors: [{ type: String }],
        images: [{ type: String }],

        introVideoUrl: { type: String },

        isFeatured: { type: Boolean, default: false },

        stock: { type: Number, default: 0 },
        status: {
            type: String,
            enum: ["available", "reserved", "sold"],
            default: "available",
            index: true
        },

        description: { type: String },

        views: { type: Number, default: 0 },
        soldCount: { type: Number, default: 0 }
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

/* =========================
   Index Optimization
========================= */

carSchema.index({ price: 1 });
carSchema.index({ brand: 1, type: 1 });
carSchema.index({ year: -1 });

/* =========================
   Virtual Field
========================= */

carSchema.virtual("finalPrice").get(function () {
    return this.discountPrice ?? this.price;
});

/* =========================
   Auto-generate slug
   (chạy trước validate để không báo thiếu slug khi tạo mới)
========================= */

carSchema.pre("validate", function (next) {
    if (!this.slug && this.name) {
        this.slug = this.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "");
    }
    if (typeof next === "function") {
        next();
    }
});

/* =========================
   Export Model
========================= */

const Car: Model<ICar> =
    mongoose.models.Car || mongoose.model<ICar>("Car", carSchema);

export default Car;