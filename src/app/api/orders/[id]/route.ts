/**
 * PATCH /api/orders/[id] — hủy đơn của tôi (chỉ khi PENDING)
 */
import { type NextRequest } from "next/server";
import { orders } from "@/lib/collections";
import { ok, notFound, badRequest, forbidden, serverError } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth-guard";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(_req: NextRequest, { params }: Ctx) {
    const guard = await requireAuth();
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const existing = await orders.findById(id);
        if (!existing) return notFound("Không tìm thấy đơn hàng.");
        if (existing.userId !== guard.user.id) return forbidden("Bạn không có quyền thao tác đơn này.");
        if (existing.status !== "PENDING") return badRequest("Chỉ có thể hủy đơn ở trạng thái chờ xác nhận.");

        const updated = await orders.updateStatus(id, "CANCELLED");
        if (!updated) return notFound("Không tìm thấy đơn hàng.");
        return ok(updated);
    } catch (e) {
        console.error("[PATCH /api/orders/[id]]", e);
        return serverError();
    }
}

