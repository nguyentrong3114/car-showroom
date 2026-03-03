"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import Link from "next/link";
import {
    FaPlus, FaSearch, FaEdit, FaTrash, FaEye, FaFilter, FaSpinner
} from "react-icons/fa";

interface ICar {
    _id: string;
    name: string;
    brand: string;
    type: string;
    price: number;
    year: number;
    status: string;
    stock: number;
}

const STATUS_STYLE: Record<string, string> = {
    "available": "bg-green-100 text-green-700",
    "reserved": "bg-yellow-100 text-yellow-700",
    "sold": "bg-red-100 text-red-600",
};

export default function AdminCarsPage() {
    const [search, setSearch] = useState("");
    const [cars, setCars] = useState<ICar[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/cars");
            if (res.ok) {
                const json = await res.json();
                setCars(json.data || []);
            }
        } catch (error) {
            console.error("Failed to fetch cars", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa xe ${name}?`)) return;

        setIsDeleting(id);
        try {
            const res = await fetch(`/api/admin/cars/${id}`, { method: "DELETE" });
            if (res.ok) {
                setCars(cars.filter(c => c._id !== id));
            } else {
                alert("Không thể xóa xe lúc này!");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        } finally {
            setIsDeleting(null);
        }
    };

    const filtered = cars.filter(
        (c) => c.name?.toLowerCase().includes(search.toLowerCase()) ||
            c.brand?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <AdminHeader title="Quản lý xe" />

            <div className="flex-1 overflow-y-auto p-6">
                {/* Toolbar */}
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="relative">
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Tìm tên xe, thương hiệu..."
                                className="pl-9 pr-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 w-64"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 border border-neutral-200 rounded-xl text-sm text-neutral-600 hover:border-neutral-300 transition-colors">
                            <FaFilter className="text-xs" /> Lọc
                        </button>
                    </div>
                    <Link href="/admin/cars/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Thêm xe mới
                    </Link>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-neutral-900">{cars.length}</p>
                        <p className="text-xs text-neutral-400 uppercase font-semibold mt-1">Tổng xe</p>
                    </div>
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-green-600">{cars.filter(c => c.status === "available").length}</p>
                        <p className="text-xs text-neutral-400 uppercase font-semibold mt-1">Sẵn sàng (Available)</p>
                    </div>
                    <div className="bg-white rounded-xl border border-neutral-200 px-4 py-3 text-center shadow-sm">
                        <p className="text-xl font-bold text-red-600">{cars.filter(c => c.stock === 0 || c.status === "sold").length}</p>
                        <p className="text-xs text-neutral-400 uppercase font-semibold mt-1">Hết hàng / Đã bán</p>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto min-h-[300px] relative">
                        {loading && (
                            <div className="absolute inset-0 bg-white/80 z-10 flex items-center justify-center">
                                <FaSpinner className="animate-spin text-red-500 text-3xl" />
                            </div>
                        )}
                        <table className="w-full text-sm">
                            <thead className="bg-neutral-50 border-b border-neutral-200">
                                <tr>
                                    {["Tên xe", "Thương hiệu", "Dòng xe", "Năm", "Giá", "Kho", "Trạng thái", "Thao tác"].map((h) => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((car) => (
                                    <tr key={car._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-neutral-900 text-sm whitespace-nowrap">{car.name}</p>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-medium text-neutral-600">{car.brand}</td>
                                        <td className="px-5 py-4 text-xs text-neutral-500">{car.type}</td>
                                        <td className="px-5 py-4 text-xs text-neutral-500">{car.year}</td>
                                        <td className="px-5 py-4 text-xs font-semibold text-neutral-700 whitespace-nowrap">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(car.price)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-xs font-bold ${car.stock === 0 ? "text-red-500" : "text-green-600"}`}>
                                                {car.stock === 0 ? "Hết" : `${car.stock} xe`}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${STATUS_STYLE[car.status] || "bg-neutral-100"}`}>
                                                {car.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                <button className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors" title="Xem">
                                                    <FaEye className="text-xs" />
                                                </button>
                                                <Link href={`/admin/cars/${car._id}`} className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-500 transition-colors" title="Sửa">
                                                    <FaEdit className="text-xs" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(car._id, car.name)}
                                                    disabled={isDeleting === car._id}
                                                    className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors disabled:opacity-50" title="Xóa">
                                                    {isDeleting === car._id ? <FaSpinner className="animate-spin text-xs" /> : <FaTrash className="text-xs" />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={8} className="text-center py-16 text-neutral-400">
                                            <div className="flex flex-col items-center">
                                                <FaSearch className="text-3xl mb-3 opacity-20" />
                                                <p className="text-sm">Chưa có dữ liệu xe nào</p>
                                            </div>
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
