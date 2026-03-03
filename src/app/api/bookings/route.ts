/**
 * GET  /api/bookings      — danh sách đặt lịch xem xe [ADMIN/STAFF]
 * POST /api/bookings      — khách hàng đặt lịch xem xe (public)
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, created, badRequest, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export interface BookingInput {
    carName: string;
    carSlug?: string;
    fullName: string;
    phone: string;
    email?: string;
    showroom: string;
    preferredDate: string;   // ISO date string
    preferredTime: string;   // "HH:mm"
    note?: string;
}

export async function GET(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const sp = req.nextUrl.searchParams;
        const { page, limit, skip } = getPagination(sp);

        const filter: Record<string, unknown> = {};
        if (sp.get("status")) filter.status = sp.get("status");
        if (sp.get("carSlug")) filter.carSlug = sp.get("carSlug");

        const col = await getCollection("bookings");
        const [docs, total] = await Promise.all([
            col.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
            col.countDocuments(filter),
        ]);

        const bookings = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(bookings, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/bookings]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    try {
        const body: BookingInput = await req.json();

        // Validate required fields
        const required = ["carName", "fullName", "phone", "showroom", "preferredDate", "preferredTime"] as const;
        for (const field of required) {
            if (!body[field]) return badRequest(`Thiếu trường bắt buộc: ${field}`);
        }

        // Phone format check
        if (!/^(0|\+84)[0-9]{8,10}$/.test(body.phone.replace(/\s/g, ""))) {
            return badRequest("Số điện thoại không hợp lệ.");
        }

        // Date must be today or future
        const bookingDate = new Date(body.preferredDate);
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (isNaN(bookingDate.getTime()) || bookingDate < today) {
            return badRequest("Ngày hẹn phải là hôm nay hoặc trong tương lai.");
        }

        const col = await getCollection("bookings");
        const now = new Date();
        const result = await col.insertOne({
            ...body,
            status: "PENDING",
            createdAt: now,
            updatedAt: now,
        });

        return created({
            id: result.insertedId.toString(),
            ...body,
            status: "PENDING",
        }, "Đặt lịch thành công! Chúng tôi sẽ liên hệ xác nhận trong vòng 2 giờ làm việc.");
    } catch (e) {
        console.error("[POST /api/bookings]", e);
        return serverError();
    }
}
