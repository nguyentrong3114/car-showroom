import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

const REPAIRS = ["Động cơ & Hộp số", "Hệ thống phanh", "Hệ thống điện", "Điều hoà không khí", "Thân vỏ & Sơn xe", "Kính xe", "Lốp & La-zăng", "Hệ thống treo"];

export default function RepairPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/services" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors">
                        <FaArrowLeft /> Quay lại Dịch vụ
                    </Link>
                    <h1 className="text-4xl font-bold mb-3">Sửa Chữa & Thay Thế</h1>
                    <p className="text-neutral-400 max-w-lg">Kỹ thuật viên chính hãng, 100% phụ tùng chính hãng, bảo hành toàn diện</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {REPAIRS.map((r) => (
                        <div key={r} className="bg-white rounded-xl border border-neutral-200 p-5 hover:shadow-md hover:border-red-300 transition-all cursor-pointer group text-center">
                            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-red-100 transition-colors">
                                <span className="text-red-500 text-xl">🔧</span>
                            </div>
                            <h3 className="font-semibold text-sm text-neutral-800">{r}</h3>
                            <p className="text-xs text-neutral-400 mt-1">Báo giá miễn phí</p>
                        </div>
                    ))}
                </div>
                <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                    <p className="font-bold text-neutral-900 mb-2">Cần kiểm tra xe ngay?</p>
                    <p className="text-sm text-neutral-600 mb-4">Đội kỹ thuật viên của chúng tôi sẵn sàng tiếp nhận xe và báo giá trong 30 phút.</p>
                    <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors text-sm">Gọi 1900 1234</button>
                </div>
            </div>
            <Footer />
        </div>
    );
}
