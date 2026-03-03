"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FaBolt, FaTachometerAlt, FaCogs, FaGasPump, FaUsers, FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const SHOWCASE_CARS = [
    {
        slug: "mercedes-benz-s-class",
        nameKey: "Mercedes-Benz\nS-Class",
        model: "S 500 4MATIC · 2024",
        tagKey: "car.badge.bestseller",
        tagColor: "bg-red-600",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90",
        accent: "from-white to-gray-100",
        descVi: "Biểu tượng sang trọng định nghĩa lại đỉnh cao xe hạng sang với công nghệ MBUX thế hệ mới và nội thất chế tác thủ công.",
        descEn: "The icon of luxury that redefines the pinnacle of premium cars with next-gen MBUX technology and handcrafted interior.",
        specs: [
            { icon: <FaBolt />, labelKey: "car.engine", value: "3.0L Inline-6 Turbo" },
            { icon: <FaTachometerAlt />, labelKey: "car.power", value: "435 HP / 500 Nm" },
            { icon: <FaTachometerAlt />, labelKey: "car.acceleration", value: "4.9s" },
            { icon: <FaCogs />, labelKey: "car.transmission", value: "9G-Tronic" },
            { icon: <FaGasPump />, labelKey: "car.fuel", value: "Hybrid" },
            { icon: <FaUsers />, labelKey: "car.seats", value: "5" },
        ],
        price: "3.500.000.000",
    },
    {
        slug: "bmw-7-series",
        nameKey: "BMW\n7 Series",
        model: "740Li xDrive · 2024",
        tagKey: "car.badge.new",
        tagColor: "bg-blue-600",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=90",
        accent: "from-slate-50 to-blue-50",
        descVi: "Thế hệ G70 mang đến Theatre Screen 31.3 inch và Amazon Fire TV ngay trên hàng ghế sau, tái định nghĩa trải nghiệm sang trọng.",
        descEn: "The G70 generation brings a 31.3-inch Theatre Screen and Amazon Fire TV to rear passengers, redefining luxury experience.",
        specs: [
            { icon: <FaBolt />, labelKey: "car.engine", value: "3.0L Inline-6 Turbo" },
            { icon: <FaTachometerAlt />, labelKey: "car.power", value: "375 HP / 520 Nm" },
            { icon: <FaTachometerAlt />, labelKey: "car.acceleration", value: "5.2s" },
            { icon: <FaCogs />, labelKey: "car.transmission", value: "8-speed Steptronic" },
            { icon: <FaGasPump />, labelKey: "car.fuel", value: "Mild-Hybrid" },
            { icon: <FaUsers />, labelKey: "car.seats", value: "5" },
        ],
        price: "3.200.000.000",
    },
    {
        slug: "porsche-cayenne",
        nameKey: "Porsche\nCayenne",
        model: "Cayenne Turbo GT · 2024",
        tagKey: "car.badge.sport",
        tagColor: "bg-amber-600",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=90",
        accent: "from-stone-50 to-stone-200",
        descVi: "SUV thể thao thuần chủng với hiệu năng supercar — từ 0 đến 100 km/h chỉ trong 3.3 giây trong một thân xe đa dụng.",
        descEn: "A pure-bred sport SUV with supercar performance — 0 to 100 km/h in just 3.3 seconds in a versatile body.",
        specs: [
            { icon: <FaBolt />, labelKey: "car.engine", value: "4.0L V8 Twin-Turbo" },
            { icon: <FaTachometerAlt />, labelKey: "car.power", value: "640 HP / 850 Nm" },
            { icon: <FaTachometerAlt />, labelKey: "car.acceleration", value: "3.3s" },
            { icon: <FaCogs />, labelKey: "car.transmission", value: "8-speed PDK" },
            { icon: <FaGasPump />, labelKey: "car.fuel", value: "Petrol" },
            { icon: <FaUsers />, labelKey: "car.seats", value: "5" },
        ],
        price: "4.100.000.000",
    },
];

