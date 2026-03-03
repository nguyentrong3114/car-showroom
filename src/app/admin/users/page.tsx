"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaSearch, FaUserShield, FaUsers, FaSpinner, FaExchangeAlt } from "react-icons/fa";

interface IUser {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    role: "ADMIN" | "USER";
    createdAt: string;
}

const ROLE_STYLE: Record<string, string> = {
    "ADMIN": "bg-red-100 text-red-600",
    "USER": "bg-neutral-100 text-neutral-600",
};

export default function AdminUsersPage() {
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState<IUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/users");
            if (res.ok) {
                const json = await res.json();
                setUsers(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleRole = async (id: string, currentRole: string) => {
        const newRole = currentRole === "ADMIN" ? "USER" : "ADMIN";

        if (!confirm(`Bạn có chắc muốn đổi quyền của người dùng này thành ${newRole}?`)) return;

        try {
            setUpdatingId(id);
            const res = await fetch(`/api/admin/users/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role: newRole }),
            });

            if (res.ok) {
                setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
            } else {
                const data = await res.json();
                alert(data.message || "Lỗi thay đổi quyền!");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setUpdatingId(null);
        }
    };

    const filtered = users.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Quản lý người dùng" />
            <div className="flex-1 overflow-y-auto p-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-neutral-900">{users.length}</p>
                        <p className="text-xs text-neutral-400 font-semibold mt-1">Tổng người dùng</p>
                    </div>
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-red-600">{users.filter(u => u.role === "ADMIN").length}</p>
                        <p className="text-xs text-neutral-400 font-semibold mt-1">Quản trị viên (ADMIN)</p>
                    </div>
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-neutral-600">{users.filter(u => u.role === "USER").length}</p>
                        <p className="text-xs text-neutral-400 font-semibold mt-1">Khách hàng (USER)</p>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                    <div className="relative w-64">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm tên, email..." className="pl-9 pr-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 w-full" />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden relative">
                    {loading && (
                        <div className="absolute inset-0 bg-white/80 z-10 flex items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl" />
                        </div>
                    )}
                    <div className="overflow-x-auto min-h-[300px]">
                        <table className="w-full text-sm">
                            <thead className="bg-neutral-50 border-b border-neutral-200">
                                <tr>
                                    {["Tài khoản", "Email / Liên hệ", "Vai trò", "Ngày đăng ký", "Hành động"].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(user => (
                                    <tr key={user._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center text-neutral-500 font-bold shrink-0 uppercase text-xs border border-white shadow-sm">
                                                    {user.name ? user.name.charAt(0) : <FaUserShield />}
                                                </div>
                                                <p className="font-semibold text-neutral-900 text-sm">{user.name || "Chưa cập nhật"}</p>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs text-neutral-600 font-medium">{user.email}</p>
                                            {user.phone && <p className="text-[10px] text-neutral-400 mt-0.5">{user.phone}</p>}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${ROLE_STYLE[user.role] || "bg-neutral-100 text-neutral-600"}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-semibold text-neutral-700">
                                            {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                {updatingId === user._id ? (
                                                    <div className="flex justify-center w-8"><FaSpinner className="animate-spin text-neutral-400" /></div>
                                                ) : (
                                                    <button
                                                        onClick={() => handleToggleRole(user._id, user.role)}
                                                        className="h-8 px-3 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600 transition-colors text-xs font-semibold border border-red-100"
                                                        title="Đổi quyền hạn"
                                                    >
                                                        <FaExchangeAlt className="mr-1.5 opacity-70" /> {user.role === "ADMIN" ? "Hạ xuống USER" : "Cấp quyền ADMIN"}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="text-center py-16 text-neutral-400">
                                            <FaUsers className="mx-auto text-4xl mb-3 opacity-20" />
                                            <p className="text-sm">Không tìm thấy người dùng nào</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
