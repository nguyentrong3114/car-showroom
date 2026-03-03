import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/model/product";
import News from "@/model/news.model";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const limit = parseInt(searchParams.get("limit") || "10");
        const page = parseInt(searchParams.get("page") || "1");

        const query: any = { isPublished: true };

        const total = await News.countDocuments(query);
        const news = await News.find(query)
            .sort({ publishedAt: -1, createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        return NextResponse.json({
            data: news,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        }, { status: 200 });
    } catch (error: any) {
        console.error("Fetch Public News Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
