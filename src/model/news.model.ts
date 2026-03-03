import mongoose, { Schema, Document, Model } from "mongoose";

export interface INews extends Document {
    title: string;
    slug: string;
    thumbnail?: string;
    content: string;
    author?: string;
    isPublished: boolean;
    viewCount: number;
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const newsSchema = new Schema<INews>(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true },
        thumbnail: { type: String },
        content: { type: String, required: true }, // Can store Rich Text/HTML
        author: { type: String, default: "Admin" },
        isPublished: { type: Boolean, default: true },
        viewCount: { type: Number, default: 0 },
        publishedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

newsSchema.pre("save", function () {
    if (!this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "");
    }
});

const News: Model<INews> =
    mongoose.models.News || mongoose.model<INews>("News", newsSchema);

export default News;
