/**
 * GET /api/admin/brands/[id] — chi tiết thương hiệu
 * PUT /api/admin/brands/[id] — cập nhật [ADMIN/STAFF]
 * DELETE /api/admin/brands/[id] — xóa [ADMIN]
 */
import { type NextRequest } from "next/server";
import { brands } from "@/lib/collections";
import { ok, notFound, badRequest, serverError, noContent } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import type { UpdateBrandInput } from "@/lib/models";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
    try {
        const { id } = await params;
        const brand = await brands.findById(id);
        if (!brand) return notFound("Không tìm thấy thương hiệu.");
        return ok(brand);
    } catch (e) {
        console.error("[GET /api/admin/brands/[id]]", e);
        return serverError();
    }
}

export async function PUT(req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const body: UpdateBrandInput = await req.json();
        const updated = await brands.update(id, body);
        if (!updated) return notFound("Không tìm thấy thương hiệu.");
        return ok(updated);
    } catch (e) {
        console.error("[PUT /api/admin/brands/[id]]", e);
        return serverError();
    }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
    const guard = await requireRole("ADMIN");
    if (!guard.ok) return guard.response;

    try {
        const { id } = await params;
        const deleted = await brands.delete(id);
        if (!deleted) return notFound("Không tìm thấy thương hiệu.");
        return noContent();
    } catch (e) {
        console.error("[DELETE /api/admin/brands/[id]]", e);
        return serverError();
    }
}
