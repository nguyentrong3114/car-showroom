import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

const ITEMS = [
    { name: "Thảm lót 3D cao cấp", price: "4,500,000 ₫", desc: "Chống thấm nước, fit 100% theo xe" },
    { name: "Bọc vô lăng da thật", price: "3,200,000 ₫", desc: "Da Nappa cao cấp, đường chỉ thủ công" },
    { name: "Màn hình Android 10 inch", price: "12,000,000 ₫", desc: "Tích hợp CarPlay & Android Auto" },
    { name: "Camera 360 độ", price: "8,500,000 ₫", desc: "Độ phân giải 4K, góc nhìn toàn cảnh" },
    { name: "Ghế massage điện", price: "25,000,000 ₫", desc: "14 điểm massage, sưởi & làm mát" },
    { name: "Loa Burmester upgrade", price: "42,000,000 ₫", desc: "21 loa, 1540W, âm thanh concert" },
];

export default function InteriorPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/accessories" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors"><FaArrowLeft /> Phụ tùng & Phụ kiện</Link>
                    <h1 className="text-4xl font-bold mb-3">Phụ Kiện Nội Thất</h1>
                    <p className="text-neutral-400">Nâng cấp không gian cabin, tối đa sự thoải mái</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {ITEMS.map((item) => (
                        <div key={item.name} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 transition-all">
                            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-xl mb-3">🪑</div>
                            <h3 className="font-bold text-neutral-900 text-sm mb-1">{item.name}</h3>
                            <p className="text-xs text-neutral-500 mb-3">{item.desc}</p>
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-red-600 text-sm">{item.price}</span>
                                <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">Đặt hàng</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
