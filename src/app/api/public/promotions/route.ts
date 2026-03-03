/**
 * GET /api/public/promotions — danh sách khuyến mãi đang hiệu lực (public)
 */
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Promotion from "@/model/promotion.model";

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const now = new Date();
        const promotions = await Promotion.find({
            isActive: true,
            startDate: { $lte: now },
            endDate: { $gte: now },
        })
            .sort({ startDate: -1 })
            .lean();

        return NextResponse.json({ success: true, data: promotions }, { status: 200 });
    } catch (error: unknown) {
        console.error("Fetch Public Promotions Error:", error);
        return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
    }
}
