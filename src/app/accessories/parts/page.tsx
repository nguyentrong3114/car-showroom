import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

const PARTS = [
    { name: "Lọc dầu động cơ Mercedes", brand: "Mercedes-Benz", price: "650,000 ₫", compat: "S-Class, E-Class, GLE", stock: true },
    { name: "Bố thắng trước BMW", brand: "BMW", price: "2,800,000 ₫", compat: "7 Series, X7, M8", stock: true },
    { name: "Bugi Porsche iridium", brand: "Porsche", price: "1,200,000 ₫", compat: "Cayenne, Panamera, 911", stock: false },
    { name: "Dây cu-roa Audi A8", brand: "Audi", price: "3,500,000 ₫", compat: "A8, Q7, e-tron GT", stock: true },
    { name: "Bơm nước BMW N55", brand: "BMW", price: "4,200,000 ₫", compat: "5 Series, 7 Series, X5", stock: true },
    { name: "Cảm biến oxy Mercedes", brand: "Mercedes-Benz", price: "890,000 ₫", compat: "C-Class, E-Class, S-Class", stock: true },
];

export default function PartsPage() {
    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <Link href="/accessories" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors"><FaArrowLeft /> Phụ tùng & Phụ kiện</Link>
                    <h1 className="text-4xl font-bold mb-3">Phụ Tùng Chính Hãng</h1>
                    <p className="text-neutral-400">Đảm bảo 100% xuất xứ, bảo hành chính hãng toàn quốc</p>
                </div>
            </div>
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {PARTS.map((p) => (
                        <div key={p.name} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-2">
                                <span className="text-xs font-bold text-red-500 uppercase tracking-wide">{p.brand}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.stock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>{p.stock ? "Còn hàng" : "Hết hàng"}</span>
                            </div>
                            <h3 className="font-bold text-neutral-900 text-sm mb-1">{p.name}</h3>
                            <p className="text-xs text-neutral-400 mb-3">Tương thích: {p.compat}</p>
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-red-600">{p.price}</span>
                                <button disabled={!p.stock} className="bg-red-600 disabled:bg-neutral-200 hover:bg-red-700 text-white disabled:text-neutral-400 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">Đặt hàng</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
