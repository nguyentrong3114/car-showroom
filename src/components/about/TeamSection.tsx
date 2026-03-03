import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const team = [
    {
        name: "Nguyễn Văn Trọng",
        role: "Nhà Sáng Lập & CEO",
        bio: "15 năm kinh nghiệm trong ngành ô tô. Tầm nhìn đưa Car Showroom trở thành showroom hàng đầu Việt Nam.",
        avatar: "👨‍💼",
        tag: "Founder",
    },
    {
        name: "Trần Thị Minh Anh",
        role: "Giám Đốc Kinh Doanh",
        bio: "Chuyên gia tư vấn xe sang trọng với hơn 10 năm kinh nghiệm tại các đại lý chính hãng.",
        avatar: "👩‍💼",
        tag: "Sales",
    },
    {
        name: "Lê Hoàng Phúc",
        role: "Giám Đốc Kỹ Thuật",
        bio: "Kỹ sư ô tô tốt nghiệp từ Đức, đảm bảo mọi chiếc xe đều đạt tiêu chuẩn chất lượng nghiêm ngặt.",
        avatar: "👨‍🔧",
        tag: "Technical",
    },
    {
        name: "Phạm Thùy Dung",
        role: "Giám Đốc Marketing",
        bio: "Sáng tạo chiến lược thương hiệu và truyền thông, xây dựng hình ảnh Car Showroom trên toàn quốc.",
        avatar: "👩‍💻",
        tag: "Marketing",
    },
];

export default function TeamSection() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-14">
                    <p className="text-sm font-semibold text-red-600 uppercase tracking-widest mb-3">
                        Đội Ngũ
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Đội Ngũ Lãnh Đạo
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        Những người đứng sau thành công của Car Showroom
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {team.map((member) => (
                        <Card
                            key={member.name}
                            className="group border-border/50 hover:border-border hover:shadow-lg transition-all duration-500 overflow-hidden bg-card/70"
                        >
                            {/* Avatar area */}
                            <div className="h-48 bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center relative overflow-hidden">
                                <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
                                    {member.avatar}
                                </span>
                                <Badge className="absolute top-3 right-3 bg-red-600 hover:bg-red-600 text-white text-[10px]">
                                    {member.tag}
                                </Badge>
                            </div>

                            <CardContent className="p-5">
                                <h3 className="font-semibold tracking-tight mb-0.5">
                                    {member.name}
                                </h3>
                                <p className="text-xs font-medium text-red-600 mb-3">
                                    {member.role}
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                    {member.bio}
                                </p>
                                <Button
                                    variant="outline"
                                    size="xs"
                                    className="text-xs gap-1.5 rounded-full"
                                    asChild
                                >
                                    <a href="#">
                                        <FaLinkedinIn className="text-[10px]" />
                                        LinkedIn
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
