/**
 * GET  /api/test-drives       — danh sách lịch lái thử [ADMIN/STAFF]
 * POST /api/test-drives       — đặt lịch lái thử (public)
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, created, badRequest, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const sp = req.nextUrl.searchParams;
        const { page, limit, skip } = getPagination(sp);

        const filter: Record<string, unknown> = {};
        if (sp.get("status")) filter.status = sp.get("status");

        const col = await getCollection("testDrives");
        const [docs, total] = await Promise.all([
            col.find(filter).sort({ preferredDate: 1 }).skip(skip).limit(limit).toArray(),
            col.countDocuments(filter),
        ]);

        const result = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(result, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/test-drives]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const required = ["carName", "fullName", "phone", "preferredDate"] as const;
        for (const field of required) {
            if (!body[field]) return badRequest(`Thiếu trường bắt buộc: ${field}`);
        }

        if (!/^(0|\+84)[0-9]{8,10}$/.test(body.phone.replace(/\s/g, ""))) {
            return badRequest("Số điện thoại không hợp lệ.");
        }

        const date = new Date(body.preferredDate);
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (isNaN(date.getTime()) || date < today) {
            return badRequest("Ngày lái thử phải là hôm nay hoặc trong tương lai.");
        }

        const col = await getCollection("testDrives");
        const now = new Date();
        const result = await col.insertOne({
            ...body,
            status: "PENDING",
            createdAt: now,
            updatedAt: now,
        });

        return created(
            { id: result.insertedId.toString(), ...body, status: "PENDING" },
            "Đặt lịch lái thử thành công! Chúng tôi sẽ liên hệ sớm."
        );
    } catch (e) {
        console.error("[POST /api/test-drives]", e);
        return serverError();
    }
}
