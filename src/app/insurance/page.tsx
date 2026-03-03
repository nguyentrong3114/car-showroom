import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaShieldAlt, FaCheckCircle, FaArrowRight, FaPhone } from "react-icons/fa";

const PLANS = [
    {
        name: "Bảo hiểm Cơ Bản", price: "8,500,000", period: "/năm",
        color: "border-neutral-200", badge: "",
        features: ["Bảo hiểm trách nhiệm dân sự", "Tai nạn người ngồi trên xe", "Hỗ trợ 24/7", "Cứu hộ xe miễn phí (50km)"],
        excluded: ["Bảo hiểm thân xe", "Thiên tai, lũ lụt"],
    },
    {
        name: "Bảo hiểm Toàn Diện", price: "22,000,000", period: "/năm",
        color: "border-red-500", badge: "Phổ biến nhất",
        features: ["Tất cả gói cơ bản", "Bảo hiểm thân xe toàn diện", "Va chạm, trộm cắp, cháy nổ", "Cứu hộ xe miễn phí (200km)", "Xe thay thế trong 7 ngày", "Hỗ trợ pháp lý"],
        excluded: [],
    },
    {
        name: "Bảo hiểm VIP", price: "45,000,000", period: "/năm",
        color: "border-amber-400", badge: "Premium",
        features: ["Tất cả gói toàn diện", "Thiên tai, lũ lụt", "Không giới hạn cứu hộ", "Xe thay thế không giới hạn", "Bảo hành phụ tùng chính hãng", "Quản lý tài khoản riêng"],
        excluded: [],
    },
];

export default function InsurancePage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">An Tâm Tuyệt Đối</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Bảo Hiểm Xe Hơi</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Gói bảo hiểm toàn diện, bảo vệ xe và con người trên từng cung đường
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-14">
                {/* Plans */}
                <h2 className="text-2xl font-bold text-neutral-900 text-center mb-10">Chọn gói bảo hiểm phù hợp</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {PLANS.map((plan) => (
                        <div key={plan.name} className={`bg-white rounded-2xl border-2 ${plan.color} shadow-sm p-6 flex flex-col relative overflow-hidden`}>
                            {plan.badge && (
                                <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">{plan.badge}</div>
                            )}
                            <FaShieldAlt className={`text-3xl mb-4 ${plan.badge === "Premium" ? "text-amber-400" : plan.badge ? "text-red-500" : "text-neutral-400"}`} />
                            <h3 className="font-bold text-neutral-900 text-lg mb-1">{plan.name}</h3>
                            <div className="mb-4">
                                <span className="text-3xl font-bold text-neutral-900">{plan.price}₫</span>
                                <span className="text-sm text-neutral-400">{plan.period}</span>
                            </div>
                            <div className="space-y-2 mb-6 flex-1">
                                {plan.features.map((f) => (
                                    <div key={f} className="flex items-start gap-2 text-sm text-neutral-700">
                                        <FaCheckCircle className="text-green-500 shrink-0 mt-0.5 text-xs" />{f}
                                    </div>
                                ))}
                                {plan.excluded.map((f) => (
                                    <div key={f} className="flex items-start gap-2 text-sm text-neutral-400 line-through">
                                        <span className="text-neutral-300 shrink-0">✕</span>{f}
                                    </div>
                                ))}
                            </div>
                            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${plan.badge === "Phổ biến nhất" ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20" : "border border-neutral-200 hover:border-red-300 hover:text-red-600 text-neutral-700"}`}>
                                Đăng ký ngay
                            </button>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 text-white text-center">
                    <h3 className="text-xl font-bold mb-2">Cần tư vấn thêm?</h3>
                    <p className="text-red-100 mb-5">Đội ngũ chuyên gia bảo hiểm sẵn sàng hỗ trợ 24/7</p>
                    <button className="flex items-center gap-2 mx-auto bg-white text-red-600 font-bold px-6 py-3 rounded-xl hover:bg-red-50 transition-colors">
                        <FaPhone /> Gọi 1900 1234
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
}
