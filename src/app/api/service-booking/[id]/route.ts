import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import ServiceBooking from "@/model/serviceBooking.model";
import { requireRole } from "@/lib/auth-guard";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { status } = body;

        if (!status) {
            return NextResponse.json({ message: "Missing status field" }, { status: 400 });
        }

        await connectDB();

        const updatedServiceBooking = await ServiceBooking.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedServiceBooking) {
            return NextResponse.json({ message: "Service booking not found" }, { status: 404 });
        }

        return NextResponse.json(
            { message: "Status updated successfully", data: updatedServiceBooking },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("Update Service Booking Error:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
