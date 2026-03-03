import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

const PACKAGES = [
    {
        name: "Gói Bảo Vệ Cơ Bản", price: "6,800,000 ₫", tag: "Starter",
        items: ["Thảm lót 3D cao cấp", "Camera lùi HD", "Lọc không khí PM2.5", "Dán kính lọc UV"],
        saving: "Tiết kiệm 1,200,000 ₫",
    },
    {
        name: "Gói Cá Nhân Hóa Sport", price: "18,500,000 ₫", tag: "Phổ biến",
        items: ["Gói Bảo Vệ Cơ Bản", "Body kit carbon", "Ốp gương carbon", "Vô lăng bọc da thể thao", "Thảm lót 3D Sport"],
        saving: "Tiết kiệm 3,500,000 ₫",
    },
    {
        name: "Gói Luxury Full Option", price: "42,000,000 ₫", tag: "Premium",
        items: ["Tất cả gói Sport", "Camera 360 độ 4K", "Màn hình 12 inch Android", "Ghế massage điều chỉnh điện", "Loa nâng cấp chính hãng"],
        saving: "Tiết kiệm 8,000,000 ₫",
    },
];

export default function PackagesPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/accessories" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors"><FaArrowLeft /> Phụ tùng & Phụ kiện</Link>
                    <h1 className="text-4xl font-bold mb-3">Gói Phụ Kiện Ưu Đãi</h1>
                    <p className="text-neutral-400">Combo tích hợp tiết kiệm đến 30% so với mua lẻ</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {PACKAGES.map((pkg) => (
                        <div key={pkg.name} className={`bg-white rounded-2xl border-2 shadow-sm p-7 flex flex-col ${pkg.tag === "Phổ biến" ? "border-red-500" : "border-neutral-200"}`}>
                            <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full w-fit mb-4 ${pkg.tag === "Phổ biến" ? "bg-red-100 text-red-600" : pkg.tag === "Premium" ? "bg-amber-100 text-amber-700" : "bg-neutral-100 text-neutral-500"}`}>{pkg.tag}</span>
                            <h3 className="font-bold text-neutral-900 text-lg mb-1">{pkg.name}</h3>
                            <p className="text-2xl font-bold text-red-600 mb-4">{pkg.price}</p>
                            <div className="space-y-2 mb-4 flex-1">
                                {pkg.items.map((item) => (
                                    <div key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                                        <FaCheckCircle className="text-green-500 shrink-0 mt-0.5 text-xs" />{item}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs font-semibold text-green-600 mb-4 bg-green-50 px-3 py-1.5 rounded-lg">{pkg.saving}</p>
                            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-colors ${pkg.tag === "Phổ biến" ? "bg-red-600 hover:bg-red-700 text-white" : "border border-neutral-200 hover:border-red-300 hover:text-red-600 text-neutral-700"}`}>
                                Chọn gói này
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
