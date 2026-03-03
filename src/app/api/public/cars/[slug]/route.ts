import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    try {
        const { slug } = await params;
        await connectDB();
        const car = await Car.findOne({ slug });

        if (!car) {
            return NextResponse.json({ message: "Car not found" }, { status: 404 });
        }

        return NextResponse.json({ data: car }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Public Car Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
