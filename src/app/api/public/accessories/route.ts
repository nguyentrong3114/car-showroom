import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Accessory from "@/model/accessory.model";
import Category from "@/model/category";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const categorySlug = searchParams.get("categorySlug");

        const query: any = { status: "available", stock: { $gt: 0 } };

        if (categorySlug) {
            const category = await Category.findOne({ slug: categorySlug, isActive: true });
            if (!category) {
                return NextResponse.json({ data: [] }, { status: 200 });
            }
            query.categoryId = category._id;
        }

        const accessories = await Accessory.find(query).sort({ createdAt: -1 });
        return NextResponse.json({ data: accessories }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Public Accessories Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

