import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const limit = parseInt(searchParams.get("limit") || "10");
        const brand = searchParams.get("brand");

        let query: any = { status: "available" };
        if (brand) {
            query.brand = brand;
        }

        const cars = await Car.find(query)
            .sort({ views: -1, createdAt: -1 }) // Sort by views or latest
            .limit(limit);

        return NextResponse.json({ data: cars }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Public Cars Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
