import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Promotion from "@/model/promotion.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;
        await connectDB();
        const promotions = await Promotion.find().sort({ createdAt: -1 });
        return NextResponse.json({ data: promotions }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Promotions Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { title, description, banner, discountPercentage, discountAmount, startDate, endDate, isActive } = body;

        if (!title || !description || !startDate || !endDate) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        await connectDB();

        const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();

        const newPromotion = await Promotion.create({
            title,
            slug,
            description,
            banner,
            discountPercentage: discountPercentage ? Number(discountPercentage) : undefined,
            discountAmount: discountAmount ? Number(discountAmount) : undefined,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            isActive: isActive !== undefined ? isActive : true,
        });

        return NextResponse.json({ message: "Promotion created successfully", data: newPromotion }, { status: 201 });
    } catch (error: any) {
        console.error("Create Promotion Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Slug must be unique" }, { status: 400 });
        }
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
