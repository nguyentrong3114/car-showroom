"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaSearch, FaFilter, FaSortAmountDown, FaHeart, FaCar, FaTachometerAlt, FaGasPump, FaCogs } from "react-icons/fa";

const BRANDS = ["Tất cả", "Mercedes-Benz", "BMW", "Audi", "Porsche", "Lexus", "Range Rover"];
const TYPES = ["Tất cả", "Sedan", "SUV", "Hatchback", "Pickup", "Coupe", "Convertible"];
const PRICE_RANGES = ["Tất cả", "Dưới 2 tỷ", "2 - 4 tỷ", "4 - 6 tỷ", "Trên 6 tỷ"];

export default function CarsPage() {
    const [selectedBrand, setSelectedBrand] = useState("Tất cả");
    const [selectedType, setSelectedType] = useState("Tất cả");
    const [search, setSearch] = useState("");
    const [wishlist, setWishlist] = useState<string[]>([]);

    // DB state
    const [cars, setCars] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/public/cars?limit=100")
            .then(res => res.json())
            .then(json => {
                if (json.data) setCars(json.data);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const filtered = cars.filter((c) => {
        const matchBrand = selectedBrand === "Tất cả" || c.brand === selectedBrand;
        const matchType = selectedType === "Tất cả" || c.type === selectedType;
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
        return matchBrand && matchType && matchSearch;
    });

    const toggleWishlist = (id: string) =>
        setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            {/* Hero Banner */}
            <div className="bg-linear-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Bộ Sưu Tập</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Xe Sang Trọng & Hiện Đại</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Khám phá hàng trăm mẫu xe cao cấp từ các thương hiệu hàng đầu thế giới
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-10">
                {/* Filters */}
                <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-5 mb-8">
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        {/* Search */}
                        <div className="relative flex-1 min-w-[200px]">
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Tìm kiếm xe..."
                                className="w-full pl-9 pr-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                            />
                        </div>

                        {/* Brand Filter */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <FaFilter className="text-neutral-400 text-xs shrink-0" />
                            {BRANDS.map((b) => (
                                <button
                                    key={b}
                                    onClick={() => setSelectedBrand(b)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedBrand === b
                                        ? "bg-red-600 text-white shadow-sm"
                                        : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                        }`}
                                >
                                    {b}
                                </button>
                            ))}
                        </div>

                        {/* Type Filter */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <FaSortAmountDown className="text-neutral-400 text-xs shrink-0" />
                            {TYPES.map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setSelectedType(t)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedType === t
                                        ? "bg-neutral-800 text-white shadow-sm"
                                        : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <p className="text-sm text-neutral-500 mb-5">
                    Tìm thấy <span className="font-semibold text-neutral-800">{filtered.length}</span> xe
                </p>

                {/* Car Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="bg-neutral-100 rounded-2xl h-80"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filtered.map((car) => (
                            <div
                                key={car._id}
                                className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                {/* Image */}
                                <div className="relative overflow-hidden h-48">
                                    <img
                                        src={car.images?.[0] || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"}
                                        alt={car.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {car.condition === "New" && (
                                        <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide uppercase">
                                            Mới
                                        </span>
                                    )}
                                    {car.condition === "Used" && (
                                        <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide uppercase">
                                            Đã qua SD
                                        </span>
                                    )}
                                    <button
                                        onClick={() => toggleWishlist(car._id)}
                                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${wishlist.includes(car._id)
                                            ? "bg-red-500 text-white"
                                            : "bg-white/70 text-neutral-500 hover:bg-white"
                                            }`}
                                    >
                                        <FaHeart className="text-xs" />
                                    </button>
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    <p className="text-xs text-red-500 font-semibold uppercase tracking-wide mb-1">{car.brand}</p>
                                    <h3 className="font-bold text-neutral-900 mb-2 text-sm leading-snug truncate">{car.name}</h3>

                                    <div className="grid grid-cols-2 gap-1.5 mb-3">
                                        {[
                                            { icon: <FaTachometerAlt />, label: car.horsepower ? `${car.horsepower} HP` : 'N/A' },
                                            { icon: <FaGasPump />, label: car.fuel },
                                            { icon: <FaCogs />, label: car.transmission },
                                            { icon: <FaCar />, label: car.type },
                                        ].map((spec, i) => (
                                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-neutral-500">
                                                <span className="text-neutral-300">{spec.icon}</span>
                                                <span className="truncate">{spec.label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                                        <div>
                                            <p className="text-[10px] text-neutral-400">Giá từ</p>
                                            <p className="text-sm font-bold text-red-600">{(car.discountPrice || car.price)?.toLocaleString()} ₫</p>
                                        </div>
                                        <Link
                                            href={`/cars/${car.slug}`}
                                            className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            Xem chi tiết
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {filtered.length === 0 && (
                    <div className="text-center py-20 text-neutral-400">
                        <FaCar className="mx-auto text-5xl mb-3 opacity-20" />
                        <p>Không tìm thấy xe phù hợp</p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}
