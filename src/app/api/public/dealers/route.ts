/**
 * GET /api/public/dealers — danh sách đại lý (public, chỉ trả về isActive: true)
 */
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import Dealer from "@/model/dealer.model";

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const dealers = await Dealer.find({ isActive: true }).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: dealers }, { status: 200 });
    } catch (error: unknown) {
        console.error("Fetch Public Dealers Error:", error);
        return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
    }
}
