/**
 * POST /api/public/contacts — gửi form liên hệ (public)
 */
import { type NextRequest } from "next/server";
import { contacts } from "@/lib/collections";
import { created, badRequest, serverError } from "@/lib/api-response";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { fullName, email, phone, subject, message } = body;

        if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !message?.trim()) {
            return badRequest("Vui lòng điền đầy đủ: Họ tên, Email, Số điện thoại, Nội dung.");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return badRequest("Email không hợp lệ.");
        }

        const contact = await contacts.create({
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            subject: subject?.trim() || null,
            message: message.trim(),
            isRead: false,
        });

        return created(
            { id: contact.id },
            "Gửi liên hệ thành công. Chúng tôi sẽ phản hồi sớm nhất."
        );
    } catch (e) {
        console.error("[POST /api/public/contacts]", e);
        return serverError();
    }
}
