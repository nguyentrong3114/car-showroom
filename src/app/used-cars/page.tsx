"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import {
    FaTachometerAlt,
    FaCalendarAlt,
    FaCheckCircle,
    FaSearch,
    FaShieldAlt,
    FaHistory,
} from "react-icons/fa";

type UsedCar = {
    _id: string;
    name: string;
    brand: string;
    model: string;
    year: number;
    price: number;
    discountPrice?: number;
    fuel: string;
    transmission: string;
    condition: "New" | "Used";
    mileage?: number;
    colors?: string[];
    images?: string[];
};

const CONDITION_COLORS: Record<string, string> = {
    "Như mới": "bg-green-100 text-green-700",
    "Xuất sắc": "bg-blue-100 text-blue-700",
    "Tốt": "bg-amber-100 text-amber-700",
    "Qua sử dụng": "bg-neutral-100 text-neutral-700",
};

export default function UsedCarsPage() {
    const [cars, setCars] = useState<UsedCar[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState("");

    useEffect(() => {
        fetch("/api/cars?condition=Used&inStock=true&limit=100")
            .then((res) => res.json())
            .then((json) => {
                if (Array.isArray(json.data)) setCars(json.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = cars.filter((c) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
            c.name.toLowerCase().includes(q) ||
            c.brand.toLowerCase().includes(q) ||
            c.model.toLowerCase().includes(q)
        );
    });

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            <div className="bg-linear-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Đã Qua Sử Dụng</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Xe Qua Sử Dụng</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Xe được kiểm định kỹ càng — Tiết kiệm ngân sách, không đánh đổi chất lượng
                    </p>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-white border-b border-neutral-200 py-5">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
                        <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
                            <FaSearch className="text-red-500" />
                            <span>Kiểm định 150+ hạng mục</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
                            <FaHistory className="text-red-500" />
                            <span>Lịch sử xe minh bạch</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
                            <FaShieldAlt className="text-red-500" />
                            <span>Bảo hành 12 tháng</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
                            <FaHistory className="text-red-500" />
                            <span>Đổi trả trong 7 ngày</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-10">
                {/* Search bar */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 mb-8 flex gap-3">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Tìm kiếm xe qua sử dụng..."
                            className="w-full pl-9 pr-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                        />
                    </div>
                    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
                        Tìm kiếm
                    </button>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="bg-white rounded-2xl h-64 border border-neutral-200 animate-pulse" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="py-16 text-center text-neutral-400">Chưa có xe qua sử dụng nào.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((car) => (
                            <div
                                key={car._id}
                                className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={car.images?.[0] || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"}
                                        alt={car.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3 flex gap-1.5">
                                        {car.condition === "Used" && (
                                            <span className="flex items-center gap-1 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                <FaCheckCircle className="text-[8px]" /> Certified
                                            </span>
                                        )}
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CONDITION_COLORS[car.condition] || CONDITION_COLORS["Qua sử dụng"]}`}>
                                            {car.condition === "Used" ? "Đã qua sử dụng" : car.condition}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-neutral-900 mb-2">{car.name}</h3>
                                    <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <FaCalendarAlt />
                                            {car.year}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaTachometerAlt />
                                            {car.mileage?.toLocaleString?.() || 0} km
                                        </span>
                                        <span>{car.colors?.[0]}</span>
                                        <span>{car.fuel}</span>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                                        <div>
                                            <p className="text-[10px] text-neutral-400">Giá bán</p>
                                            <p className="font-bold text-red-600 text-sm">
                                                {(car.discountPrice || car.price)?.toLocaleString()} ₫
                                            </p>
                                        </div>
                                        <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                                            Xem chi tiết
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}
