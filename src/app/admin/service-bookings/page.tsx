"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaSearch, FaWrench, FaCheck, FaTimes, FaSpinner } from "react-icons/fa";

interface IServiceBooking {
    _id: string;
    fullName: string;
    phone: string;
    carBrand: string;
    carModel: string;
    licensePlate: string;
    serviceType: string;
    preferredDate: string;
    timeSlot: string;
    notes?: string;
    status: string;
}

const STATUS_STYLE: Record<string, string> = {
    "Pending": "bg-yellow-100 text-yellow-700",
    "Confirmed": "bg-blue-100 text-blue-700",
    "Completed": "bg-green-100 text-green-700",
    "Cancelled": "bg-red-100 text-red-600",
};

const SERVICE_TYPE_LOCALE: Record<string, string> = {
    "Maintenance": "Bảo dưỡng định kỳ",
    "Repair": "Sửa chữa",
    "Inspection": "Kiểm tra",
    "Other": "Dịch vụ khác",
};

export default function AdminServiceBookingsPage() {
    const [search, setSearch] = useState("");
    const [bookings, setBookings] = useState<IServiceBooking[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/service-booking");
            if (res.ok) {
                const json = await res.json();
                setBookings(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id: string, newStatus: string) => {
        try {
            setUpdatingId(id);
            const res = await fetch(`/api/service-booking/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b));
            } else {
                alert("Lỗi cập nhật trạng thái!");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setUpdatingId(null);
        }
    };

    const filtered = bookings.filter(b =>
        b.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        b.licensePlate?.toLowerCase().includes(search.toLowerCase()) ||
        b.phone?.includes(search)
    );

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Lịch bảo dưỡng & Dịch vụ" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {[
                        { label: "Chờ xác nhận (Pending)", count: bookings.filter(b => b.status === "Pending").length, color: "text-yellow-600" },
                        { label: "Đã xác nhận (Confirmed)", count: bookings.filter(b => b.status === "Confirmed").length, color: "text-blue-600" },
                        { label: "Hoàn thành (Completed)", count: bookings.filter(b => b.status === "Completed").length, color: "text-green-600" },
                        { label: "Đã hủy (Cancelled)", count: bookings.filter(b => b.status === "Cancelled").length, color: "text-red-600" },
                    ].map(s => (
                        <div key={s.label} className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                            <p className={`text-xl font-bold ${s.color}`}>{s.count}</p>
                            <p className="text-xs text-neutral-400 font-semibold mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-4 mb-5 flex-wrap">
                    <div className="relative w-64">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm khách hàng, biển số, sđt..." className="pl-9 pr-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 w-full" />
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
                                    {["Khách hàng", "Liên hệ", "Thông tin xe", "Dịch vụ", "Ngày & Giờ", "Ghi chú", "Trạng thái", "Hành động"].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(b => (
                                    <tr key={b._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-neutral-900 text-xs">{b.fullName}</p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs text-neutral-600 font-medium">{b.phone}</p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs font-semibold text-neutral-800">{b.carBrand} {b.carModel}</p>
                                            <p className="text-[10px] text-neutral-500 mt-0.5 bg-neutral-100 w-fit px-1.5 py-0.5 rounded border border-neutral-200">{b.licensePlate}</p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-xs font-medium text-neutral-700">{SERVICE_TYPE_LOCALE[b.serviceType] || b.serviceType}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs font-semibold text-neutral-700">
                                                {new Date(b.preferredDate).toLocaleDateString("vi-VN")}
                                            </p>
                                            <p className="text-[10px] text-neutral-400 font-medium mt-0.5">{b.timeSlot || "Flexible"}</p>
                                        </td>
                                        <td className="px-5 py-4 text-xs text-neutral-500 max-w-[150px] truncate" title={b.notes}>
                                            {b.notes || "—"}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[b.status] || "bg-neutral-100"}`}>
                                                {b.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            {updatingId === b._id ? (
                                                <div className="flex justify-center w-full"><FaSpinner className="animate-spin text-neutral-400" /></div>
                                            ) : (b.status === "Pending" || b.status === "Confirmed") ? (
                                                <div className="flex items-center gap-1.5 flex-wrap">
                                                    {b.status === "Pending" && (
                                                        <button onClick={() => handleUpdateStatus(b._id, "Confirmed")} className="flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-lg transition-colors border border-blue-200">
                                                            <FaCheck className="text-[8px]" /> Xác nhận
                                                        </button>
                                                    )}
                                                    {b.status === "Confirmed" && (
                                                        <button onClick={() => handleUpdateStatus(b._id, "Completed")} className="flex items-center gap-1 bg-green-50 hover:bg-green-100 text-green-600 text-[10px] font-bold px-2 py-1 rounded-lg transition-colors border border-green-200">
                                                            <FaCheck className="text-[8px]" /> Hoàn thành
                                                        </button>
                                                    )}
                                                    <button onClick={() => handleUpdateStatus(b._id, "Cancelled")} className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 text-[10px] font-bold px-2 py-1 rounded-lg transition-colors border border-red-200">
                                                        <FaTimes className="text-[8px]" /> Hủy
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-[10px] text-neutral-400 font-medium">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={8} className="text-center py-16 text-neutral-400">
                                            <FaWrench className="mx-auto text-3xl mb-2 opacity-20" />
                                            <p className="text-sm">Không tìm thấy lịch bảo dưỡng nào</p>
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
