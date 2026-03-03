import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import TestDrive from "@/model/testDrive.model";
import { requireRole } from "@/lib/auth-guard";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const {
            userId,
            carName, // Changed from carId
            fullName,
            phone,
            email,
            preferredDate,
            timeSlot,
            notes,
        } = body;

        // Validate essential fields
        if (!carName || !fullName || !phone || !email || !preferredDate) { // timeSlot removed from validation
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        await connectDB();

        const newTestDrive = await TestDrive.create({
            userId: userId || null, // Optional, depending on if user is logged in
            carName, // Changed from carId
            fullName,
            phone,
            email,
            preferredDate,
            timeSlot,
            notes,
        });

        return NextResponse.json(
            { message: "Test drive scheduled successfully", data: newTestDrive },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Test Drive Error:", error);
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
        const testDrives = await TestDrive.find().sort({ createdAt: -1 });

        return NextResponse.json({ data: testDrives }, { status: 200 });
    } catch (error: any) {
        console.error("Test Drive Fetch Error:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}
