/**
 * API Response helpers — dùng thống nhất trong toàn bộ route handlers
 */
import { NextResponse } from "next/server";

export type ApiResponse<T = unknown> = {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
    meta?: {
        total?: number;
        page?: number;
        limit?: number;
        totalPages?: number;
    };
};

// ─── Success responses ────────────────────────────────────────────────────────

export function ok<T>(data: T, meta?: ApiResponse["meta"]): NextResponse<ApiResponse<T>> {
    return NextResponse.json({ success: true, data, meta }, { status: 200 });
}

export function created<T>(data: T, message = "Created successfully"): NextResponse<ApiResponse<T>> {
    return NextResponse.json({ success: true, data, message }, { status: 201 });
}

export function noContent(): NextResponse {
    return new NextResponse(null, { status: 204 });
}

// ─── Error responses ──────────────────────────────────────────────────────────

export function badRequest(error = "Bad request"): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status: 400 });
}

export function unauthorized(error = "Unauthorized"): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status: 401 });
}

export function forbidden(error = "Forbidden"): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status: 403 });
}

export function notFound(error = "Not found"): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status: 404 });
}

export function serverError(error = "Internal server error"): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status: 500 });
}

// ─── Pagination helper ────────────────────────────────────────────────────────

export function getPagination(searchParams: URLSearchParams) {
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10)));
    const skip = (page - 1) * limit;
    return { page, limit, skip };
}

export function paginatedMeta(total: number, page: number, limit: number) {
    return {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}
