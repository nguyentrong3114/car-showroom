import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import ServiceBooking from "@/model/serviceBooking.model";
import { requireRole } from "@/lib/auth-guard";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const {
            userId,
            fullName,
            phone,
            email,
            carBrand,
            carModel,
            licensePlate,
            serviceType,
            preferredDate,
            timeSlot,
            notes,
        } = body;

        // Enhanced validation
        if (
            !fullName ||
            !phone ||
            !email ||
            !carBrand ||
            !carModel ||
            !licensePlate ||
            !serviceType ||
            !preferredDate ||
            !timeSlot
        ) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        await connectDB();

        const newServiceBooking = await ServiceBooking.create({
            userId: userId || null,
            fullName,
            phone,
            email,
            carBrand,
            carModel,
            licensePlate,
            serviceType,
            preferredDate,
            timeSlot,
            notes,
        });

        return NextResponse.json(
            { message: "Service booked successfully", data: newServiceBooking },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Service Booking Error:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        await connectDB();
        const bookings = await ServiceBooking.find().sort({ createdAt: -1 });

        return NextResponse.json({ data: bookings }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Services Error:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}
