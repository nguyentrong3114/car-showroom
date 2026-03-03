"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaCheckCircle, FaCar } from "react-icons/fa";
import { useToast } from "@/components/ui/toast";

const SHOWROOMS = [
    "Car Showroom Hà Nội – Flagship",
    "Car Showroom Hồ Chí Minh – Central",
    "Car Showroom Đà Nẵng",
    "Car Showroom Hải Phòng",
];

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

interface BookingModalProps {
    carName: string;
    carPrice: string;
    carSlug?: string;
    onClose: () => void;
}

export default function BookingModal({ carName, carPrice, carSlug, onClose }: BookingModalProps) {
    const { t } = useTranslation();
    const [step, setStep] = useState<"form" | "success">("form");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState({
        name: "", phone: "", email: "",
        showroom: "", date: "", time: "", note: "",
    });

    const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
    const { show } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    carName,
                    carSlug,
                    fullName: form.name,
                    phone: form.phone,
                    email: form.email || undefined,
                    showroom: form.showroom,
                    preferredDate: form.date,
                    preferredTime: form.time,
                    note: form.note || undefined,
                }),
            });

            const json = await res.json().catch(() => ({}));
            if (!res.ok || json?.success === false) {
                const msg = json?.error || json?.message || "Có lỗi xảy ra, vui lòng thử lại.";
                setError(msg);
                show({ type: "error", title: "Đặt lịch thất bại", description: msg });
                return;
            }

            setStep("success");
            show({ type: "success", title: "Đặt lịch thành công", description: "Chúng tôi sẽ sớm liên hệ với bạn." });
        } catch (err) {
            console.error(err);
            setError("Lỗi kết nối máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

                {step === "success" ? (
                    <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaCheckCircle className="text-green-500 text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">{t("booking.successTitle")}</h3>
                        <p className="text-neutral-500 text-sm mb-1">
                            {t("booking.successMsg")}
                        </p>
                        <p className="text-neutral-500 text-sm mb-6">
                            <strong>{carName}</strong>
                        </p>

                        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-left text-sm mb-6 space-y-2">
                            <p className="flex justify-between">
                                <span className="text-neutral-400">{t("car.engine") === "Engine" ? "Car" : "Xe quan tâm"}</span>
                                <span className="font-semibold text-neutral-800">{carName}</span>
                            </p>
                            <p className="flex justify-between">
                                <span className="text-neutral-400">Showroom</span>
                                <span className="font-semibold text-neutral-800 text-right max-w-[60%]">{form.showroom}</span>
                            </p>
                            <p className="flex justify-between">
                                <span className="text-neutral-400">{t("booking.date")}</span>
                                <span className="font-semibold text-neutral-800">{form.date} · {form.time}</span>
                            </p>
                        </div>

                        <button onClick={onClose} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors text-sm">
                            {t("common.close")}
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                                    <FaCar />
                                </div>
                                <div>
                                    <h2 className="font-bold text-neutral-900 text-base">{t("booking.title")}</h2>
                                    <p className="text-xs text-neutral-400">{carName} · {carPrice} ₫</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors">
                                <FaTimes className="text-xs" />
                            </button>
                        </div>

                        {/* Note */}
                        <div className="mx-5 mt-4 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-blue-700 leading-relaxed">
                            ℹ️ {t("booking.subtitle")}
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="p-5 space-y-4">
                            {error && (
                                <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-xs text-red-700 leading-relaxed">
                                    {error}
                                </div>
                            )}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                        <FaUser className="inline mr-1 text-neutral-400" />{t("booking.fullName")} *
                                    </label>
                                    <input
                                        required value={form.name} onChange={e => set("name", e.target.value)}
                                        placeholder="Nguyễn Văn A"
                                        className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                        <FaPhone className="inline mr-1 text-neutral-400" />{t("booking.phone")} *
                                    </label>
                                    <input
                                        required value={form.phone} onChange={e => set("phone", e.target.value)}
                                        placeholder="0901 234 567"
                                        className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                    <FaEnvelope className="inline mr-1 text-neutral-400" />{t("booking.email")}
                                </label>
                                <input
                                    type="email" value={form.email} onChange={e => set("email", e.target.value)}
                                    placeholder="email@example.com"
                                    className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                                />
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                    <FaMapMarkerAlt className="inline mr-1 text-neutral-400" />{t("booking.showroom")} *
                                </label>
                                <select
                                    required value={form.showroom} onChange={e => set("showroom", e.target.value)}
                                    className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 bg-white"
                                >
                                    <option value="">{t("booking.selectShowroom")}</option>
                                    {SHOWROOMS.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                        <FaCalendarAlt className="inline mr-1 text-neutral-400" />{t("booking.date")} *
                                    </label>
                                    <input
                                        required type="date" value={form.date} onChange={e => set("date", e.target.value)}
                                        min={new Date().toISOString().split("T")[0]}
                                        className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">{t("booking.time")} *</label>
                                    <select
                                        required value={form.time} onChange={e => set("time", e.target.value)}
                                        className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 bg-white"
                                    >
                                        <option value="">{t("booking.selectTime")}</option>
                                        {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">{t("booking.note")}</label>
                                <textarea
                                    rows={2} value={form.note} onChange={e => set("note", e.target.value)}
                                    placeholder={t("booking.notePlaceholder")}
                                    className="w-full px-3.5 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 resize-none"
                                />
                            </div>

                            <div className="flex gap-3 pt-1">
                                <button type="button" onClick={onClose} className="flex-1 border border-neutral-200 hover:border-neutral-300 text-neutral-600 font-semibold py-3 rounded-xl text-sm transition-colors">
                                    {t("common.cancel")}
                                </button>
                                <button disabled={loading} type="submit" className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors text-sm shadow-lg shadow-red-600/20 disabled:opacity-70">
                                    {loading ? "Đang xử lý..." : t("booking.submit")}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
