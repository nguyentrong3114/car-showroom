"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaSearch, FaCalendarCheck, FaCheck, FaTimes, FaSpinner } from "react-icons/fa";
import { useToast } from "@/components/ui/toast";

const STATUS_LABEL: Record<string, string> = {
    PENDING: "Chờ xác nhận",
    CONFIRMED: "Đã xác nhận",
    PROCESSING: "Đang xử lý",
    COMPLETED: "Hoàn thành",
    CANCELLED: "Hủy",
};

const STATUS_STYLE: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    CONFIRMED: "bg-blue-100 text-blue-700",
    PROCESSING: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-600",
};

interface OrderItem {
    id: string;
    carId: string;
    price: number;
    quantity: number;
}

interface OrderRow {
    id: string;
    orderNumber: string;
    userId: string;
    customerName: string;
    customerPhone: string;
    items: OrderItem[];
    totalAmount: number;
    status: string;
    createdAt: string;
}

export default function AdminOrdersPage() {
    const [search, setSearch] = useState("");
    const [orders, setOrders] = useState<OrderRow[]>([]);
    const [loading, setLoading] = useState(true);
    const { show } = useToast();

    useEffect(() => {
        fetch("/api/admin/orders")
            .then((res) => res.json())
            .then((json) => {
                if (json.success && json.data) setOrders(json.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const handleUpdateStatus = async (id: string, status: string) => {
        try {
            const res = await fetch(`/api/admin/orders/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            const json = await res.json();
            if (json.success && json.data) {
                setOrders((prev) =>
                    prev.map((o) => (o.id === id ? { ...o, status: json.data.status } : o))
                );
                show({
                    type: "success",
                    title: "Cập nhật đơn thành công",
                    description: `Trạng thái mới: ${STATUS_LABEL[status] ?? status}`,
                });
            } else {
                const msg = json.error || "Cập nhật thất bại";
                show({ type: "error", title: "Lỗi cập nhật đơn", description: msg });
            }
        } catch (e) {
            console.error(e);
            show({ type: "error", title: "Lỗi kết nối", description: "Vui lòng thử lại sau." });
        }
    };

    const filtered = orders.filter(
        (o) =>
            (o.customerName && o.customerName.toLowerCase().includes(search.toLowerCase())) ||
            (o.orderNumber && o.orderNumber.toLowerCase().includes(search.toLowerCase())) ||
            o.id.includes(search)
    );

    const countByStatus = (s: string) => orders.filter((o) => o.status === s).length;

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <AdminHeader title="Đơn đặt xe" />
            <div className="flex-1 overflow-y-auto p-6">
                {/* Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {[
                        { key: "PENDING", label: "Chờ xác nhận", color: "text-yellow-600" },
                        { key: "CONFIRMED", label: "Đã xác nhận", color: "text-blue-600" },
                        { key: "COMPLETED", label: "Hoàn thành", color: "text-green-600" },
                        { key: "CANCELLED", label: "Đã hủy", color: "text-red-600" },
                    ].map((s) => (
                        <div key={s.key} className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center">
                            <p className={`text-xl font-bold ${s.color}`}>{countByStatus(s.key)}</p>
                            <p className="text-xs text-neutral-400">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-3 mb-5">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm mã đơn, khách hàng..." className="pl-9 pr-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 w-64" />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-16 text-neutral-400">
                            <FaSpinner className="animate-spin text-2xl mr-2" />
                            <span className="text-sm">Đang tải...</span>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-neutral-50 border-b border-neutral-200">
                                    <tr>
                                        {["Mã đơn", "Khách hàng", "Sản phẩm", "Ngày đặt", "Giá trị", "Trạng thái", "Hành động"].map((h) => (
                                            <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((order) => {
                                        const dateStr = order.createdAt ? new Date(order.createdAt).toLocaleDateString("vi-VN") : "—";
                                        const priceStr = order.totalAmount != null ? new Intl.NumberFormat("vi-VN").format(order.totalAmount) + " ₫" : "—";
                                        const label = STATUS_LABEL[order.status] ?? order.status;
                                        return (
                                            <tr key={order.id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                                <td className="px-5 py-4 font-mono text-xs text-neutral-500">{order.orderNumber || order.id}</td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-neutral-900 text-xs">{order.customerName}</p>
                                                    <p className="text-[10px] text-neutral-400">{order.customerPhone}</p>
                                                </td>
                                                <td className="px-5 py-4 text-xs text-neutral-600">{order.items?.length ? `${order.items.length} SP` : "—"}</td>
                                                <td className="px-5 py-4 text-xs text-neutral-500">{dateStr}</td>
                                                <td className="px-5 py-4 text-xs font-semibold text-neutral-700">{priceStr}</td>
                                                <td className="px-5 py-4">
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[order.status] ?? "bg-neutral-100"}`}>{label}</span>
                                                </td>
                                                <td className="px-5 py-4">
                                                    {order.status === "PENDING" ? (
                                                        <div className="flex items-center gap-1">
                                                            <button onClick={() => handleUpdateStatus(order.id, "CONFIRMED")} className="flex items-center gap-1 bg-green-100 hover:bg-green-200 text-green-700 text-[10px] font-bold px-2 py-1 rounded-lg transition-colors">
                                                                <FaCheck className="text-[8px]" /> Duyệt
                                                            </button>
                                                            <button onClick={() => handleUpdateStatus(order.id, "CANCELLED")} className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-600 text-[10px] font-bold px-2 py-1 rounded-lg transition-colors">
                                                                <FaTimes className="text-[8px]" /> Hủy
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className="text-[10px] text-neutral-400">—</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {!loading && filtered.length === 0 && (
                        <div className="text-center py-16 text-neutral-400">
                            <FaCalendarCheck className="mx-auto text-3xl mb-2 opacity-20" />
                            <p className="text-sm">Không tìm thấy đơn hàng</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
