/**
 * GET /api/admin/orders — danh sách đơn hàng [ADMIN/STAFF]
 */
import { type NextRequest } from "next/server";
import { orders, users } from "@/lib/collections";
import { ok, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import type { OrderStatus } from "@/lib/models";

export async function GET(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const sp = req.nextUrl.searchParams;
        const status = sp.get("status") as OrderStatus | null;
        const all = await orders.findAll();
        const filtered = status ? all.filter((o) => o.status === status) : all;

        const { page, limit, skip } = getPagination(sp);
        const total = filtered.length;
        const list = filtered.slice(skip, skip + limit);

        const enriched = await Promise.all(
            list.map(async (order) => {
                const user = await users.findById(order.userId);
                return {
                    ...order,
                    customerName: user?.name ?? "—",
                    customerPhone: user?.phone ?? "—",
                };
            })
        );

        return ok(enriched, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/admin/orders]", e);
        return serverError();
    }
}
