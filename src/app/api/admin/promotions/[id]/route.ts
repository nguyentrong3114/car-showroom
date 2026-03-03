import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Promotion from "@/model/promotion.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await connectDB();
        const promotion = await Promotion.findById(id);

        if (!promotion) {
            return NextResponse.json({ message: "Promotion not found" }, { status: 404 });
        }

        return NextResponse.json({ data: promotion }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Promotion Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { title, description, banner, discountPercentage, discountAmount, startDate, endDate, isActive } = body;

        await connectDB();

        const updatedPromotion = await Promotion.findByIdAndUpdate(id, {
            title,
            description,
            banner,
            discountPercentage: discountPercentage ? Number(discountPercentage) : undefined,
            discountAmount: discountAmount ? Number(discountAmount) : undefined,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            isActive,
        }, { new: true });

        if (!updatedPromotion) {
            return NextResponse.json({ message: "Promotion not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Promotion updated successfully", data: updatedPromotion }, { status: 200 });
    } catch (error: any) {
        console.error("Update Promotion Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN"); // Only admins can delete
        if (!guard.ok) return guard.response;

        await connectDB();

        const deletedPromotion = await Promotion.findByIdAndDelete(id);

        if (!deletedPromotion) {
            return NextResponse.json({ message: "Promotion not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Promotion deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Promotion Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
