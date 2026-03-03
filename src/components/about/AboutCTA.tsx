import { Button } from "@/components/ui/button";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

export default function AboutCTA() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-700 via-red-600 to-red-800" />

            {/* Decorations */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-900/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
            <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
                        Sẵn Sàng Trải Nghiệm?
                    </h2>
                    <p className="text-lg text-red-100/80 mb-10 max-w-xl mx-auto leading-relaxed">
                        Ghé thăm showroom gần nhất để khám phá bộ sưu tập xe sang trọng và
                        nhận tư vấn chuyên nghiệp từ đội ngũ của chúng tôi
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="h-13 px-8 text-base font-semibold rounded-xl bg-white text-red-700 hover:bg-white/90 shadow-lg shadow-black/10 hover:shadow-xl transition-all hover:-translate-y-0.5"
                        >
                            Đặt Lịch Tham Quan
                            <FaArrowRight className="ml-2 text-sm" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-13 px-8 text-base font-semibold rounded-xl border-white/30 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm transition-all hover:-translate-y-0.5"
                        >
                            <FaPhoneAlt className="mr-2 text-sm" />
                            1900 1234
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
