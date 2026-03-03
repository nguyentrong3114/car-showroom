"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaCalendarAlt, FaNewspaper, FaArrowRight, FaClock, FaTag } from "react-icons/fa";

interface INews {
    _id: string;
    title: string;
    slug: string;
    thumbnail?: string;
    content: string;
    createdAt: string;
}

export default function NewsPage() {
    const [news, setNews] = useState<INews[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/public/news?limit=20")
            .then(res => res.json())
            .then(json => {
                if (json.data) {
                    setNews(json.data);
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const featured = news[0]; // Let's use the first item as featured
    const rest = news.slice(1);

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Header />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-16">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Thông Tin</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Tin Tức & Sự Kiện</h1>
                    <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                        Cập nhật những thông tin mới nhất về thị trường xe hơi, sự kiện ra mắt, và các chương trình khuyến mãi đang diễn ra.
                    </p>
                </div>
            </div>

            <main className="flex-1 py-16">
                <div className="container mx-auto px-6 max-w-7xl">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="bg-neutral-200 rounded-3xl h-96"></div>
                            ))}
                        </div>
                    ) : news.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-neutral-200 shadow-sm">
                            <FaNewspaper className="mx-auto text-6xl text-neutral-300 mb-4" />
                            <h2 className="text-xl font-bold text-neutral-800 mb-2">Chưa có bài viết nào!</h2>
                            <p className="text-neutral-500">Chúng tôi đang cập nhật các thông tin mới nhất. Vui lòng quay lại sau.</p>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {/* Featured News */}
                            {featured && (
                                <Link href={`/news/${featured.slug}`} className="mb-12 group block">
                                    <div className="bg-white rounded-3xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row hover:-translate-y-2">
                                        <div className="md:w-1/2 overflow-hidden h-72 md:h-auto relative">
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                                            {featured.thumbnail ? (
                                                <img src={featured.thumbnail} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                            ) : (
                                                <div className="w-full h-full bg-neutral-100 flex items-center justify-center">
                                                    <FaNewspaper className="text-5xl text-neutral-300/50" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-8 md:w-1/2 flex flex-col justify-center">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Mới Nhất</span>
                                            </div>
                                            <h2 className="text-2xl lg:text-3xl font-extrabold text-neutral-900 mb-4 leading-tight group-hover:text-red-600 transition-colors">{featured.title}</h2>
                                            <p className="text-neutral-500 mb-6 leading-relaxed line-clamp-3" dangerouslySetInnerHTML={{ __html: featured.content.slice(0, 200) + "..." }} />
                                            <div className="flex items-center gap-6 text-xs text-neutral-500 font-medium">
                                                <span className="flex items-center gap-2"><FaCalendarAlt className="text-red-400" />{new Date(featured.createdAt).toLocaleDateString("vi-VN", { day: "2-digit", month: "long", year: "numeric" })}</span>
                                            </div>
                                            <div className="mt-8 flex items-center gap-2 text-red-600 font-bold text-sm">
                                                Đọc chi tiết <FaArrowRight className="text-xs group-hover:translate-x-1.5 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )}

                            {/* Remaining News Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {rest.map((item) => (
                                    <Link href={`/news/${item.slug}`} key={item._id} className="group block h-full">
                                        <article className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col hover:-translate-y-1.5">
                                            <div className="relative h-56 overflow-hidden">
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                                                {item.thumbnail ? (
                                                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                                ) : (
                                                    <div className="w-full h-full bg-neutral-100 flex items-center justify-center">
                                                        <FaNewspaper className="text-4xl text-neutral-300/50" />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="p-6 flex-1 flex flex-col">
                                                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 mb-3">
                                                    <FaCalendarAlt className="text-red-400" />
                                                    {new Date(item.createdAt).toLocaleDateString("vi-VN")}
                                                </div>

                                                <h3 className="text-lg font-bold text-neutral-900 leading-snug mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                                                    {item.title}
                                                </h3>

                                                <p className="text-sm text-neutral-500 leading-relaxed line-clamp-3 mb-6 flex-1" dangerouslySetInnerHTML={{ __html: item.content.slice(0, 150) + "..." }} />

                                                <div className="mt-auto flex items-center gap-1.5 text-sm font-bold text-neutral-800 group-hover:text-red-600 transition-colors pt-4 border-t border-neutral-50">
                                                    Đọc tiếp <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
