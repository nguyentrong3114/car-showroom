 "use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaMapMarkerAlt, FaPhone, FaClock, FaStar, FaDirections, FaBuilding } from "react-icons/fa";

interface IDealer {
    _id: string;
    name: string;
    city: string;
    address: string;
    phone: string;
    workingHours: string;
    mapsUrl?: string;
    email?: string;
    isActive: boolean;
}

export default function DealersPage() {
    const [dealers, setDealers] = useState<IDealer[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeMapId, setActiveMapId] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/public/dealers")
            .then(res => res.json())
            .then(json => {
                if (json.data) {
                    setDealers(json.data.filter((d: IDealer) => d.isActive));
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const renderMap = (dealer: IDealer) => {
        if (!dealer.mapsUrl) return null;
        if (activeMapId !== dealer._id) return null;

        const raw = dealer.mapsUrl.trim();
        const isIframe = raw.toLowerCase().startsWith("<iframe");

        return (
            <div className="mt-4 rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-100">
                <div className="aspect-video w-full">
                    {isIframe ? (
                        <div
                            className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                            dangerouslySetInnerHTML={{ __html: raw }}
                        />
                    ) : (
                        <iframe
                            src={raw}
                            title={`Bản đồ ${dealer.name}`}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full border-0"
                        />
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Header />

            <div className="bg-linear-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Hệ Thống Toàn Quốc</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Hệ Thống Đại Lý</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Tìm showroom gần nhất để trải nghiệm dịch vụ đẳng cấp 5 sao của chúng tôi
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="bg-white border-b border-neutral-200">
                <div className="container mx-auto px-6 max-w-7xl py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: dealers.length > 0 ? `${dealers.length}+` : "...", label: "Showroom toàn quốc" },
                            { value: "Full", label: "Dòng xe phân phối" },
                            { value: "4.9/5", label: "Đánh giá dịch vụ" },
                            { value: "24/7", label: "Hỗ trợ khách hàng" },
                        ].map((s) => (
                            <div key={s.label}>
                                <p className="text-2xl font-black text-red-600">{s.value}</p>
                                <p className="text-xs font-medium text-neutral-500 mt-1 uppercase tracking-wide">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <main className="flex-1 container mx-auto px-6 max-w-7xl py-16">
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-neutral-200 rounded-3xl h-64 border border-neutral-100"></div>
                        ))}
                    </div>
                ) : dealers.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-neutral-200 shadow-sm">
                        <FaBuilding className="mx-auto text-6xl text-neutral-300 mb-4" />
                        <h2 className="text-xl font-bold text-neutral-800 mb-2">Chưa có đại lý nào!</h2>
                        <p className="text-neutral-500">Hệ thống đại lý đang được cập nhật. Vui lòng quay lại sau.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {dealers.map((dealer) => (
                            <div key={dealer._id} className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col sm:flex-row">
                                <div className="h-48 sm:h-auto sm:w-2/5 overflow-hidden relative bg-neutral-100">
                                    <img
                                        src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80"
                                        alt={dealer.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm">
                                        <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">{dealer.city || "Việt Nam"}</span>
                                    </div>
                                </div>

                                <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="font-extrabold text-neutral-900 text-lg leading-tight group-hover:text-red-600 transition-colors pr-2">{dealer.name}</h3>
                                        <div className="flex items-center gap-1 bg-amber-50 px-2 py-1.5 rounded-lg shrink-0">
                                            <FaStar className="text-amber-400 text-[10px]" />
                                            <span className="text-[10px] font-black text-amber-700">4.9</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mt-4 mb-4 flex-1">
                                        <p className="flex items-start gap-2.5 text-sm text-neutral-600">
                                            <FaMapMarkerAlt className="text-red-400 shrink-0 mt-0.5" />
                                            <span className="leading-snug">{dealer.address}</span>
                                        </p>
                                        <p className="flex items-center gap-2.5 text-sm text-neutral-600 font-medium">
                                            <FaPhone className="text-red-400 shrink-0" />{dealer.phone}
                                        </p>
                                        <p className="flex items-center gap-2.5 text-sm text-neutral-600">
                                            <FaClock className="text-red-400 shrink-0" />{dealer.workingHours || "8:00 - 18:00"}
                                        </p>
                                    </div>

                                    <div className="flex gap-3">
                                        <a
                                            href={`tel:${dealer.phone}`}
                                            className="flex-1 bg-neutral-900 hover:bg-red-600 text-white text-xs font-bold py-3 rounded-xl transition-colors text-center shadow-lg shadow-neutral-900/20 hover:shadow-red-600/30"
                                        >
                                            Gọi Hotline
                                        </a>
                                        {dealer.mapsUrl && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActiveMapId((prev) => (prev === dealer._id ? null : dealer._id))
                                                }
                                                className="flex items-center justify-center gap-1.5 px-4 py-3 border border-neutral-200 rounded-xl text-xs text-neutral-700 font-bold hover:border-red-300 hover:text-red-600 transition-colors bg-white hover:bg-red-50"
                                            >
                                                <FaDirections /> {activeMapId === dealer._id ? "Ẩn bản đồ" : "Chỉ đường"}
                                            </button>
                                        )}
                                    </div>

                                    {renderMap(dealer)}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
