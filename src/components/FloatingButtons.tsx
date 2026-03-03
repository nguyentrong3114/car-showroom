"use client";

import { useState, useEffect } from "react";
import { FaArrowUp, FaCommentDots, FaTimes, FaPhoneAlt, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons() {
    const [showTop, setShowTop] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    // Show scroll-to-top after scrolling 300px
    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            {/* ── Chat bubble ── */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

                {/* Chat panel */}
                {chatOpen && (
                    <div className="bg-white rounded-2xl shadow-2xl border border-neutral-100 w-72 overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-red-700 to-red-600 px-4 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                    <FaCommentDots className="text-white text-sm" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Tư vấn trực tuyến</p>
                                    <span className="text-white/70 text-[10px] flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                                        Đang hoạt động
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={() => setChatOpen(false)}
                                className="text-white/70 hover:text-white transition-colors"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-4 space-y-3">
                            <p className="text-xs text-neutral-500 text-center">
                                Chọn kênh liên hệ phù hợp với bạn
                            </p>

                            <a
                                href="tel:+84901234567"
                                className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-green-200 hover:bg-green-50 transition-all group"
                            >
                                <div className="w-9 h-9 bg-green-100 group-hover:bg-green-200 rounded-xl flex items-center justify-center text-green-600 transition-colors">
                                    <FaPhoneAlt className="text-sm" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-neutral-800">Hotline</p>
                                    <p className="text-xs text-neutral-400">0901 234 567</p>
                                </div>
                            </a>

                            <a
                                href="https://wa.me/84901234567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all group"
                            >
                                <div className="w-9 h-9 bg-emerald-100 group-hover:bg-emerald-200 rounded-xl flex items-center justify-center text-emerald-600 transition-colors">
                                    <FaWhatsapp className="text-sm" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-neutral-800">WhatsApp</p>
                                    <p className="text-xs text-neutral-400">Chat ngay</p>
                                </div>
                            </a>

                            <a
                                href="mailto:info@carshowroom.vn"
                                className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-blue-200 hover:bg-blue-50 transition-all group"
                            >
                                <div className="w-9 h-9 bg-blue-100 group-hover:bg-blue-200 rounded-xl flex items-center justify-center text-blue-600 transition-colors">
                                    <FaEnvelope className="text-sm" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-neutral-800">Email</p>
                                    <p className="text-xs text-neutral-400">info@carshowroom.vn</p>
                                </div>
                            </a>
                        </div>
                    </div>
                )}

                {/* Scroll to top */}
                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className={`w-11 h-11 rounded-full bg-white border border-neutral-200 shadow-lg flex items-center justify-center text-neutral-500 hover:text-red-600 hover:border-red-300 hover:shadow-red-100 transition-all duration-300 ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                        }`}
                >
                    <FaArrowUp className="text-sm" />
                </button>

                {/* Chat button */}
                <button
                    onClick={() => setChatOpen((o) => !o)}
                    aria-label="Chat tư vấn"
                    className="relative w-14 h-14 rounded-full bg-gradient-to-br from-red-600 to-red-700 shadow-xl shadow-red-500/30 flex items-center justify-center text-white hover:scale-105 hover:shadow-red-500/50 active:scale-95 transition-all duration-200"
                >
                    {chatOpen ? (
                        <FaTimes className="text-xl" />
                    ) : (
                        <>
                            <FaCommentDots className="text-xl" />
                            {/* Ping animation */}
                            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" />
                            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full animate-ping opacity-75" />
                        </>
                    )}
                </button>
            </div>
        </>
    );
}
