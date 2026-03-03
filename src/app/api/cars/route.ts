/**
 * GET  /api/cars        — danh sách xe (filter, search, pagination)
 * POST /api/cars        — tạo xe mới [ADMIN]
 */
import { type NextRequest } from "next/server";
import { ok, created, badRequest, serverError, getPagination, paginatedMeta } from "@/lib/api-response";
import { requireRole } from "@/lib/auth-guard";
import { connectDB } from "@/model/product";
import Car from "@/model/product";

export async function GET(req: NextRequest) {
    try {
        const sp = req.nextUrl.searchParams;
        const { page, limit, skip } = getPagination(sp);

        // Filters
        const filter: Record<string, unknown> = {};
        if (sp.get("brand")) filter.brand = sp.get("brand");
        if (sp.get("type")) filter.type = sp.get("type");
        if (sp.get("fuel")) filter.fuel = sp.get("fuel");
        if (sp.get("condition")) filter.condition = sp.get("condition");
        if (sp.get("inStock") === "true") filter.stock = { $gt: 0 };
        if (sp.get("q")) {
            filter.$or = [
                { name: { $regex: sp.get("q"), $options: "i" } },
                { brand: { $regex: sp.get("q"), $options: "i" } },
                { model: { $regex: sp.get("q"), $options: "i" } },
            ];
        }

        // Price range
        const minPrice = sp.get("minPrice");
        const maxPrice = sp.get("maxPrice");
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) (filter.price as Record<string, number>).$gte = Number(minPrice);
            if (maxPrice) (filter.price as Record<string, number>).$lte = Number(maxPrice);
        }

        await connectDB();
        const [docs, total] = await Promise.all([
            Car.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
            Car.countDocuments(filter),
        ]);

        return ok(docs, paginatedMeta(total, page, limit));
    } catch (e) {
        console.error("[GET /api/cars]", e);
        return serverError();
    }
}

export async function POST(req: NextRequest) {
    const guard = await requireRole("ADMIN", "STAFF");
    if (!guard.ok) return guard.response;

    try {
        const body = await req.json();

        // Basic validation (Mongoose schema requires these)
        const required = ["name", "brand", "model", "year", "price", "type", "transmission", "fuel", "seats"] as const;
        for (const k of required) {
            if (body?.[k] === undefined || body?.[k] === null || body?.[k] === "") {
                return badRequest(`Thiếu trường bắt buộc: ${k}`);
            }
        }

        await connectDB();
        const newCar = new Car(body);
        await newCar.save();

        return created(newCar);
    } catch (e) {
        console.error("[POST /api/cars]", e);
        return serverError();
    }
}
