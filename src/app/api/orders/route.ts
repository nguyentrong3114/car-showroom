/**
 * GET  /api/orders  — danh sách đơn của tôi
 * POST /api/orders  — tạo đơn đặt xe (yêu cầu đăng nhập)
 */
import { type NextRequest } from "next/server";
import { orders } from "@/lib/collections";
import { ok, created, badRequest, serverError } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth-guard";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

function makeOrderNumber() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `ORD-${y}${m}${d}-${rand}`;
}

export async function GET(_req: NextRequest) {
    const guard = await requireAuth();
    if (!guard.ok) return guard.response;

    try {
        const list = await orders.findByUser(guard.user.id);
        return ok(list);
    } catch (e) {
        console.error("[GET /api/orders]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    const guard = await requireAuth();
    if (!guard.ok) return guard.response;

    try {
        const body = await req.json();
        const carId = body?.carId as string | undefined;
        const quantityRaw = body?.quantity as unknown;
        const quantity = Math.max(1, Math.min(10, Number(quantityRaw ?? 1) || 1));
        const note = (body?.note as string | undefined) ?? null;
        const paymentMethod = (body?.paymentMethod as string | undefined) ?? null;

        if (!carId) return badRequest("Thiếu carId.");

        await connectDB();
        const car = await Car.findById(carId).lean();
        if (!car) return badRequest("Không tìm thấy xe.");

        const unitPrice = Number((car as any).discountPrice ?? (car as any).price ?? 0);
        if (!unitPrice || unitPrice <= 0) return badRequest("Giá xe không hợp lệ.");

        const orderNumber = makeOrderNumber();
        const totalAmount = unitPrice * quantity;

        const order = await orders.create({
            orderNumber,
            userId: guard.user.id,
            items: [
                {
                    id: "",
                    orderId: orderNumber,
                    carId,
                    price: unitPrice,
                    quantity,
                },
            ],
            totalAmount,
            status: "PENDING",
            paymentMethod,
            note,
        });

        return created(order, "Đặt xe thành công. Chúng tôi sẽ liên hệ xác nhận sớm.");
    } catch (e) {
        console.error("[POST /api/orders]", e);
        return serverError();
    }
}

