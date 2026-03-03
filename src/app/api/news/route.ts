/**
 * GET  /api/news       — danh sách tin tức (public)
 * POST /api/news       — tạo bài viết [ADMIN/STAFF]
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, created, badRequest, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    try {
        const sp = req.nextUrl.searchParams;
        const { page, limit, skip } = getPagination(sp);

        const filter: Record<string, unknown> = {};
        if (sp.get("category")) filter.category = sp.get("category");
        if (sp.get("status")) filter.status = sp.get("status");
        else filter.status = "PUBLISHED"; // Public chỉ thấy đã đăng
        if (sp.get("q")) filter.title = { $regex: sp.get("q"), $options: "i" };

        const col = await getCollection("news");
        const [docs, total] = await Promise.all([
            col.find(filter).sort({ publishedAt: -1 }).skip(skip).limit(limit).toArray(),
            col.countDocuments(filter),
        ]);

        const news = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(news, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/news]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const body = await req.json();

        if (!body.title || !body.slug || !body.content) {
            return badRequest("Thiếu thông tin bắt buộc: title, slug, content.");
        }

        const col = await getCollection("news");
        const existing = await col.findOne({ slug: body.slug });
        if (existing) return badRequest("Slug đã tồn tại.");

        const now = new Date();
        const result = await col.insertOne({
            ...body,
            status: body.status ?? "DRAFT",
            publishedAt: body.status === "PUBLISHED" ? now : null,
            authorId: guard.user.id,
            createdAt: now,
            updatedAt: now,
        });

        return created({ id: result.insertedId.toString(), ...body });
    } catch (e) {
        console.error("[POST /api/news]", e);
        return serverError();
    }
}
