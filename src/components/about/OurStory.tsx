import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FaQuoteLeft } from "react-icons/fa";

export default function OurStory() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left — Image placeholder */}
                    <div className="relative">
                        <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-neutral-200 to-neutral-300 overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-8xl">🏢</span>
                            </div>
                            {/* Overlay card */}
                            <Card className="absolute -bottom-6 -right-4 md:right-6 w-64 shadow-xl border-0 bg-red-600 text-white">
                                <CardContent className="p-5">
                                    <p className="text-3xl font-bold">15+</p>
                                    <p className="text-sm text-red-100 mt-0.5">
                                        Năm kinh nghiệm trong ngành
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Right — Story */}
                    <div>
                        <p className="text-sm font-semibold text-red-600 uppercase tracking-widest mb-3">
                            Câu Chuyện Của Chúng Tôi
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight">
                            Từ đam mê xe hơi đến{" "}
                            <span className="text-red-600">showroom hàng đầu</span> Việt Nam
                        </h2>

                        <div className="space-y-4 text-muted-foreground leading-relaxed text-[15px]">
                            <p>
                                Được thành lập vào năm 2009, Car Showroom khởi đầu từ một garage
                                nhỏ tại TP. Hồ Chí Minh với niềm đam mê cháy bỏng dành cho
                                những chiếc xe sang trọng. Chúng tôi tin rằng mỗi chiếc xe không
                                chỉ là phương tiện di chuyển — mà là biểu tượng của phong cách
                                sống.
                            </p>
                            <p>
                                Trải qua hơn 15 năm phát triển, Car Showroom hiện là đối tác
                                chính thức của các thương hiệu hàng đầu thế giới: Mercedes-Benz,
                                BMW, Audi, Porsche, và Lexus. Với hệ thống 5 showroom trải dài
                                trên toàn quốc, chúng tôi tự hào phục vụ hơn 10.000 khách hàng.
                            </p>
                        </div>

                        <Separator className="my-6" />

                        {/* Quote */}
                        <div className="flex gap-4">
                            <FaQuoteLeft className="text-red-500/30 text-2xl shrink-0 mt-1" />
                            <div>
                                <p className="italic text-muted-foreground text-[15px] leading-relaxed">
                                    &ldquo;Chúng tôi không chỉ bán xe — chúng tôi xây dựng mối
                                    quan hệ bền vững với khách hàng thông qua sự tin tưởng và chất
                                    lượng dịch vụ vượt trội.&rdquo;
                                </p>
                                <div className="mt-3 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-lg">
                                        👤
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">Nguyễn Văn Trọng</p>
                                        <p className="text-xs text-muted-foreground">
                                            Nhà sáng lập & CEO
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
