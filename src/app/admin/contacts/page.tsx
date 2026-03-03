"use client";

import { useEffect, useMemo, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaEnvelopeOpenText, FaSearch, FaSpinner, FaCheck, FaTrash } from "react-icons/fa";

type Contact = {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    subject?: string | null;
    message: string;
    isRead: boolean;
    createdAt: string;
};

export default function AdminContactsPage() {
    const [search, setSearch] = useState("");
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [filterUnread, setFilterUnread] = useState(false);

    const fetchContacts = async (unread: boolean) => {
        setLoading(true);
        try {
            const url = unread ? "/api/admin/contacts?unread=true" : "/api/admin/contacts";
            const res = await fetch(url);
            const json = await res.json().catch(() => ({}));
            if (json.success && json.data) setContacts(json.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts(filterUnread);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterUnread]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return contacts;
        return contacts.filter((c) =>
            [c.fullName, c.email, c.phone, c.subject ?? "", c.message]
                .join(" ")
                .toLowerCase()
                .includes(q)
        );
    }, [contacts, search]);

    const markRead = async (id: string, isRead: boolean) => {
        setBusyId(id);
        try {
            const res = await fetch(`/api/admin/contacts/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isRead }),
            });
            const json = await res.json().catch(() => ({}));
            if (res.ok && json.success) {
                setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, isRead: json.data.isRead } : c)));
            } else {
                alert(json.error || json.message || "Không thể cập nhật.");
            }
        } catch (e) {
            console.error(e);
            alert("Lỗi kết nối.");
        } finally {
            setBusyId(null);
        }
    };

    const deleteContact = async (id: string) => {
        if (!confirm("Bạn chắc chắn muốn xóa liên hệ này?")) return;
        setBusyId(id);
        try {
            const res = await fetch(`/api/admin/contacts/${id}`, { method: "DELETE" });
            if (res.status === 204) {
                setContacts((prev) => prev.filter((c) => c.id !== id));
            } else {
                const json = await res.json().catch(() => ({}));
                alert(json.error || json.message || "Không thể xóa.");
            }
        } catch (e) {
            console.error(e);
            alert("Lỗi kết nối.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Liên hệ khách hàng" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                    <div className="flex items-center gap-3">
                        <div className="relative w-80 max-w-full">
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Tìm theo tên, email, SĐT, chủ đề..."
                                className="pl-9 pr-4 py-2 w-full border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                            />
                        </div>
                        <label className="flex items-center gap-2 text-sm text-neutral-600">
                            <input
                                type="checkbox"
                                checked={filterUnread}
                                onChange={(e) => setFilterUnread(e.target.checked)}
                                className="w-4 h-4 text-red-600 rounded border-neutral-300 focus:ring-red-500"
                            />
                            Chỉ chưa đọc
                        </label>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden relative">
                    {loading && (
                        <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl" />
                        </div>
                    )}
                    <div className="overflow-x-auto min-h-[280px]">
                        <table className="w-full text-sm">
                            <thead className="bg-neutral-50 border-b border-neutral-200">
                                <tr>
                                    {["Khách hàng", "Chủ đề", "Nội dung", "Ngày", "Trạng thái", "Hành động"].map((h) => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((c) => {
                                    const dateStr = c.createdAt ? new Date(c.createdAt).toLocaleString("vi-VN") : "—";
                                    return (
                                        <tr key={c.id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                            <td className="px-5 py-4">
                                                <p className="font-bold text-neutral-900 text-xs">{c.fullName}</p>
                                                <p className="text-[10px] text-neutral-400">{c.phone} · {c.email}</p>
                                            </td>
                                            <td className="px-5 py-4 text-xs text-neutral-600">
                                                {c.subject || <span className="text-neutral-400">—</span>}
                                            </td>
                                            <td className="px-5 py-4 text-xs text-neutral-600 max-w-[420px]">
                                                <p className="line-clamp-2">{c.message}</p>
                                            </td>
                                            <td className="px-5 py-4 text-xs text-neutral-500 whitespace-nowrap">{dateStr}</td>
                                            <td className="px-5 py-4">
                                                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${c.isRead ? "bg-neutral-100 text-neutral-500" : "bg-blue-100 text-blue-700"}`}>
                                                    {c.isRead ? "Đã đọc" : "Chưa đọc"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-1.5 flex-wrap">
                                                    {!c.isRead && (
                                                        <button
                                                            disabled={busyId === c.id}
                                                            onClick={() => markRead(c.id, true)}
                                                            className="w-8 h-8 rounded-lg bg-green-50 hover:bg-green-100 flex items-center justify-center text-green-600 transition-colors disabled:opacity-70"
                                                            title="Đánh dấu đã đọc"
                                                        >
                                                            <FaCheck className="text-xs" />
                                                        </button>
                                                    )}
                                                    <button
                                                        disabled={busyId === c.id}
                                                        onClick={() => deleteContact(c.id)}
                                                        className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600 transition-colors disabled:opacity-70"
                                                        title="Xóa"
                                                    >
                                                        <FaTrash className="text-xs" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="text-center py-16 text-neutral-400">
                                            <FaEnvelopeOpenText className="mx-auto text-4xl mb-3 opacity-20" />
                                            <p className="text-sm">Chưa có liên hệ nào.</p>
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

