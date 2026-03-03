import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import User from "@/model/user.model";
import { requireRole } from "@/lib/auth-guard";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { role } = body;

        if (!role || !["USER", "ADMIN"].includes(role)) {
            return NextResponse.json({ message: "Invalid role" }, { status: 400 });
        }

        await connectDB();

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true }
        ).select("-password");

        if (!updatedUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Role updated successfully", data: updatedUser }, { status: 200 });
    } catch (error: any) {
        console.error("Update User Role Error:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}
