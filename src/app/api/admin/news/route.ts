import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import News from "@/model/news.model";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;
        await connectDB();
        const news = await News.find().sort({ createdAt: -1 });
        return NextResponse.json({ data: news }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch News Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const guard = await requireRole("ADMIN", "STAFF");
        if (!guard.ok) return guard.response;

        const body = await req.json();
        const { title, thumbnail, content, author, isPublished } = body;

        if (!title || !content) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        await connectDB();

        // Let mongoose middleware generate slug if not provided nicely
        const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();

        const newNews = await News.create({
            title,
            slug,
            thumbnail,
            content,
            author: author || "Admin",
            isPublished: isPublished !== undefined ? isPublished : true,
        });

        return NextResponse.json({ message: "News created successfully", data: newNews }, { status: 201 });
    } catch (error: any) {
        console.error("Create News Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Slug must be unique" }, { status: 400 });
        }
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
