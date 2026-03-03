import { Badge } from "@/components/ui/badge";
import { FaPlay } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function AboutHero() {
    return (
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950" />

            {/* Decorative elements */}
            <div className="absolute top-1/3 -left-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-amber-500/8 rounded-full blur-3xl" />
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                }}
            />

            <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-24">
                <Badge
                    variant="outline"
                    className="mb-5 border-red-500/30 text-red-300 bg-red-500/10 px-4 py-1.5 text-sm backdrop-blur-sm"
                >
                    Từ 2009 đến nay
                </Badge>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-5 tracking-tight leading-[1.1]">
                    Về{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-amber-400">
                        Car Showroom
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-neutral-400 mb-8 max-w-xl mx-auto leading-relaxed">
                    Hơn 15 năm đồng hành cùng đẳng cấp. Chúng tôi không chỉ bán xe — chúng tôi tạo nên trải nghiệm.
                </p>

                <Button
                    variant="outline"
                    size="lg"
                    className="rounded-xl border-neutral-700 text-white hover:bg-white/5 hover:border-neutral-600 bg-white/5 backdrop-blur-sm"
                >
                    <FaPlay className="mr-2 text-xs text-red-400" />
                    Xem Câu Chuyện Của Chúng Tôi
                </Button>
            </div>
        </section>
    );
}
