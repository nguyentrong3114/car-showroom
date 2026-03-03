"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import BookingModal from "@/components/BookingModal";
import {
    FaArrowLeft, FaHeart, FaShareAlt, FaCheckCircle,
    FaTachometerAlt, FaGasPump, FaCogs, FaBolt,
    FaUsers, FaShieldAlt, FaPhoneAlt, FaCalendarAlt,
    FaChevronLeft, FaChevronRight,
} from "react-icons/fa";

// ─── Client Component ──────────────────────────────────────────────────────────

export function CarDetailClient({ slug }: { slug: string }) {
    const [fetchedCar, setFetchedCar] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [notFoundCar, setNotFoundCar] = useState(false);
    const [ordering, setOrdering] = useState(false);
    const [orderError, setOrderError] = useState<string | null>(null);
    const [relatedCars, setRelatedCars] = useState<any[]>([]);

    useEffect(() => {
        fetch(`/api/public/cars/${slug}`)
            .then(res => res.json())
            .then(json => {
                if (json.data) {
                    setFetchedCar(json.data);
                    // fetch related cars by brand, excluding current slug
                    fetch(`/api/public/cars?brand=${encodeURIComponent(json.data.brand)}&limit=4`)
                        .then(r => r.json())
                        .then(rJson => {
                            if (Array.isArray(rJson.data)) {
                                setRelatedCars(rJson.data.filter((c: any) => c.slug !== slug).slice(0, 3));
                            }
                        })
                        .catch(console.error);
                } else {
                    setNotFoundCar(true);
                }
            })
            .catch(err => {
                console.error(err);
                setNotFoundCar(true);
            })
            .finally(() => setLoading(false));
    }, [slug]);

    const displayCar = fetchedCar ? {
        name: fetchedCar.name,
        brand: fetchedCar.brand,
        model: fetchedCar.model || "",
        year: fetchedCar.year || 2024,
        price: (fetchedCar.discountPrice || fetchedCar.price)?.toLocaleString() || "0",
        badge: fetchedCar.discountPrice ? "Khuyến mãi" : (fetchedCar.condition === "Used" ? "Đã qua SD" : "Mới"),
        type: fetchedCar.type,
        color: fetchedCar.colors?.length > 0 ? fetchedCar.colors : ["#1a1a1a", "#f5f5f5"],
        images: fetchedCar.images?.length > 0 ? fetchedCar.images : ["https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90"],
        description: fetchedCar.description || "Chưa có mô tả.",
        specs: [
            { label: "Động cơ", value: fetchedCar.engine || "N/A", icon: <FaBolt /> },
            { label: "Công suất", value: fetchedCar.horsepower ? `${fetchedCar.horsepower} HP` : "N/A", icon: <FaTachometerAlt /> },
            { label: "Hộp số", value: fetchedCar.transmission || "N/A", icon: <FaCogs /> },
            { label: "Nhiên liệu", value: fetchedCar.fuel || "N/A", icon: <FaGasPump /> },
            { label: "Số chỗ ngồi", value: `${fetchedCar.seats || 5} chỗ`, icon: <FaUsers /> },
            { label: "Tình trạng", value: fetchedCar.condition === "New" ? "Mới 100%" : "Qua sử dụng", icon: <FaShieldAlt /> },
        ],
        features: fetchedCar.features || [
            "Cam lùi chống chói", "Hệ thống phanh ABS/EBD", "Nội thất da cao cấp"
        ],
    } : null;

    const car = displayCar;
    const hasIntroVideo = !!(fetchedCar && fetchedCar.introVideoUrl);

    const { t } = useTranslation();
    const [activeImg, setActiveImg] = useState(0);
    const [activeColor, setActiveColor] = useState(0);
    const [wishlist, setWishlist] = useState(false);
    const [activeTab, setActiveTab] = useState<"specs" | "features">("specs");
    const [showBooking, setShowBooking] = useState(false);

    const handlePlaceOrder = async () => {
        const carId = fetchedCar?._id || fetchedCar?.id;
        if (!carId) {
            alert("Xe này đang ở chế độ demo, chưa thể đặt xe.");
            return;
        }

        setOrdering(true);
        setOrderError(null);
        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ carId, quantity: 1 }),
            });
            const json = await res.json().catch(() => ({}));

            if (res.status === 401) {
                setOrderError("Bạn cần đăng nhập để đặt xe.");
                return;
            }
            if (!res.ok || json?.success === false) {
                setOrderError(json?.error || json?.message || "Không thể đặt xe.");
                return;
            }

            alert(`Đặt xe thành công! Mã đơn: ${json?.data?.orderNumber || json?.data?.id || ""}`);
        } catch (e) {
            console.error(e);
            setOrderError("Lỗi kết nối máy chủ.");
        } finally {
            setOrdering(false);
        }
    };

    const prevImg = () => setActiveImg((i) => (i - 1 + car?.images.length) % car?.images.length);
    const nextImg = () => setActiveImg((i) => (i + 1) % car?.images.length);

    if (loading) return <div className="min-h-screen bg-neutral-50 flex items-center justify-center">Đang tải thông tin xe...</div>;
    if (notFoundCar || !car) return notFound();

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            {/* Breadcrumb */}
            <div className="bg-white border-b border-neutral-200">
                <div className="container mx-auto px-6 py-3 flex items-center gap-2 text-xs text-neutral-400">
                    <Link href="/" className="hover:text-neutral-700 transition-colors">Trang chủ</Link>
                    <span>/</span>
                    <Link href="/cars" className="hover:text-neutral-700 transition-colors">Xe</Link>
                    <span>/</span>
                    <span className="text-neutral-700 font-medium">{car.name}</span>
                </div>
            </div>

            <div className="container mx-auto px-6 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* ─── LEFT: Gallery / Intro Video ── */}
                    <div className="space-y-4">
                        <div className="relative bg-neutral-900 rounded-2xl overflow-hidden aspect-16/10 group">
                            {hasIntroVideo ? (
                                <video
                                    src={fetchedCar.introVideoUrl}
                                    controls
                                    className="w-full h-full object-cover"
                                    poster={car.images?.[0]}
                                />
                            ) : (
                                <>
                                    <img
                                        src={car.images[activeImg]}
                                        alt={car.name}
                                        className="w-full h-full object-cover transition-all duration-500"
                                    />
                                    <button
                                        onClick={prevImg}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                                    >
                                        <FaChevronLeft className="text-sm" />
                                    </button>
                                    <button
                                        onClick={nextImg}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                                    >
                                        <FaChevronRight className="text-sm" />
                                    </button>
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                                        {car.images.map((_: any, i: number) => (
                                            <button
                                                key={i}
                                                onClick={() => setActiveImg(i)}
                                                className={`h-1.5 rounded-full transition-all ${i === activeImg ? "bg-white w-4" : "bg-white/40 w-1.5"}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                            {car.badge && (
                                <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide z-10">
                                    {car.badge}
                                </span>
                            )}
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {car.images.map((img: string, i: number) => (
                                <button key={i} onClick={() => setActiveImg(i)} className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all ${i === activeImg ? "border-red-500 shadow-lg scale-105" : "border-transparent hover:border-neutral-300"}`}>
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ─── RIGHT: Info ── */}
                    <div className="space-y-6">
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-bold text-red-500 uppercase tracking-wider">{car.brand} · {car.year}</span>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setWishlist(!wishlist)} className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${wishlist ? "bg-red-500 border-red-500 text-white" : "border-neutral-200 text-neutral-400 hover:border-red-300 hover:text-red-400"}`}>
                                        <FaHeart className="text-sm" />
                                    </button>
                                    <button className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:border-neutral-400 hover:text-neutral-600 transition-all">
                                        <FaShareAlt className="text-sm" />
                                    </button>
                                </div>
                            </div>
                            <h1 className="text-3xl font-bold text-neutral-900">{car.name}</h1>
                            <p className="text-neutral-500 text-sm mt-1">{car.model} · {car.type}</p>
                        </div>

                        <div className="bg-linear-to-r from-red-50 to-rose-50 border border-red-100 rounded-2xl p-5">
                            <p className="text-xs text-neutral-500 mb-1">{t("car.priceFrom")}</p>
                            <p className="text-3xl font-bold text-red-600">{car.price} ₫</p>
                            <p className="text-xs text-neutral-400 mt-1">{t("car.priceNote")}</p>
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-neutral-700 mb-2">{t("car.colors")} ({car.color.length})</p>
                            <div className="flex items-center gap-2.5">
                                {car.color.map((c: string, i: number) => (
                                    <button key={i} onClick={() => setActiveColor(i)} title={c} className={`w-8 h-8 rounded-full border-2 transition-all ${i === activeColor ? "border-red-500 scale-110" : "border-neutral-200 hover:border-neutral-400"}`} style={{ backgroundColor: c }} />
                                ))}
                            </div>
                        </div>

                        <p className="text-sm text-neutral-600 leading-relaxed">{car.description}</p>

                        <div className="grid grid-cols-2 gap-3">
                            {car.specs.slice(0, 4).map((spec: any) => (
                                <div key={spec.label} className="bg-white rounded-xl border border-neutral-200 p-3 flex items-center gap-3">
                                    <span className="text-red-400 text-sm">{spec.icon}</span>
                                    <div>
                                        <p className="text-[10px] text-neutral-400">{spec.label}</p>
                                        <p className="text-sm font-semibold text-neutral-800">{spec.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setShowBooking(true)}
                                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-red-600/20 text-sm"
                            >
                                <FaCalendarAlt /> {t("car.bookViewing")}
                            </button>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={ordering}
                                className="flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-neutral-900/20 text-sm disabled:opacity-70"
                            >
                                {ordering ? "Đang đặt xe..." : "Đặt xe (giữ chỗ)"}
                            </button>
                            {orderError && (
                                <div className="text-xs text-red-600 font-semibold">
                                    {orderError}
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-3">
                                <Link href="/test-drive" className="flex items-center justify-center gap-2 border border-neutral-200 hover:border-red-300 hover:text-red-600 text-neutral-700 font-semibold py-3 rounded-2xl transition-all text-sm">
                                    <FaCalendarAlt className="text-xs" /> {t("car.bookTestDrive")}
                                </Link>
                                <button className="flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3 rounded-2xl transition-all text-sm">
                                    <FaPhoneAlt className="text-xs" /> {t("car.callAdvisor")}
                                </button>
                            </div>
                        </div>

                    </div>
                </div>

                {/* ─── Tabs ── */}
                <div className="mt-14 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                    <div className="flex border-b border-neutral-200">
                        {(["specs", "features"] as const).map((tab) => (
                            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-4 text-sm font-semibold transition-all ${activeTab === tab ? "border-b-2 border-red-500 text-red-600" : "text-neutral-500 hover:text-neutral-800"}`}>
                                {tab === "specs" ? t("car.specs") : t("car.features")}
                            </button>
                        ))}
                    </div>
                    <div className="p-6">
                        {activeTab === "specs" ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {car.specs.map((spec: any) => (
                                    <div key={spec.label} className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                                        <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center text-red-500">{spec.icon}</div>
                                        <div>
                                            <p className="text-[11px] text-neutral-400">{spec.label}</p>
                                            <p className="text-sm font-bold text-neutral-800">{spec.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {car.features.map((feat: string) => (
                                    <div key={feat} className="flex items-start gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                                        <FaCheckCircle className="text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-sm text-neutral-700">{feat}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* ─── Related ── */}
                <div className="mt-14">
                    <h2 className="text-xl font-bold text-neutral-900 mb-6">{t("car.relatedCars")}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {relatedCars.map((r) => (
                            <Link key={r._id} href={`/cars/${r.slug}`} className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <div className="h-44 overflow-hidden">
                                    <img src={r.images?.[0] || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80"} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="p-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold text-sm text-neutral-900 group-hover:text-red-600 transition-colors">{r.name}</h3>
                                        <p className="text-xs text-red-500 font-semibold mt-0.5">{(r.discountPrice || r.price)?.toLocaleString?.() || ""} ₫</p>
                                    </div>
                                    <FaChevronRight className="text-neutral-300 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                                </div>
                            </Link>
                        ))}
                        {relatedCars.length === 0 && (
                            <p className="text-sm text-neutral-400">Chưa có xe liên quan để gợi ý.</p>
                        )}
                    </div>
                </div>

                <div className="mt-10">
                    <Link href="/cars" className="flex items-center gap-2 text-sm text-neutral-500 hover:text-red-600 transition-colors font-medium">
                        <FaArrowLeft className="text-xs" /> {t("common.back")}
                    </Link>
                </div>
            </div>

            <Footer />

            {/* Booking Modal */}
            {showBooking && (
                <BookingModal
                    carName={car.name}
                    carPrice={car.price}
                    carSlug={slug}
                    onClose={() => setShowBooking(false)}
                />
            )}
        </div>
    );
}
