import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Category from "@/model/category";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;
        await connectDB();
        const categories = await Category.find().sort({ createdAt: -1 });
        return NextResponse.json({ data: categories }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Categories Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { name, image, description, isActive } = body;

        if (!name) {
            return NextResponse.json({ message: "Name is required" }, { status: 400 });
        }

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

        // Prevent generic slug duplicates (just in case)
        const existingCategory = await Category.findOne({ slug });
        if (existingCategory) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const newCategory = await Category.create({
            name,
            slug,
            image,
            description,
            isActive: isActive !== undefined ? isActive : true,
        });

        return NextResponse.json({ message: "Category created successfully", data: newCategory }, { status: 201 });
    } catch (error: any) {
        console.error("Create Category Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Tên thương hiệu đã tồn tại." }, { status: 400 });
        }
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
