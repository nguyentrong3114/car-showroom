"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaMapMarkerAlt, FaSpinner, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Link from "next/link";

interface IDealer {
    _id: string;
    name: string;
    slug: string;
    address: string;
    city: string;
    phone: string;
    email?: string;
    workingHours: string;
    isActive: boolean;
}

export default function AdminDealersPage() {
    const [search, setSearch] = useState("");
    const [dealers, setDealers] = useState<IDealer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDealers();
    }, []);

    const fetchDealers = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/dealers");
            if (res.ok) {
                const json = await res.json();
                setDealers(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa đại lý "${name}"?`)) return;

        try {
            const res = await fetch(`/api/admin/dealers/${id}`, { method: "DELETE" });
            if (res.ok) {
                setDealers(dealers.filter(d => d._id !== id));
            } else {
                alert("Lỗi xóa đại lý.");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        }
    };

    const filtered = dealers.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.city.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Hệ thống Đại lý" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                    <div className="relative w-80">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm tên nhà phân phối, thành phố..." className="pl-9 pr-4 py-2 w-full border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                    </div>
                    <Link href="/admin/dealers/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Thêm Đại lý Mới
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <FaSpinner className="animate-spin text-red-500 text-3xl" />
                    </div>
                ) : dealers.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center text-center">
                        <FaMapMarkerAlt className="mx-auto text-5xl mb-4 text-neutral-300" />
                        <h3 className="text-lg font-bold text-neutral-800 mb-2">Chưa có đại lý nào</h3>
                        <p className="text-sm text-neutral-500">Hãy thêm các showrooms và đại lý phân phối vào hệ thống.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {filtered.map(dealer => (
                            <div key={dealer._id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 flex flex-col sm:flex-row gap-5 hover:border-red-200 transition-colors group">
                                <div className="hidden sm:flex w-14 h-14 rounded-full bg-neutral-100 items-center justify-center shrink-0 border border-neutral-200 text-neutral-400">
                                    <FaMapMarkerAlt className="text-2xl" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-1">
                                        <h3 className="font-bold text-neutral-900 text-base leading-snug">{dealer.name}</h3>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${dealer.isActive ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"}`}>
                                            {dealer.isActive ? "Đang hoạt động" : "Tạm ngưng"}
                                        </span>
                                    </div>
                                    <span className="inline-block px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[10px] font-semibold mb-3">{dealer.city}</span>

                                    <div className="space-y-2 text-xs">
                                        <p className="flex items-start gap-2 text-neutral-600">
                                            <FaMapMarkerAlt className="mt-0.5 shrink-0 text-red-500/70" />
                                            <span className="line-clamp-2">{dealer.address}</span>
                                        </p>
                                        <p className="flex items-center gap-2 text-neutral-600">
                                            <FaPhoneAlt className="shrink-0 text-neutral-400" /> {dealer.phone}
                                        </p>
                                        <p className="flex items-center gap-2 text-neutral-600">
                                            <FaEnvelope className="shrink-0 text-neutral-400" /> {dealer.email || "Chưa cập nhật"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex sm:flex-col items-center justify-end gap-2 border-t sm:border-t-0 sm:border-l border-neutral-100 pt-4 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                                    <Link href={`/admin/dealers/${dealer._id}`} className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors shadow-sm">
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(dealer._id, dealer.name)} className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors shadow-sm">
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
