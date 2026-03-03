"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaCar, FaCalendarAlt, FaPhone, FaUser, FaEnvelope, FaCheckCircle } from "react-icons/fa";

export default function TestDrivePage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", email: "", car: "", date: "", note: "" });
    const [carOptions, setCarOptions] = useState<string[]>([]);

    useEffect(() => {
        fetch("/api/public/cars?limit=50")
            .then((res) => res.json())
            .then((json) => {
                if (Array.isArray(json.data)) {
                    const names = Array.from(new Set(json.data.map((c: any) => c.name).filter(Boolean)));
                    setCarOptions(names);
                }
            })
            .catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/test-drive", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: form.name,
                    phone: form.phone,
                    email: form.email,
                    carName: form.car,
                    preferredDate: form.date,
                    notes: form.note,
                    timeSlot: "Flexible"
                })
            });
            if (res.ok) {
                setSubmitted(true);
                setForm({ name: "", phone: "", email: "", car: "", date: "", note: "" });
            } else {
                alert("Có lỗi xảy ra, vui lòng thử lại!");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50">
            <Header />

            {/* Hero */}
            <div className="relative overflow-hidden bg-linear-to-br from-neutral-900 via-red-950 to-neutral-900 text-white py-20">
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
                <div className="container mx-auto px-6 text-center relative z-10">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Trải Nghiệm Miễn Phí</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Đặt Lịch Lái Thử</h1>
                    <p className="text-neutral-400 text-lg max-w-lg mx-auto">
                        Cảm nhận sức mạnh thực sự của những cỗ máy đỉnh cao. Hoàn toàn miễn phí, không ràng buộc.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-14">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <h2 className="text-xl font-bold text-neutral-900 mb-4">Tại sao nên lái thử?</h2>
                            {[
                                { icon: "🎯", title: "Cảm nhận thực tế", desc: "Không có gì thay thế được cảm giác ngồi sau vô lăng và cảm nhận sức mạnh thực sự." },
                                { icon: "🆓", title: "Hoàn toàn miễn phí", desc: "Chúng tôi không tính phí lái thử. Bạn không có bất kỳ nghĩa vụ mua hàng nào." },
                                { icon: "👨‍💼", title: "Tư vấn chuyên sâu", desc: "Đội ngũ chuyên gia sẽ đồng hành, giải đáp mọi thắc mắc về xe bạn quan tâm." },
                                { icon: "📍", title: "Tại showroom của bạn", desc: "Chúng tôi có thể sắp xếp lái thử tại nhiều địa điểm thuận tiện nhất cho bạn." },
                            ].map((item) => (
                                <div key={item.title} className="flex gap-3 p-4 bg-white rounded-xl border border-neutral-200 mb-3">
                                    <span className="text-2xl">{item.icon}</span>
                                    <div>
                                        <p className="font-semibold text-neutral-800 text-sm">{item.title}</p>
                                        <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3">
                        {submitted ? (
                            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-10 text-center">
                                <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-neutral-900 mb-2">Đặt lịch thành công!</h3>
                                <p className="text-neutral-500 mb-6">Chúng tôi sẽ liên hệ xác nhận lịch hẹn trong vòng 2 giờ làm việc.</p>
                                <button onClick={() => setSubmitted(false)} className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm">
                                    Đặt lịch khác
                                </button>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8">
                                <h2 className="text-xl font-bold text-neutral-900 mb-6">Thông tin đăng ký</h2>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block"><FaUser className="inline mr-1" />Họ và tên *</label>
                                            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nguyễn Văn A" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block"><FaPhone className="inline mr-1" />Số điện thoại *</label>
                                            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0901 234 567" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block"><FaEnvelope className="inline mr-1" />Email</label>
                                        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block"><FaCar className="inline mr-1" />Xe muốn lái thử *</label>
                                        <select required value={form.car} onChange={(e) => setForm({ ...form, car: e.target.value })} className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 bg-white">
                                            <option value="">-- Chọn xe --</option>
                                            {carOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block"><FaCalendarAlt className="inline mr-1" />Ngày muốn lái thử *</label>
                                        <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} min={new Date().toISOString().split("T")[0]} className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Ghi chú thêm</label>
                                        <textarea rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Thời gian mong muốn, địa điểm..." className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 resize-none" />
                                    </div>
                                    <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-red-600/20 disabled:opacity-70">
                                        {loading ? "Đang xử lý..." : "Đặt Lịch Lái Thử Ngay"}
                                    </button>
                                    <p className="text-center text-xs text-neutral-400">Hoặc gọi ngay: <span className="font-semibold text-neutral-700">1900 1234</span></p>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
