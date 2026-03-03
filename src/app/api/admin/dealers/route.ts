import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Dealer from "@/model/dealer.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;
        await connectDB();
        const dealers = await Dealer.find().sort({ createdAt: -1 });
        return NextResponse.json({ data: dealers }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Dealers Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { name, address, city, phone, email, workingHours, mapsUrl, isActive } = body;

        if (!name || !address || !city || !phone) {
            return NextResponse.json({ message: "Vui lòng cung cấp đủ thông tin nhà phân phối" }, { status: 400 });
        }

        await connectDB();

        let slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

        const existingDealer = await Dealer.findOne({ slug });
        if (existingDealer) {
            slug = slug + "-" + Date.now().toString().slice(-4);
        }

        const newDealer = await Dealer.create({
            name,
            slug,
            address,
            city,
            phone,
            email,
            workingHours,
            mapsUrl,
            isActive: isActive !== undefined ? isActive : true,
        });

        return NextResponse.json({ message: "Dealer created successfully", data: newDealer }, { status: 201 });
    } catch (error: any) {
        console.error("Create Dealer Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Tên đại lý đã tồn tại." }, { status: 400 });
        }
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
