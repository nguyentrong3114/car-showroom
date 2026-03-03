/**
 * PATCH  /api/bookings/[id]   — cập nhật trạng thái booking [ADMIN/STAFF]
 * DELETE /api/bookings/[id]   — xóa booking [ADMIN]
 */
import { type NextRequest } from "next/server";
import { getCollection, parseObjectId } from "@/lib/db";
import { ok, notFound, badRequest, noContent, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

type Ctx = { params: Promise<{ id: string }> };

const VALID_STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;

export async function PATCH(req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const oid = parseObjectId(id);
        if (!oid) return badRequest("ID không hợp lệ.");

        const { status } = await req.json();
        if (!VALID_STATUSES.includes(status)) {
            return badRequest(`Trạng thái phải là: ${VALID_STATUSES.join(", ")}`);
        }

        const col = await getCollection("bookings");
        const result = await col.findOneAndUpdate(
            { _id: oid },
            { $set: { status, updatedAt: new Date() } },
            { returnDocument: "after" }
        );

        if (!result) return notFound("Không tìm thấy lịch đặt.");
        const { _id, ...rest } = result;
        return ok({ id: _id.toString(), ...rest });
    } catch (e) {
        console.error("[PATCH /api/bookings/[id]]", e);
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

        const col = await getCollection("bookings");
        const result = await col.deleteOne({ _id: oid });
        if (result.deletedCount === 0) return notFound("Không tìm thấy lịch đặt.");
        return noContent();
    } catch (e) {
        console.error("[DELETE /api/bookings/[id]]", e);
        return serverError();
    }
}
