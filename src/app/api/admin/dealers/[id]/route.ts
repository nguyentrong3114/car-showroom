import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Dealer from "@/model/dealer.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await connectDB();
        const dealer = await Dealer.findById(id);

        if (!dealer) {
            return NextResponse.json({ message: "Dealer not found" }, { status: 404 });
        }

        return NextResponse.json({ data: dealer }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Dealer Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { name, address, city, phone, email, workingHours, mapsUrl, isActive } = body;

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

        const existing = await Dealer.findOne({ slug, _id: { $ne: id } });
        if (existing) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const updatedDealer = await Dealer.findByIdAndUpdate(id, {
            name,
            slug,
            address,
            city,
            phone,
            email,
            workingHours,
            mapsUrl,
            isActive: isActive !== undefined ? isActive : true,
        }, { new: true });

        if (!updatedDealer) {
            return NextResponse.json({ message: "Dealer not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Dealer updated successfully", data: updatedDealer }, { status: 200 });
    } catch (error: any) {
        console.error("Update Dealer Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN");
        if (!guard.ok) return guard.response;

        await connectDB();

        const deletedDealer = await Dealer.findByIdAndDelete(id);

        if (!deletedDealer) {
            return NextResponse.json({ message: "Dealer not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Dealer deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Dealer Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
