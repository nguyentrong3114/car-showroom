/**
 * GET    /api/cars/[slug]   — chi tiết 1 xe theo slug
 * PATCH  /api/cars/[slug]   — cập nhật xe [ADMIN]
 * DELETE /api/cars/[slug]   — xóa xe [ADMIN]
 */
import { type NextRequest } from "next/server";
import { ok, notFound, badRequest, noContent, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import mongoose from "mongoose";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
    try {
        const { slug } = await params;
        await connectDB();
        const doc = mongoose.Types.ObjectId.isValid(slug)
            ? await Car.findById(slug)
            : await Car.findOne({ slug });

        if (!doc) return notFound("Không tìm thấy xe.");
        return ok(doc);
    } catch (e) {
        console.error("[GET /api/cars/[slug]]", e);
        return serverError();
    }
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const { slug } = await params;
        const body = await req.json();
        if (!body || typeof body !== "object") return badRequest("Body không hợp lệ.");

        await connectDB();
        const query = mongoose.Types.ObjectId.isValid(slug) ? { _id: slug } : { slug };
        const updated = await Car.findOneAndUpdate(query, body, {
            new: true,
            runValidators: true,
        });
        if (!updated) return notFound("Không tìm thấy xe.");
        return ok(updated);
    } catch (e) {
        console.error("[PATCH /api/cars/[slug]]", e);
        return serverError();
    }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN");
    if (!guard.ok) return guard.response;

    try {
        const { slug } = await params;
        await connectDB();
        const query = mongoose.Types.ObjectId.isValid(slug) ? { _id: slug } : { slug };
        const deleted = await Car.findOneAndDelete(query);
        if (!deleted) return notFound("Không tìm thấy xe.");
        return noContent();
    } catch (e) {
        console.error("[DELETE /api/cars/[slug]]", e);
        return serverError();
    }
}
