import { auth } from "auth";
import { redirect } from "next/navigation";
import AdminSidebar from "./components/AdminSidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();
    const role = (session?.user as { role?: string } | undefined)?.role;

    // Chưa đăng nhập → chuyển về trang đăng nhập
    if (!session) {
        redirect("/login");
    }

    // Đã đăng nhập nhưng không đủ quyền → về trang chủ
    if (role !== "ADMIN" && role !== "STAFF") {
        redirect("/");
    }

    return (
        <div className="flex min-h-screen bg-neutral-50 overflow-x-hidden">
            <AdminSidebar />
            <div className="flex-1 flex flex-col min-w-0">
                {children}
            </div>
        </div>
    );
}
