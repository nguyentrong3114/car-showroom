"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaTag, FaClock, FaArrowRight, FaFire, FaSpinner } from "react-icons/fa";

interface Promotion {
    _id: string;
    title: string;
    slug: string;
    description: string;
    banner?: string;
    discountPercentage?: number;
    discountAmount?: number;
    startDate: string;
    endDate: string;
    isActive: boolean;
}

function formatSavings(p?: Promotion) {
    if (!p) return "—";
    if (p.discountAmount != null && p.discountAmount > 0) {
        return new Intl.NumberFormat("vi-VN").format(p.discountAmount) + " ₫";
    }
    if (p.discountPercentage != null && p.discountPercentage > 0) {
        return `Giảm ${p.discountPercentage}%`;
    }
    return "Ưu đãi đặc biệt";
}

function daysLeft(endDate: string) {
    const end = new Date(endDate);
    const now = new Date();
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return "Hết hạn";
    if (diff === 0) return "Hết hạn hôm nay";
    return `Còn ${diff} ngày`;
}

export default function PromotionsPage() {
    const [promos, setPromos] = useState<Promotion[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/public/promotions")
            .then((res) => res.json())
            .then((json) => {
                if (json.success && json.data) setPromos(json.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const featured = promos[0];
    const rest = promos.slice(1);

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            <div className="bg-linear-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3 flex items-center justify-center gap-2">
                        <FaFire className="text-orange-400" /> Ưu Đãi Đặc Biệt
                    </p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Khuyến Mãi & Ưu Đãi</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Những ưu đãi hấp dẫn nhất dành riêng cho khách hàng Car Showroom
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                {loading ? (
                    <div className="flex items-center justify-center py-20 text-neutral-500">
                        <FaSpinner className="animate-spin text-3xl mr-2" />
                        <span>Đang tải...</span>
                    </div>
                ) : promos.length === 0 ? (
                    <div className="text-center py-20 text-neutral-500">
                        <FaTag className="mx-auto text-4xl mb-3 opacity-30" />
                        <p className="text-sm">Chưa có khuyến mãi nào đang hiệu lực.</p>
                    </div>
                ) : (
                    <>
                        {/* Featured */}
                        {featured && (
                            <div className="mb-10 bg-linear-to-r from-red-600 to-red-800 rounded-2xl overflow-hidden shadow-xl">
                                <div className="flex flex-col md:flex-row">
                                    <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center text-white">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide backdrop-blur-sm">Khuyến mãi</span>
                                            <span className="flex items-center gap-1 text-xs text-red-200"><FaClock />{daysLeft(featured.endDate)}</span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-bold mb-3">{featured.title}</h2>
                                        <p className="text-red-100 mb-5 text-sm leading-relaxed line-clamp-3">{featured.description}</p>
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <p className="text-xs text-red-300">Tiết kiệm</p>
                                                <p className="text-xl font-bold">{formatSavings(featured)}</p>
                                            </div>
                                            <a href="/cars" className="flex items-center gap-2 bg-white text-red-600 font-bold px-5 py-2.5 rounded-xl hover:bg-red-50 transition-colors text-sm">
                                                Xem xe ngay <FaArrowRight className="text-xs" />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="md:w-1/2 h-60 md:h-auto">
                                        <img src={featured.banner || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"} alt={featured.title} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {rest.map((promo) => (
                                <div key={promo._id} className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                                    <div className="h-44 overflow-hidden relative">
                                        <img src={promo.banner || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"} alt={promo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Khuyến mãi</span>
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="flex items-center gap-1 text-xs text-orange-500"><FaClock />{daysLeft(promo.endDate)}</span>
                                        </div>
                                        <h3 className="font-bold text-neutral-900 text-sm mb-2 leading-snug">{promo.title}</h3>
                                        <p className="text-xs text-neutral-500 mb-3 line-clamp-2">{promo.description}</p>
                                        <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                                            <div>
                                                <p className="text-[10px] text-neutral-400">Tiết kiệm</p>
                                                <p className="text-sm font-bold text-green-600">{formatSavings(promo)}</p>
                                            </div>
                                            <a href="/cars" className="flex items-center gap-1.5 text-xs text-red-600 font-semibold hover:gap-2.5 transition-all">
                                                Chi tiết <FaArrowRight className="text-[10px]" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <Footer />
        </div>
    );
}
