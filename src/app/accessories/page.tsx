import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const CATEGORIES = [
    { title: "Phụ tùng chính hãng", href: "/accessories/parts", icon: "⚙️", desc: "Phụ tùng thay thế 100% chính hãng, bảo hành đầy đủ", count: "500+ sản phẩm" },
    { title: "Phụ kiện ngoại thất", href: "/accessories/exterior", icon: "🚗", desc: "Ốp carbon, body kit, mâm xe, tem xe cá nhân hóa", count: "300+ sản phẩm" },
    { title: "Phụ kiện nội thất", href: "/accessories/interior", icon: "🪑", desc: "Thảm lót, bọc ghế, màn hình, hệ thống âm thanh HiFi", count: "400+ sản phẩm" },
    { title: "Gói phụ kiện ưu đãi", href: "/accessories/packages", icon: "🎁", desc: "Combo phụ kiện tích hợp, tiết kiệm đến 30%", count: "20+ gói combo" },
];

export default function AccessoriesPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Cá Nhân Hóa Xe</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Phụ Tùng & Phụ Kiện</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Nâng cấp xe của bạn với hàng nghìn sản phẩm phụ kiện cao cấp chính hãng
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {CATEGORIES.map((cat) => (
                        <Link key={cat.title} href={cat.href} className="group bg-white rounded-2xl border border-neutral-200 shadow-sm p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-5">
                            <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center text-3xl shrink-0 group-hover:bg-red-100 transition-colors">{cat.icon}</div>
                            <div className="flex-1">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-bold text-neutral-900 text-base group-hover:text-red-600 transition-colors">{cat.title}</h3>
                                    <FaArrowRight className="text-neutral-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all text-sm shrink-0 mt-1" />
                                </div>
                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">{cat.desc}</p>
                                <span className="inline-block mt-3 text-xs font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{cat.count}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Featured */}
                <div className="mt-12 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <p className="text-red-400 text-xs font-bold uppercase tracking-wide mb-2">Dịch vụ độc quyền</p>
                        <h3 className="text-xl font-bold mb-2">Tư vấn phụ kiện miễn phí</h3>
                        <p className="text-neutral-400 text-sm">Chuyên gia của chúng tôi sẽ giúp bạn chọn phụ kiện phù hợp nhất với nhu cầu và ngân sách.</p>
                    </div>
                    <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-colors whitespace-nowrap text-sm shrink-0">
                        Đặt lịch tư vấn
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
}
