/**
 * GET  /api/users      — danh sách user [ADMIN]
 * (Tạo user qua /api/auth/register)
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    const guard = await requireRole("ADMIN");
    if (!guard.ok) return guard.response;

    try {
        const sp = req.nextUrl.searchParams;
        const { page, limit, skip } = getPagination(sp);

        const filter: Record<string, unknown> = {};
        if (sp.get("role")) filter.role = sp.get("role");
        if (sp.get("q")) {
            filter.$or = [
                { name: { $regex: sp.get("q"), $options: "i" } },
                { email: { $regex: sp.get("q"), $options: "i" } },
            ];
        }

        const col = await getCollection("users");
        const [docs, total] = await Promise.all([
            col.find(filter, { projection: { password: 0 } })
                .sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
            col.countDocuments(filter),
        ]);

        const users = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(users, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/users]", e);
        return serverError();
    }
}
