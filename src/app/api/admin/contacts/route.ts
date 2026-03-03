/**
 * GET /api/admin/contacts — danh sách liên hệ [ADMIN/STAFF]
 */
import { type NextRequest } from "next/server";
import { getCollection } from "@/lib/db";
import { ok, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";

export async function GET(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const sp = req.nextUrl.searchParams;
        const unread = sp.get("unread") === "true";
        const { page, limit, skip } = getPagination(sp);

        const filter: Record<string, unknown> = {};
        if (unread) filter.isRead = false;

        const col = await getCollection("contacts");
        const [docs, total] = await Promise.all([
            col.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
            col.countDocuments(filter),
        ]);

        const contacts = docs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest }));
        return ok(contacts, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/admin/contacts]", e);
        return serverError();
    }
}

