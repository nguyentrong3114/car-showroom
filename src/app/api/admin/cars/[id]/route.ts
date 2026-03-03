import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Car from "@/model/product";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await connectDB();
        const car = await Car.findById(id);

        if (!car) {
            return NextResponse.json({ message: "Car not found" }, { status: 404 });
        }

        return NextResponse.json({ data: car }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        await connectDB();

        const updatedCar = await Car.findByIdAndUpdate(id, body, {
            new: true, // Return updated document
            runValidators: true // Enforce schema validations
        });

        if (!updatedCar) {
            return NextResponse.json({ message: "Car not found" }, { status: 404 });
        }

        return NextResponse.json(
            { message: "Car updated successfully", data: updatedCar },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("Update Car Error:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        await connectDB();

        const deletedCar = await Car.findByIdAndDelete(id);

        if (!deletedCar) {
            return NextResponse.json({ message: "Car not found" }, { status: 404 });
        }

        return NextResponse.json(
            { message: "Car deleted successfully", id: id },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("Delete Car Error:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
