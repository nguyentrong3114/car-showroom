import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function MaintenancePage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/services" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors">
                        <FaArrowLeft /> Quay lại Dịch vụ
                    </Link>
                    <h1 className="text-4xl font-bold mb-3">Bảo Dưỡng Định Kỳ</h1>
                    <p className="text-neutral-400 max-w-lg">Kiểm tra và bảo dưỡng toàn diện theo tiêu chuẩn chính hãng</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {["5.000 km", "10.000 km", "20.000 km", "40.000 km", "60.000 km", "100.000 km"].map((km) => (
                        <div key={km} className="bg-white rounded-2xl border border-neutral-200 p-6 hover:shadow-md transition-all">
                            <h3 className="font-bold text-neutral-900 mb-2">Bảo dưỡng {km}</h3>
                            <p className="text-sm text-neutral-500 mb-4">Gói bảo dưỡng định kỳ theo mốc {km} — đúng theo khuyến nghị nhà sản xuất.</p>
                            <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">Đặt lịch ngay</button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
