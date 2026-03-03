import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import News from "@/model/news.model";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    try {
        const { slug } = await params;
        await connectDB();

        // Find public news only
        const news = await News.findOne({ slug, isPublished: true });

        if (!news) {
            return NextResponse.json({ message: "News not found" }, { status: 404 });
        }

        // Increase viewCount
        news.viewCount += 1;
        await news.save();

        return NextResponse.json({ data: news }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Public News Detail Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
