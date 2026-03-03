import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import User from "@/model/user.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN"); // Only ADMIN can view all users
        if (!guard.ok) return guard.response;

        await connectDB();
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        return NextResponse.json({ data: users }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Users Error:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
