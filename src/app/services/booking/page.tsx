"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

export default function ServiceBookingPage() {
    const [done, setDone] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        carBrand: "",
        carModel: "",
        licensePlate: "",
        serviceType: "",
        preferredDate: "",
        timeSlot: "",
        notes: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/service-booking", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (res.ok) {
                setDone(true);
            } else {
                alert("Có lỗi xảy ra, vui lòng kiểm tra lại thông tin!");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Header />
            <main className="flex-grow">
                <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                    <div className="container mx-auto px-6">
                        <Link href="/services" className="flex items-center gap-2 text-red-400 text-sm mb-4 hover:text-red-300 transition-colors">
                            <FaArrowLeft /> Quay lại Dịch vụ
                        </Link>
                        <h1 className="text-4xl font-bold mb-3">Đặt Lịch Hẹn Dịch Vụ</h1>
                        <p className="text-neutral-400 max-w-lg">Nhanh chóng, tiện lợi — không cần xếp hàng chờ đợi</p>
                    </div>
                </div>
                <div className="container mx-auto px-6 py-12 max-w-3xl">
                    {done ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-10 text-center">
                            <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-neutral-900 mb-2">Đặt lịch thành công!</h3>
                            <p className="text-neutral-500 mb-6">Chuyên viên sẽ liên hệ xác nhận trong vòng 30 phút.</p>
                            <button onClick={() => setDone(false)} className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm">Đặt lịch khác</button>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Thông tin cá nhân */}
                                <div>
                                    <h3 className="text-lg font-bold text-neutral-800 mb-3 border-b pb-2">Thông tin cá nhân</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Họ và tên *</label>
                                            <input type="text" name="fullName" required value={form.fullName} onChange={handleChange} placeholder="Nguyễn Văn A" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Số điện thoại *</label>
                                            <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="0901 234 567" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Email *</label>
                                            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="email@example.com" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                </div>

                                {/* Thông tin xe & Dịch vụ */}
                                <div>
                                    <h3 className="text-lg font-bold text-neutral-800 mb-3 border-b pb-2">Thông tin dịch vụ</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Hãng xe *</label>
                                            <input type="text" name="carBrand" required value={form.carBrand} onChange={handleChange} placeholder="Ví dụ: Mercedes-Benz" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Dòng xe *</label>
                                            <input type="text" name="carModel" required value={form.carModel} onChange={handleChange} placeholder="Ví dụ: C300 AMG" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Biển số xe *</label>
                                            <input type="text" name="licensePlate" required value={form.licensePlate} onChange={handleChange} placeholder="51H-123.45" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Loại dịch vụ *</label>
                                            <select name="serviceType" required value={form.serviceType} onChange={handleChange} className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="">-- Chọn dịch vụ --</option>
                                                <option value="Maintenance">Bảo dưỡng định kỳ</option>
                                                <option value="Repair">Sửa chữa & thay thế</option>
                                                <option value="Inspection">Kiểm tra tổng quát</option>
                                                <option value="Other">Khác (Chăm sóc, làm đẹp...)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Ngày hẹn *</label>
                                            <input type="date" name="preferredDate" required value={form.preferredDate} onChange={handleChange} min={new Date().toISOString().split("T")[0]} className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Khung giờ *</label>
                                            <select name="timeSlot" required value={form.timeSlot} onChange={handleChange} className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="">-- Chọn giờ --</option>
                                                <option value="08:00 - 10:00">08:00 - 10:00</option>
                                                <option value="10:00 - 12:00">10:00 - 12:00</option>
                                                <option value="13:30 - 15:30">13:30 - 15:30</option>
                                                <option value="15:30 - 17:30">15:30 - 17:30</option>
                                            </select>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Ghi chú thêm</label>
                                            <textarea name="notes" rows={3} value={form.notes} onChange={handleChange} placeholder="Mô tả tình trạng xe (nếu có)..." className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 resize-none"></textarea>
                                        </div>
                                    </div>
                                </div>

                                <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-red-600/20 disabled:opacity-70">
                                    {loading ? "Đang xử lý..." : "Xác nhận đặt lịch"}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
