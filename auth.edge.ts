/**
 * Middleware-safe auth config (Edge Runtime compatible)
 * No Prisma, no bcrypt — only JWT verification
 */
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";

export const { auth } = NextAuth({
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        Facebook({
            clientId: process.env.FACEBOOK_CLIENT_ID!,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
        }),
    ],
    session: { strategy: "jwt" },
    pages: {
        signIn: "/login",
        error: "/login",
    },
});
