import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaWrench, FaCog, FaCalendarAlt, FaHeadset, FaArrowRight } from "react-icons/fa";

const SERVICES = [
    {
        icon: <FaWrench className="text-3xl text-red-500" />, title: "Bảo dưỡng định kỳ",
        desc: "Kiểm tra và bảo dưỡng toàn diện theo khuyến nghị của nhà sản xuất, đảm bảo xe luôn trong tình trạng tốt nhất.",
        href: "/services/maintenance", features: ["Thay dầu động cơ", "Kiểm tra phanh", "Lọc gió, lọc dầu", "Cân bằng lốp"],
    },
    {
        icon: <FaCog className="text-3xl text-blue-500" />, title: "Sửa chữa & thay thế",
        desc: "Đội ngũ kỹ thuật viên được đào tạo chính hãng, sử dụng 100% phụ tùng chính hãng.",
        href: "/services/repair", features: ["Sửa động cơ", "Hộp số, cầu xe", "Hệ thống điện", "Thân vỏ, sơn"],
    },
    {
        icon: <FaCalendarAlt className="text-3xl text-green-500" />, title: "Đặt lịch hẹn dịch vụ",
        desc: "Đặt lịch nhanh chóng, không chờ đợi. Chuyên viên sẽ liên hệ xác nhận trong vòng 30 phút.",
        href: "/services/booking", features: ["Đặt lịch online 24/7", "Nhắc lịch tự động", "Không phí đặt lịch", "Hủy dễ dàng"],
    },
    {
        icon: <FaHeadset className="text-3xl text-purple-500" />, title: "Chăm sóc xe toàn diện",
        desc: "Chương trình chăm sóc xe cao cấp, bảo vệ từ nội thất đến ngoại thất, duy trì giá trị xe theo thời gian.",
        href: "/services/care-program", features: ["Đánh bóng ngoại thất", "Bọc ghế da", "Phủ nano ceramic", "Khử mùi, diệt khuẩn"],
    },
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Hậu Mãi Cao Cấp</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Dịch Vụ Sau Bán Hàng</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Chúng tôi cam kết đồng hành cùng bạn suốt hành trình sở hữu xe cao cấp
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="bg-white border-b border-neutral-200 py-6">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {[
                            { v: "50,000+", l: "Lượt dịch vụ/năm" },
                            { v: "98%", l: "Khách hàng hài lòng" },
                            { v: "200+", l: "Kỹ thuật viên chính hãng" },
                            { v: "24/7", l: "Đường dây hỗ trợ" },
                        ].map((s) => (
                            <div key={s.l}><p className="text-2xl font-bold text-red-600">{s.v}</p><p className="text-xs text-neutral-500 mt-1">{s.l}</p></div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SERVICES.map((svc) => (
                        <Link key={svc.title} href={svc.href} className="group bg-white rounded-2xl shadow-sm border border-neutral-200 p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                            <div className="mb-4">{svc.icon}</div>
                            <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-red-600 transition-colors">{svc.title}</h3>
                            <p className="text-sm text-neutral-500 mb-4 leading-relaxed flex-1">{svc.desc}</p>
                            <div className="grid grid-cols-2 gap-1.5 mb-5">
                                {svc.features.map((f) => (
                                    <div key={f} className="text-xs text-neutral-600 flex items-center gap-1.5">
                                        <span className="w-1 h-1 rounded-full bg-red-500 shrink-0" />{f}
                                    </div>
                                ))}
                            </div>
                            <span className="flex items-center gap-2 text-red-600 font-semibold text-sm group-hover:gap-3 transition-all">
                                Xem chi tiết <FaArrowRight className="text-xs" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
}
