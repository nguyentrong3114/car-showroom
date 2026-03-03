/**
 * GET /api/admin/stats — dữ liệu cho chart dashboard [ADMIN/STAFF]
 * Trả về: revenueByMonth (6 tháng gần nhất), ordersByStatus
 */
import { orders } from "@/lib/collections";
import { ok, serverError } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import type { OrderStatus } from "@/lib/models";

const STATUS_LABELS: Record<OrderStatus, string> = {
    PENDING: "Chờ xử lý",
    CONFIRMED: "Đã xác nhận",
    PROCESSING: "Đang xử lý",
    COMPLETED: "Hoàn thành",
    CANCELLED: "Đã hủy",
};

export async function GET() {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const all = await orders.findAll();

        const now = new Date();
        const months: { month: string; year: number; revenue: number; count: number }[] = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const next = new Date(d.getFullYear(), d.getMonth() + 1, 0);
            const monthOrders = all.filter((o) => {
                const created = new Date(o.createdAt);
                return created >= d && created <= next;
            });
            const revenue = monthOrders
                .filter((o) => o.status !== "CANCELLED")
                .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
            months.push({
                month: `${d.getMonth() + 1}/${d.getFullYear()}`,
                year: d.getFullYear(),
                revenue,
                count: monthOrders.length,
            });
        }

        const statusCounts: Record<OrderStatus, number> = {
            PENDING: 0,
            CONFIRMED: 0,
            PROCESSING: 0,
            COMPLETED: 0,
            CANCELLED: 0,
        };
        all.forEach((o) => {
            if (statusCounts[o.status] !== undefined) statusCounts[o.status]++;
        });

        const ordersByStatus = (Object.entries(statusCounts) as [OrderStatus, number][]).map(
            ([status, count]) => ({
                status,
                label: STATUS_LABELS[status],
                count,
            })
        );

        return ok({
            revenueByMonth: months,
            ordersByStatus,
        });
    } catch (e) {
        console.error("[GET /api/admin/stats]", e);
        return serverError();
    }
}
