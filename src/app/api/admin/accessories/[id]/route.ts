import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Accessory from "@/model/accessory.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectDB();
        const accessory = await Accessory.findById(id);

        if (!accessory) {
            return NextResponse.json({ message: "Accessory not found" }, { status: 404 });
        }

        return NextResponse.json({ data: accessory }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Accessory Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const { id } = await params;
        const body = await req.json();
        const { name, categoryId, price, discountPrice, description, images, stock, compatibleCars, status } = body;

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
        const existing = await Accessory.findOne({ slug, _id: { $ne: id } });
        if (existing) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const updatedAccessory = await Accessory.findByIdAndUpdate(id, {
            name,
            slug,
            categoryId: categoryId || undefined,
            price: Number(price),
            discountPrice: discountPrice ? Number(discountPrice) : undefined,
            description,
            images,
            stock: Number(stock),
            compatibleCars: typeof compatibleCars === 'string' ? compatibleCars.split(',').map((c: string) => c.trim()).filter((c: string) => c) : compatibleCars,
            status,
        }, { new: true });

        if (!updatedAccessory) {
            return NextResponse.json({ message: "Accessory not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Accessory updated successfully", data: updatedAccessory }, { status: 200 });
    } catch (error: any) {
        console.error("Update Accessory Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const guard = await requireRole("ADMIN");
        if (!guard.ok) return guard.response;

        const { id } = await params;
        await connectDB();

        const deletedAccessory = await Accessory.findByIdAndDelete(id);

        if (!deletedAccessory) {
            return NextResponse.json({ message: "Accessory not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Accessory deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Accessory Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