export default function CarShowcase() {
    const [fetchedCars, setFetchedCars] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [active, setActive] = useState(0);
    const { t, i18n } = useTranslation();
    const isEn = i18n.language?.startsWith("en");

    useEffect(() => {
        fetch("/api/public/cars?limit=6")
            .then((res) => res.json())
            .then((json) => {
                if (json.data && Array.isArray(json.data) && json.data.length > 0) {
                    setFetchedCars(json.data);
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    // Fallback to SHOWCASE_CARS if no database vehicles found
    const displayCars = fetchedCars.length > 0 ? fetchedCars : SHOWCASE_CARS;

    // Safety check just in case database cars lack some fields
    const currentVehicle = displayCars[active] || SHOWCASE_CARS[0];

    // Map database fields to the UI structure if it's a DB vehicle
    const isDBVehicle = fetchedCars.length > 0;

    const car = isDBVehicle ? {
        slug: currentVehicle.slug,
        nameKey: currentVehicle.name,
        model: `${currentVehicle.model} · ${currentVehicle.year}`,
        tagKey: currentVehicle.condition === "New" ? "car.badge.new" : "car.badge.bestseller",
        tagColor: currentVehicle.condition === "New" ? "bg-blue-600" : "bg-red-600",
        image: currentVehicle.images?.[0] || SHOWCASE_CARS[0].image,
        accent: "from-stone-50 to-stone-200", // Default accent
        descVi: currentVehicle.description || "Xe mang phong cách sang trọng và động cơ mạnh mẽ.",
        descEn: "A vehicle with luxury style and powerful engine.",
        specs: [
            { icon: <FaBolt />, labelKey: "car.engine", value: currentVehicle.engine || "2.0L" },
            { icon: <FaTachometerAlt />, labelKey: "car.power", value: currentVehicle.horsepower ? `${currentVehicle.horsepower} HP` : "N/A" },
            { icon: <FaCogs />, labelKey: "car.transmission", value: currentVehicle.transmission },
            { icon: <FaGasPump />, labelKey: "car.fuel", value: currentVehicle.fuel },
            { icon: <FaUsers />, labelKey: "car.seats", value: currentVehicle.seats?.toString() },
        ],
        price: currentVehicle.price?.toLocaleString(),
    } : currentVehicle;

    const prev = () => setActive((i) => (i - 1 + displayCars.length) % displayCars.length);
    const next = () => setActive((i) => (i + 1) % displayCars.length);

    return (
        <section className="bg-white py-20 overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Heading */}
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-2">
                            {t("home.showcase.subtitle")}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                            {t("home.showcase.title")} <br className="hidden md:block" />
                            <span className="text-red-600">{t("home.showcase.titleHighlight")}</span>{" "}
                            {t("home.showcase.titleSuffix")}
                        </h2>
                    </div>
                    <Link href="/cars" className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition-colors group">
                        {t("home.showcase.viewAll")} <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Main card */}
                {loading && (
                    <div className="rounded-3xl bg-neutral-100 min-h-[520px] flex items-center justify-center">
                        <div className="text-neutral-400 text-sm">Đang tải...</div>
                    </div>
                )}
                {!loading && (
                <div className={`rounded-3xl bg-gradient-to-br ${car.accent} overflow-hidden shadow-2xl transition-colors duration-700`}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">

                        {/* LEFT — Image */}
                        <div className="relative overflow-hidden h-[360px] md:h-[450px] lg:h-full w-full">
                            <style>{`
                                @keyframes showcaseFade {
                                    0% { opacity: 0; transform: scale(1.05); }
                                    100% { opacity: 1; transform: scale(1); }
                                }
                                .animate-showcase {
                                    animation: showcaseFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                                }
                            `}</style>
                            <img
                                key={car.slug}
                                src={car.image}
                                alt={car.nameKey}
                                className="absolute inset-0 w-full h-full object-cover animate-showcase"
                            />

                            {/* Subtle dark gradient for text legibility over the image */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />

                            <span className={`absolute top-6 left-6 ${car.tagColor} text-white shadow-md text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-10`}>
                                {t(car.tagKey)}
                            </span>

                            <div className="absolute bottom-6 left-6 flex items-center gap-2 z-10">
                                <button onClick={prev} className="w-9 h-9 rounded-full bg-white/70 hover:bg-white border border-white/50 shadow-sm flex items-center justify-center text-neutral-900 backdrop-blur-md transition-all">
                                    <FaChevronLeft className="text-xs" />
                                </button>
                                <button onClick={next} className="w-9 h-9 rounded-full bg-white/70 hover:bg-white border border-white/50 shadow-sm flex items-center justify-center text-neutral-900 backdrop-blur-md transition-all">
                                    <FaChevronRight className="text-xs" />
                                </button>
                                <div className="flex items-center gap-1.5 ml-3 bg-black/20 backdrop-blur-md px-3 py-2 rounded-full">
                                    {displayCars.map((_, i) => (
                                        <button key={i} onClick={() => setActive(i)} className={`rounded-full transition-all ${i === active ? "bg-white w-5 h-1.5" : "bg-white/50 w-1.5 h-1.5 hover:bg-white/80"}`} />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT — Specs */}
                        <div className="flex flex-col justify-center p-8 lg:p-12 z-10 relative">
                            <div className="mb-6">
                                <h3 className="text-3xl lg:text-4xl font-black text-neutral-900 leading-tight whitespace-pre-line">
                                    {car.nameKey}
                                </h3>
                                <p className="text-neutral-500 font-medium text-sm mt-2">{car.model}</p>
                                <p className="text-neutral-600 text-sm mt-3 leading-relaxed max-w-sm min-h-[72px]">
                                    {isEn ? car.descEn : car.descVi}
                                </p>
                            </div>

                            {/* Specs grid */}
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                {car.specs.map((spec: any) => (
                                    <div key={spec.labelKey} className="bg-white/60 hover:bg-white shadow-sm border border-neutral-200/50 rounded-2xl px-4 py-3 flex items-center gap-3 transition-colors">
                                        <span className="text-red-600 text-sm shrink-0">{spec.icon}</span>
                                        <div className="min-w-0">
                                            <p className="text-[10px] text-neutral-500 font-medium leading-none">{t(spec.labelKey)}</p>
                                            <p className="text-xs font-bold text-neutral-900 mt-0.5 truncate">{spec.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Price + CTA */}
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div>
                                    <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-widest">{t("car.priceFrom")}</p>
                                    <p className="text-2xl font-black text-neutral-900">{car.price} <span className="text-lg text-neutral-500">₫</span></p>
                                </div>
                                <Link
                                    href={`/cars/${car.slug}`}
                                    className="flex items-center gap-2 bg-neutral-900 hover:bg-black text-white font-bold px-6 py-3 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-neutral-900/20 text-sm"
                                >
                                    {t("common.viewDetail")} <FaArrowRight className="text-xs" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                )}
            </div>
        </section>
    );
}
