"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaPlus, FaEdit, FaTrash, FaGift, FaClock, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

interface IPromotion {
    _id: string;
    title: string;
    description: string;
    banner?: string;
    discountPercentage?: number;
    discountAmount?: number;
    startDate: string;
    endDate: string;
    isActive: boolean;
}

export default function AdminPromotionsPage() {
    const [promotions, setPromotions] = useState<IPromotion[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPromotions();
    }, []);

    const fetchPromotions = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/promotions");
            if (res.ok) {
                const json = await res.json();
                setPromotions(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa khuyến mãi "${title}"?`)) return;

        try {
            const res = await fetch(`/api/admin/promotions/${id}`, { method: "DELETE" });
            if (res.ok) {
                setPromotions(promotions.filter(p => p._id !== id));
            } else {
                alert("Lỗi xóa khuyến mãi.");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        }
    };

    const getStatusInfo = (promo: IPromotion) => {
        const now = new Date();
        const start = new Date(promo.startDate);
        const end = new Date(promo.endDate);

        if (!promo.isActive) return { text: "Tạm dừng", class: "bg-neutral-100 text-neutral-500" };
        if (now < start) return { text: "Sắp ra", class: "bg-blue-100 text-blue-700" };
        if (now > end) return { text: "Đã kết thúc", class: "bg-red-100 text-red-600" };
        return { text: "Đang chạy", class: "bg-green-100 text-green-700" };
    };

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Khuyến mãi" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200 text-xs font-semibold text-neutral-600">
                            Tất cả <span className="bg-neutral-100 px-1.5 py-0.5 rounded-full">{promotions.length}</span>
                        </button>
                    </div>
                    <Link href="/admin/promotions/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Thêm khuyến mãi
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <FaSpinner className="animate-spin text-red-500 text-3xl" />
                    </div>
                ) : promotions.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center text-center">
                        <FaGift className="mx-auto text-5xl mb-4 text-neutral-300" />
                        <h3 className="text-lg font-bold text-neutral-800 mb-2">Chưa có khuyến mãi nào</h3>
                        <p className="text-sm text-neutral-500 max-w-sm">Hãy tạo chương trình khuyến mãi đầu tiên để thu hút thêm khách hàng.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {promotions.map(promo => {
                            const status = getStatusInfo(promo);
                            return (
                                <div key={promo._id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 hover:shadow-lg hover:border-red-200 transition-all group flex flex-col">
                                    <div className="flex items-start justify-between mb-4">
                                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${status.class}`}>
                                            {status.text}
                                        </span>
                                        <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Link href={`/admin/promotions/${promo._id}`} className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-600 transition-colors">
                                                <FaEdit className="text-xs" />
                                            </Link>
                                            <button onClick={() => handleDelete(promo._id, promo.title)} className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600 transition-colors">
                                                <FaTrash className="text-xs" />
                                            </button>
                                        </div>
                                    </div>

                                    {promo.banner ? (
                                        <div className="w-full h-32 bg-neutral-100 rounded-xl overflow-hidden mb-4 relative">
                                            <img src={promo.banner} alt={promo.title} className="w-full h-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4">
                                            <FaGift className="text-xl" />
                                        </div>
                                    )}

                                    <h3 className="font-bold text-neutral-900 text-sm mb-2 leading-snug line-clamp-2">{promo.title}</h3>

                                    <div className="mt-auto pt-4 space-y-2">
                                        <p className="text-xs font-semibold text-green-600">
                                            Ưu đãi: {promo.discountPercentage ? `${promo.discountPercentage}%` : ''}
                                            {promo.discountAmount ? ` ${promo.discountAmount.toLocaleString()} VNĐ` : ''}
                                            {(!promo.discountPercentage && !promo.discountAmount) && "Quà tặng đặc biệt"}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-100">
                                            <FaClock className="text-neutral-400" />
                                            {new Date(promo.startDate).toLocaleDateString("vi-VN")} - {new Date(promo.endDate).toLocaleDateString("vi-VN")}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
