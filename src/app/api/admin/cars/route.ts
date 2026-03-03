import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product"; // Or wherever connectDB is exported
import Car from "@/model/product";
import { requireRole } from "@/lib/auth-guard"; // Ensure to protect API

export async function GET(req: NextRequest) {
    try {
        // Only Admin or Staff should access
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response; // remove if you don't have this or handle another way

        await connectDB();
        const cars = await Car.find().sort({ createdAt: -1 });

        return NextResponse.json({ data: cars }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Admin Cars Error:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        // Only Admin or Staff can create
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();

        // Basic validation
        if (!body.name || !body.brand || !body.price || !body.type || !body.transmission || !body.fuel || !body.seats) {
            return NextResponse.json(
                { message: "Missing required fields for Car" },
                { status: 400 }
            );
        }

        await connectDB();

        // The 'slug' will automatically be generated in pre("save") hook if not provided
        const newCar = new Car(body);
        await newCar.save();

        return NextResponse.json(
            { message: "Car created successfully", data: newCar },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Create Car Error:", error);
        // Handle duplicate slug or other mongodb errors
        if (error.code === 11000) {
            return NextResponse.json({ message: "Car with this slug or name already exists" }, { status: 400 });
        }
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}
