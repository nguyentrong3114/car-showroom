/**
 * PATCH /api/admin/contacts/[id] — đánh dấu đã đọc [ADMIN/STAFF]
 * DELETE /api/admin/contacts/[id] — xóa liên hệ [ADMIN]
 */
import { type NextRequest } from "next/server";
import { getCollection, parseObjectId } from "@/lib/db";
import { ok, noContent, badRequest, notFound, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const oid = parseObjectId(id);
        if (!oid) return badRequest("ID không hợp lệ.");

        const body = await req.json().catch(() => ({}));
        const isRead = body?.isRead;
        if (typeof isRead !== "boolean") return badRequest("Thiếu isRead (boolean).");

        const col = await getCollection("contacts");
        const result = await col.findOneAndUpdate(
            { _id: oid },
            { $set: { isRead } },
            { returnDocument: "after" }
        );
        if (!result) return notFound("Không tìm thấy liên hệ.");

        const { _id, ...rest } = result;
        return ok({ id: _id.toString(), ...rest });
    } catch (e) {
        console.error("[PATCH /api/admin/contacts/[id]]", e);
        return serverError();
    }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const oid = parseObjectId(id);
        if (!oid) return badRequest("ID không hợp lệ.");

        const col = await getCollection("contacts");
        const result = await col.deleteOne({ _id: oid });
        if (result.deletedCount === 0) return notFound("Không tìm thấy liên hệ.");
        return noContent();
    } catch (e) {
        console.error("[DELETE /api/admin/contacts/[id]]", e);
        return serverError();
    }
}

