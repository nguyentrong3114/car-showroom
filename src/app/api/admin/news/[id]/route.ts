import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import News from "@/model/news.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await connectDB();
        const news = await News.findById(id);

        if (!news) {
            return NextResponse.json({ message: "News not found" }, { status: 404 });
        }

        return NextResponse.json({ data: news }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch News Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        await connectDB();

        const updatedNews = await News.findByIdAndUpdate(id, body, { new: true });

        if (!updatedNews) {
            return NextResponse.json({ message: "News not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "News updated successfully", data: updatedNews }, { status: 200 });
    } catch (error: any) {
        console.error("Update News Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const guard = await requireRole("ADMIN"); // Only admins can delete news
        if (!guard.ok) return guard.response;

        await connectDB();

        const deletedNews = await News.findByIdAndDelete(id);

        if (!deletedNews) {
            return NextResponse.json({ message: "News not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "News deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete News Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
