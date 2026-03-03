import { Badge } from "@/components/ui/badge";

const milestones = [
    {
        year: "2009",
        title: "Khởi Đầu",
        description:
            "Thành lập garage đầu tiên tại Quận 7, TP.HCM với đội ngũ 5 nhân viên và đam mê xe hơi cháy bỏng.",
        highlight: false,
    },
    {
        year: "2012",
        title: "Showroom Đầu Tiên",
        description:
            "Khai trương showroom chính thức đầu tiên tại Quận 1 với diện tích trưng bày 2.000m², trở thành đại lý ủy quyền Mercedes-Benz.",
        highlight: true,
    },
    {
        year: "2015",
        title: "Mở Rộng Thương Hiệu",
        description:
            "Trở thành đối tác chính thức của BMW và Audi. Mở thêm showroom tại Hà Nội, phục vụ khách hàng miền Bắc.",
        highlight: false,
    },
    {
        year: "2018",
        title: "Hợp Tác Quốc Tế",
        description:
            "Ký kết đối tác chiến lược với Porsche và Lexus. Đạt mốc 5.000 khách hàng — con số ấn tượng sau 9 năm phát triển.",
        highlight: true,
    },
    {
        year: "2021",
        title: "Chuyển Đổi Số",
        description:
            "Ra mắt nền tảng số hóa cho phép khách hàng xem xe, đặt lịch lái thử và mua xe trực tuyến.",
        highlight: false,
    },
    {
        year: "2024",
        title: "Vươn Tầm Khu Vực",
        description:
            "Hệ thống 5 showroom toàn quốc, hơn 10.000 khách hàng. Mở rộng dịch vụ hậu mãi và bảo dưỡng chính hãng.",
        highlight: true,
    },
];

export default function Timeline() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <p className="text-sm font-semibold text-red-600 uppercase tracking-widest mb-3">
                        Hành Trình
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Những Cột Mốc Quan Trọng
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        15 năm không ngừng phát triển và hoàn thiện
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

                    <div className="space-y-12">
                        {milestones.map((item, index) => {
                            const isLeft = index % 2 === 0;
                            return (
                                <div
                                    key={item.year}
                                    className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full border-2 border-red-500 bg-background -translate-x-1.5 md:-translate-x-1.5 mt-1.5 z-10" />

                                    {/* Content — always right on mobile, alternating on desktop */}
                                    <div className="pl-10 md:pl-0 md:w-1/2">
                                        <div
                                            className={`${isLeft ? "md:pr-10 md:text-right" : "md:pl-10"}`}
                                        >
                                            <Badge
                                                variant={item.highlight ? "default" : "outline"}
                                                className={`mb-2 text-xs font-bold ${item.highlight
                                                        ? "bg-red-600 hover:bg-red-600 text-white"
                                                        : ""
                                                    }`}
                                            >
                                                {item.year}
                                            </Badge>
                                            <h3 className="text-lg font-bold tracking-tight mb-1.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Empty side for desktop */}
                                    <div className="hidden md:block md:w-1/2" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
