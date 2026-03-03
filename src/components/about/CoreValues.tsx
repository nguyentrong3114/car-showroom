import { Card, CardContent } from "@/components/ui/card";
import {
    FaHandshake,
    FaGem,
    FaHeart,
    FaLeaf,
    FaRocket,
    FaShieldAlt,
} from "react-icons/fa";

const values = [
    {
        icon: <FaGem />,
        title: "Chất Lượng Hàng Đầu",
        description:
            "Chỉ cung cấp những chiếc xe đạt tiêu chuẩn chất lượng cao nhất, được kiểm tra kỹ lưỡng từ nhà sản xuất.",
        color: "text-amber-500",
        bg: "bg-amber-500/10 group-hover:bg-amber-500/15",
    },
    {
        icon: <FaHandshake />,
        title: "Uy Tín & Minh Bạch",
        description:
            "Cam kết minh bạch trong mọi giao dịch. Giá cả công khai, không phí ẩn, bảo hành rõ ràng.",
        color: "text-blue-500",
        bg: "bg-blue-500/10 group-hover:bg-blue-500/15",
    },
    {
        icon: <FaHeart />,
        title: "Khách Hàng Là Trung Tâm",
        description:
            "Mọi quyết định đều hướng đến trải nghiệm tốt nhất cho khách hàng, từ tư vấn đến hậu mãi.",
        color: "text-red-500",
        bg: "bg-red-500/10 group-hover:bg-red-500/15",
    },
    {
        icon: <FaRocket />,
        title: "Đổi Mới Không Ngừng",
        description:
            "Luôn cập nhật xu hướng mới nhất trong ngành ô tô và công nghệ để phục vụ khách hàng tốt hơn.",
        color: "text-purple-500",
        bg: "bg-purple-500/10 group-hover:bg-purple-500/15",
    },
    {
        icon: <FaShieldAlt />,
        title: "Bảo Hành Toàn Diện",
        description:
            "Chương trình bảo hành chính hãng lên đến 5 năm cùng dịch vụ hỗ trợ khẩn cấp 24/7.",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10 group-hover:bg-emerald-500/15",
    },
    {
        icon: <FaLeaf />,
        title: "Phát Triển Bền Vững",
        description:
            "Cam kết với tương lai xanh qua việc thúc đẩy xe điện và giảm thiểu tác động môi trường.",
        color: "text-green-500",
        bg: "bg-green-500/10 group-hover:bg-green-500/15",
    },
];

export default function CoreValues() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-14">
                    <p className="text-sm font-semibold text-red-600 uppercase tracking-widest mb-3">
                        Giá Trị Cốt Lõi
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Những Giá Trị Chúng Tôi Theo Đuổi
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Sáu trụ cột tạo nên nền tảng vững chắc cho mọi hoạt động của Car
                        Showroom
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((item) => (
                        <Card
                            key={item.title}
                            className="group border-border/50 hover:border-border hover:shadow-lg transition-all duration-500 bg-card/70"
                        >
                            <CardContent className="p-7">
                                <div
                                    className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-5 ${item.color} text-xl transition-all duration-500 group-hover:scale-110`}
                                >
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-semibold tracking-tight mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {item.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
