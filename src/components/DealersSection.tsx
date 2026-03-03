"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhone, FaArrowRight } from "react-icons/fa";

export default function DealersSection() {
    const { t } = useTranslation();
    const [dealers, setDealers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/public/dealers")
            .then(res => res.json())
            .then(json => {
                if (json.data) {
                    setDealers(json.data.filter((d: any) => d.isActive).slice(0, 4));
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <section className="bg-neutral-50 py-20 border-t border-neutral-200">
            <div className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-2">
                            {t("dealers.subtitle", "Hệ Thống Phân Phối")}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                            {t("dealers.title", "Đại Lý Chính Hãng")}
                        </h2>
                    </div>
                    <Link href="/dealers" className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition-colors group">
                        {t("dealers.viewAll", "Xem tất cả đại lý")} <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {loading ? (
                        [1, 2, 3, 4].map(i => <div key={i} className="bg-white rounded-2xl h-64 border border-neutral-200 animate-pulse"></div>)
                    ) : dealers.map((dealer) => (
                        <div key={dealer._id} className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                            <div className="h-40 overflow-hidden relative">
                                <img src={"https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80"} alt={dealer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm">
                                    <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">{dealer.city}</span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-neutral-900 text-base mb-3 leading-tight group-hover:text-red-600 transition-colors">{dealer.name}</h3>

                                <div className="space-y-2 mb-4">
                                    <p className="flex items-start gap-2 text-xs text-neutral-500 font-medium">
                                        <FaMapMarkerAlt className="text-red-400 shrink-0 mt-0.5" />
                                        <span className="line-clamp-2">{dealer.address}</span>
                                    </p>
                                    <p className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                                        <FaPhone className="text-red-400" />{dealer.phone}
                                    </p>
                                </div>
                                <Link href="/dealers" className="block w-full text-center bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold py-2.5 rounded-xl transition-colors">
                                    Chỉ đường
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
