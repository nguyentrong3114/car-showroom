import { FaCar, FaUsers, FaStar, FaMapMarkerAlt } from "react-icons/fa";

const stats = [
    {
        icon: <FaCar />,
        value: "500+",
        label: "Xe Có Sẵn",
        description: "Đa dạng dòng xe từ sedan đến SUV",
    },
    {
        icon: <FaUsers />,
        value: "10,000+",
        label: "Khách Hàng",
        description: "Tin tưởng và đồng hành cùng chúng tôi",
    },
    {
        icon: <FaStar />,
        value: "4.9/5",
        label: "Đánh Giá",
        description: "Từ khách hàng trên toàn quốc",
    },
    {
        icon: <FaMapMarkerAlt />,
        value: "5",
        label: "Showroom",
        description: "Trải dài từ Bắc vào Nam",
    },
];

export default function Stats() {
    return (
        <section className="py-20 bg-neutral-950 text-white relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-red-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 relative">
                <div className="text-center mb-14">
                    <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-3">
                        Thành tựu
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        Những Con Số Ấn Tượng
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="text-center group p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500"
                        >
                            <div className="w-12 h-12 mx-auto rounded-xl bg-red-500/10 flex items-center justify-center mb-4 text-red-400 text-xl group-hover:scale-110 group-hover:bg-red-500/15 transition-all duration-500">
                                {stat.icon}
                            </div>
                            <p className="text-3xl md:text-4xl font-bold tracking-tight mb-1">
                                {stat.value}
                            </p>
                            <p className="text-sm font-semibold text-neutral-300 mb-1">
                                {stat.label}
                            </p>
                            <p className="text-xs text-neutral-500">{stat.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
