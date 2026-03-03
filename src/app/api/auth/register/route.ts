import { NextRequest, NextResponse } from "next/server";
import { users } from "@/helper";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "Vui lòng điền đầy đủ thông tin." },
                { status: 400 }
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: "Mật khẩu phải có ít nhất 6 ký tự." },
                { status: 400 }
            );
        }

        const existing = await users.findByEmail(email);
        if (existing) {
            return NextResponse.json(
                { error: "Email này đã được sử dụng." },
                { status: 409 }
            );
        }

        const hashed = await bcrypt.hash(password, 12);
        const user = await users.create({ name, email, password: hashed });

        return NextResponse.json(
            {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    createdAt: user.createdAt,
                },
            },
            { status: 201 }
        );
    } catch (err) {
        console.error("[REGISTER]", err);
        return NextResponse.json({ error: "Lỗi máy chủ." }, { status: 500 });
    }
}
