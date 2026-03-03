"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaWrench, FaSpinner, FaBoxes } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

interface IAccessory {
    _id: string;
    name: string;
    slug: string;
    categoryId?: { _id: string, name: string };
    price: number;
    discountPrice?: number;
    description: string;
    images: string[];
    stock: number;
    status: "available" | "out_of_stock";
}

export default function AdminAccessoriesPage() {
    const [search, setSearch] = useState("");
    const [accessories, setAccessories] = useState<IAccessory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAccessories();
    }, []);

    const fetchAccessories = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/accessories");
            if (res.ok) {
                const json = await res.json();
                setAccessories(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa phụ kiện "${name}"?`)) return;

        try {
            const res = await fetch(`/api/admin/accessories/${id}`, { method: "DELETE" });
            if (res.ok) {
                setAccessories(accessories.filter(a => a._id !== id));
            } else {
                alert("Lỗi xóa phụ kiện.");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        }
    };

    const filtered = accessories.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Phụ kiện xe" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                    <div className="relative w-80">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm tên phụ kiện..." className="pl-9 pr-4 py-2 w-full border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                    </div>
                    <Link href="/admin/accessories/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Thêm Phụ kiện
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
                                    {["Sản phẩm", "Giá bán", "Tình trạng", "Danh mục", "Hành động"].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(acc => (
                                    <tr key={acc._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4 min-w-[300px]">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-xl bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200 relative flex items-center justify-center">
                                                    {acc.images && acc.images.length > 0 ? (
                                                        <img src={acc.images[0]} alt={acc.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <FaWrench className="text-neutral-300 text-2xl" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-neutral-900 text-sm leading-snug mb-1">{acc.name}</p>
                                                    <p className="text-[10px] text-neutral-500 flex items-center gap-1.5"><FaBoxes className="text-neutral-400" /> Tồn kho: {acc.stock}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            {acc.discountPrice ? (
                                                <>
                                                    <p className="font-bold text-red-600 text-sm">{acc.discountPrice.toLocaleString()} VNĐ</p>
                                                    <p className="text-xs text-neutral-400 line-through">{acc.price.toLocaleString()} VNĐ</p>
                                                </>
                                            ) : (
                                                <p className="font-bold text-neutral-900 text-sm">{acc.price.toLocaleString()} VNĐ</p>
                                            )}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${acc.status === "available" && acc.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                                                {acc.status === "available" && acc.stock > 0 ? "Còn hàng" : "Hết hàng"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-xs font-semibold text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-lg">
                                                {acc.categoryId?.name || "Chưa phân loại"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-1.5 flex-wrap">
                                                <Link href={`/admin/accessories/${acc._id}`} className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-500 transition-colors" title="Chỉnh sửa">
                                                    <FaEdit className="text-xs" />
                                                </Link>
                                                <button onClick={() => handleDelete(acc._id, acc.name)} className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors" title="Xóa">
                                                    <FaTrash className="text-xs" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-16 text-neutral-400">
                                            <FaWrench className="mx-auto text-4xl mb-3 opacity-20" />
                                            <p className="text-sm">Không có phụ kiện nào.</p>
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
