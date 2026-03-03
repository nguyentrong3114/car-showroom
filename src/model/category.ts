import mongoose, { Schema, Document, Model } from "mongoose";

/* =========================
   Category Interface
========================= */

export interface ICategory {
  name: string;
  slug: string;
  image?: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/* =========================
   Category Schema
========================= */

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    image: {
      type: String
    },

    description: {
      type: String
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

/* =========================
   Index
========================= */

categorySchema.index({ name: 1 });

/* =========================
   Auto-generate slug
========================= */

categorySchema.pre("save", function () {
  if (!this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "");
  }
});

/* =========================
   Prevent model overwrite
========================= */

const Category: Model<ICategory> =
  mongoose.models.Category ||
  mongoose.model<ICategory>("Category", categorySchema);

export default Category;