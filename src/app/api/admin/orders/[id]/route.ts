/**
 * PATCH /api/admin/orders/[id] — cập nhật trạng thái đơn hàng [ADMIN/STAFF]
 */
import { type NextRequest } from "next/server";
import { orders } from "@/lib/collections";
import { ok, notFound, badRequest, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import type { OrderStatus } from "@/lib/models";

type Ctx = { params: Promise<{ id: string }> };

const VALID_STATUSES: OrderStatus[] = [
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "COMPLETED",
    "CANCELLED",
];

export async function PATCH(req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const body = await req.json();
        const { status } = body;

        if (!status || !VALID_STATUSES.includes(status)) {
            return badRequest(
                `Trạng thái phải là một trong: ${VALID_STATUSES.join(", ")}`
            );
        }

        const updated = await orders.updateStatus(id, status);
        if (!updated) return notFound("Không tìm thấy đơn hàng.");

        return ok(updated);
    } catch (e) {
        console.error("[PATCH /api/admin/orders/[id]]", e);
        return serverError();
    }
}
