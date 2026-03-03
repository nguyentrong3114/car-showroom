"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaShieldAlt, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

interface IBrand {
    _id: string;
    name: string;
    slug: string;
    image?: string;
    description?: string;
    isActive: boolean;
    createdAt: string;
}

export default function AdminBrandsPage() {
    const [search, setSearch] = useState("");
    const [brands, setBrands] = useState<IBrand[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBrands();
    }, []);

    const fetchBrands = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/brands");
            const json = await res.json();
            if (json.success && json.data) {
                setBrands(json.data.map((b: { id: string; name?: string; slug?: string; [k: string]: unknown }) => ({ ...b, _id: b.id })));
            }
        } catch (error) {
            console.error("Fetch Brands Error", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa thương hiệu "${name}"?`)) return;

        try {
            const res = await fetch(`/api/admin/brands/${id}`, { method: "DELETE" });
            if (res.ok) {
                setBrands(brands.filter((b) => b._id !== id && b.id !== id));
            } else {
                const json = await res.json().catch(() => ({}));
                alert(json.error || "Lỗi xóa thương hiệu.");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        }
    };

    const filtered = brands.filter((b) => b.name?.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Quản lý Thương Hiệu (Hãng Xe)" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                    <div className="relative w-72">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm kiếm thương hiệu..." className="pl-9 pr-4 py-2 w-full border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                    </div>
                    <Link href="/admin/brands/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Thêm Thương Hiệu
                    </Link>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden relative">
                    {loading && (
                        <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl" />
                        </div>
                    )}
                    <div className="overflow-x-auto min-h-[300px]">
                        <table className="w-full text-sm">
                            <thead className="bg-neutral-50 border-b border-neutral-200">
                                <tr>
                                    {["Tên Thương Hiệu", "Mô tả", "Trạng thái", "Ngày tạo", "Hành động"].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(brand => (
                                    <tr key={brand._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-full bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200 relative flex items-center justify-center p-2">
                                                    {brand.image ? (
                                                        <img src={brand.image} alt={brand.name} className="w-full h-full object-contain" />
                                                    ) : (
                                                        <FaShieldAlt className="text-neutral-400 text-lg" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-neutral-900 text-sm leading-snug">{brand.name}</p>
                                                    <p className="text-[10px] text-neutral-400">{brand.slug}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs text-neutral-600 line-clamp-2 max-w-xs">{brand.description || "Không có mô tả"}</p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${brand.isActive ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
                                                {brand.isActive ? "Đang hiện" : "Đã Ẩn"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-semibold text-neutral-600">
                                            {new Date(brand.createdAt).toLocaleDateString("vi-VN")}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-1.5 flex-wrap">
                                                <Link href={`/admin/brands/${brand._id || brand.id}`} className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-500 transition-colors" title="Chỉnh sửa">
                                                    <FaEdit className="text-xs" />
                                                </Link>
                                                <button onClick={() => handleDelete(brand._id || brand.id, brand.name)} className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors" title="Xóa">
                                                    <FaTrash className="text-xs" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-16 text-neutral-400">
                                            <FaShieldAlt className="mx-auto text-4xl mb-3 opacity-20" />
                                            <p className="text-sm">Không tìm thấy thương hiệu nào.</p>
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
