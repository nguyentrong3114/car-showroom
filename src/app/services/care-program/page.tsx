import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

const PACKAGES = [
    { name: "Gói Cơ Bản", price: "2,500,000", desc: "Rửa xe chuyên sâu, hút bụi nội thất, đánh bóng kính", highlight: false },
    { name: "Gói Tiêu Chuẩn", price: "6,500,000", desc: "Cơ bản + phủ wax, dưỡng da ghế, khử mùi nội thất", highlight: true },
    { name: "Gói Cao Cấp", price: "15,000,000", desc: "Tiêu chuẩn + phủ nano ceramic bảo vệ sơn 2 năm", highlight: false },
    { name: "Gói VIP Full Detailing", price: "28,000,000", desc: "Toàn diện nhất — đánh bóng sơn máy, bọc ghế, tất cả dịch vụ", highlight: false },
];

export default function CareProgramPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/services" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors">
                        <FaArrowLeft /> Quay lại Dịch vụ
                    </Link>
                    <h1 className="text-4xl font-bold mb-3">Chương Trình Chăm Sóc Xe</h1>
                    <p className="text-neutral-400 max-w-lg">Bảo vệ vẻ đẹp và giá trị xe của bạn theo thời gian</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PACKAGES.map((pkg) => (
                        <div key={pkg.name} className={`rounded-2xl border-2 p-6 flex flex-col ${pkg.highlight ? "border-red-500 bg-red-50 shadow-lg" : "border-neutral-200 bg-white shadow-sm"}`}>
                            {pkg.highlight && <span className="text-xs font-bold text-red-600 mb-2 uppercase tracking-wide">Phổ biến</span>}
                            <h3 className="font-bold text-neutral-900 mb-2">{pkg.name}</h3>
                            <p className="text-2xl font-bold text-red-600 mb-3">{pkg.price}₫</p>
                            <p className="text-sm text-neutral-500 mb-5 flex-1">{pkg.desc}</p>
                            <button className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-colors ${pkg.highlight ? "bg-red-600 hover:bg-red-700 text-white" : "border border-neutral-200 hover:border-red-300 hover:text-red-600 text-neutral-700"}`}>
                                Chọn gói
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
