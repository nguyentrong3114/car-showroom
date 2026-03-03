export { auth as middleware } from "auth.edge";

export const config = {
    matcher: [
        /*
         * Không áp dụng middleware cho:
         * - api/auth (NextAuth routes)
         * - _next/static (static files)
         * - _next/image (image optimization)
         * - favicon
         */
        "/((?!api/auth|_next/static|_next/image|favicon.ico).*)",
    ],
};
