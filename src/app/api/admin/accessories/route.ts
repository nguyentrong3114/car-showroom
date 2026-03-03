import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Accessory from "@/model/accessory.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;
        await connectDB();
        const accessories = await Accessory.find().sort({ createdAt: -1 }).populate("categoryId", "name slug");
        return NextResponse.json({ data: accessories }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Accessories Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { name, categoryId, price, discountPrice, description, images, stock, compatibleCars, status } = body;

        if (!name || price === undefined) {
            return NextResponse.json({ message: "Tên phụ kiện và giá là bắt buộc" }, { status: 400 });
        }

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
        const existingAcc = await Accessory.findOne({ slug });
        if (existingAcc) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const newAccessory = await Accessory.create({
            name,
            slug,
            categoryId: categoryId || undefined,
            price: Number(price),
            discountPrice: discountPrice ? Number(discountPrice) : undefined,
            description,
            images: images || [],
            stock: Number(stock) || 0,
            compatibleCars: compatibleCars ? compatibleCars.split(',').map((c: string) => c.trim()).filter((c: string) => c) : [],
            status: status || "available"
        });

        return NextResponse.json({ message: "Accessory created successfully", data: newAccessory }, { status: 201 });
    } catch (error: any) {
        console.error("Create Accessory Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Tên phụ kiện đã bị trùng." }, { status: 400 });
        }
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
