import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

// GET /api/public/cars/featured
// Trả về 1 hoặc vài chiếc xe nổi bật (isFeatured = true), dùng cho "Bộ sưu tập nổi bật" ở trang đầu tiên
export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const limit = parseInt(searchParams.get("limit") || "1");

        const cars = await Car.find({ status: "available", isFeatured: true })
            .sort({ createdAt: -1 })
            .limit(limit);

        // Nếu chưa gắn cờ xe nổi bật nào, fallback: lấy xe có views cao nhất
        if (!cars.length) {
            const fallback = await Car.find({ status: "available" })
                .sort({ views: -1, createdAt: -1 })
                .limit(limit);
            return NextResponse.json({ data: fallback }, { status: 200 });
        }

        return NextResponse.json({ data: cars }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Featured Cars Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

