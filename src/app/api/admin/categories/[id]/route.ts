import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Category from "@/model/category";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await connectDB();
        const category = await Category.findById(id);

        if (!category) {
            return NextResponse.json({ message: "Category not found" }, { status: 404 });
        }

        return NextResponse.json({ data: category }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Category Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { name, image, description, isActive } = body;

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

        // Verify duplicate slugs for other categories
        const existing = await Category.findOne({ slug, _id: { $ne: id } });
        if (existing) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const updatedCategory = await Category.findByIdAndUpdate(id, {
            name,
            slug,
            image,
            description,
            isActive,
        }, { new: true });

        if (!updatedCategory) {
            return NextResponse.json({ message: "Category not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Category updated successfully", data: updatedCategory }, { status: 200 });
    } catch (error: any) {
        console.error("Update Category Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN"); // Only admins can delete
        if (!guard.ok) return guard.response;

        await connectDB();

        const deletedCategory = await Category.findByIdAndDelete(id);

        if (!deletedCategory) {
            return NextResponse.json({ message: "Category not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Category deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Category Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
