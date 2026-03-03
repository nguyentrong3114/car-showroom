import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

const ITEMS = [
    { name: "Body Kit Carbon AMG", price: "45,000,000 ₫", brand: "Mercedes-Benz", image: "https://images.unsplash.com/photo-1617469767369-f7f73fdeaa7d?w=400&q=70" },
    { name: "Mâm BBS 20 inch", price: "28,000,000 ₫", brand: "Đa thương hiệu", image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&q=70" },
    { name: "Ốp gương carbon BMW M", price: "8,500,000 ₫", brand: "BMW", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=70" },
    { name: "Cản trước Porsche Sport Design", price: "35,000,000 ₫", brand: "Porsche", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=70" },
];

export default function ExteriorPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/accessories" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors"><FaArrowLeft /> Phụ tùng & Phụ kiện</Link>
                    <h1 className="text-4xl font-bold mb-3">Phụ Kiện Ngoại Thất</h1>
                    <p className="text-neutral-400">Nâng cấp phong cách, tăng cá tính cho xe của bạn</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ITEMS.map((item) => (
                        <div key={item.name} className="bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                            <div className="h-40 overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-4">
                                <p className="text-xs text-red-500 font-semibold mb-1">{item.brand}</p>
                                <h3 className="font-bold text-sm text-neutral-800 mb-2">{item.name}</h3>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-red-600 text-sm">{item.price}</span>
                                    <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">Đặt hàng</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
