import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaCar, FaHome, FaSearch, FaArrowRight, FaRoad, FaGift, FaMapMarkerAlt } from "react-icons/fa";

export default function NotFound() {
    const quickLinks = [
        { label: "Danh sách xe", desc: "Khám phá bộ sưu tập xe cao cấp", href: "/cars", icon: <FaCar />, color: "bg-blue-50 text-blue-500" },
        { label: "Lái thử xe", desc: "Đặt lịch trải nghiệm miễn phí", href: "/test-drive", icon: <FaRoad />, color: "bg-green-50 text-green-500" },
        { label: "Khuyến mãi", desc: "Ưu đãi hấp dẫn đang chờ bạn", href: "/promotions", icon: <FaGift />, color: "bg-orange-50 text-orange-500" },
        { label: "Hệ thống đại lý", desc: "Tìm showroom gần nhất", href: "/dealers", icon: <FaMapMarkerAlt />, color: "bg-red-50 text-red-500" },
    ];

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center px-6 py-20">
                {/* Top label */}
                <p className="text-xs font-bold tracking-[0.35em] text-red-500 uppercase mb-6">
                    Lỗi 404
                </p>

                {/* Big 404 */}
                <div className="relative mb-4 select-none">
                    <span className="text-[140px] md:text-[200px] font-black leading-none text-neutral-100">
                        404
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center shadow-xl shadow-red-600/30 rotate-3">
                            <FaCar className="text-white text-3xl" />
                        </div>
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 text-center">
                    Trang không tìm thấy
                </h1>
                <p className="text-neutral-500 text-base max-w-md text-center leading-relaxed mb-10">
                    Trang bạn đang truy cập không tồn tại, đã bị xóa hoặc địa chỉ URL không chính xác.
                </p>

                {/* Primary actions */}
                <div className="flex flex-col sm:flex-row gap-3 mb-16">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-red-600/20 text-sm"
                    >
                        <FaHome /> Về trang chủ
                    </Link>
                    <Link
                        href="/cars"
                        className="flex items-center justify-center gap-2.5 border border-neutral-200 hover:border-red-300 hover:text-red-600 text-neutral-700 font-semibold px-8 py-3.5 rounded-2xl transition-all text-sm"
                    >
                        <FaSearch className="text-xs" /> Tìm xe ngay
                    </Link>
                </div>

                {/* Divider */}
                <div className="w-full max-w-2xl flex items-center gap-4 mb-10">
                    <div className="flex-1 h-px bg-neutral-200" />
                    <p className="text-xs text-neutral-400 font-medium whitespace-nowrap">Hoặc bạn có thể ghé thăm</p>
                    <div className="flex-1 h-px bg-neutral-200" />
                </div>

                {/* Quick links grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-3xl">
                    {quickLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="group flex flex-col gap-2 p-5 bg-neutral-50 hover:bg-red-50 border border-neutral-200 hover:border-red-200 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base ${link.color}`}>
                                {link.icon}
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="font-semibold text-sm text-neutral-800 group-hover:text-red-600 transition-colors">
                                    {link.label}
                                </p>
                                <FaArrowRight className="text-neutral-300 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all text-xs" />
                            </div>
                            <p className="text-xs text-neutral-500 leading-relaxed">{link.desc}</p>
                        </Link>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
