/**
 * GET  /api/brands     — danh sách thương hiệu (public)
 * POST /api/brands     — tạo thương hiệu [ADMIN]
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, created, badRequest, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export async function GET(_req: NextRequest) {
    try {
        const col = await getCollection("brands");
        const docs = await col.find({}).sort({ name: 1 }).toArray();
        const brands = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(brands);
    } catch (e) {
        console.error("[GET /api/brands]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    const guard = await requireRole("ADMIN");
    if (!guard.ok) return guard.response;

    try {
        const body = await req.json();

        if (!body.name || !body.slug) {
            return badRequest("Thiếu thông tin bắt buộc: name, slug.");
        }

        const col = await getCollection("brands");
        const existing = await col.findOne({ slug: body.slug });
        if (existing) return badRequest("Slug thương hiệu đã tồn tại.");

        const now = new Date();
        const result = await col.insertOne({ ...body, createdAt: now, updatedAt: now });
        return created({ id: result.insertedId.toString(), ...body });
    } catch (e) {
        console.error("[POST /api/brands]", e);
        return serverError();
    }
}
