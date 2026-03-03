"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaCalendarAlt, FaNewspaper } from "react-icons/fa";

interface INews {
    _id: string;
    title: string;
    slug: string;
    thumbnail?: string;
    content: string;
    createdAt: string;
}

export default function NewsSection() {
    const [news, setNews] = useState<INews[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/public/news?limit=3");
            if (res.ok) {
                const json = await res.json();
                setNews(json.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="bg-white py-20 border-t border-neutral-200">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-2">
                            Mới Nhất
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                            Tin Tức & Sự Kiện
                        </h2>
                    </div>
                    <Link href="/news" className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition-colors group">
                        Xem tất cả tin tức <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-neutral-100 rounded-2xl h-80"></div>
                        ))}
                    </div>
                ) : news.length === 0 ? (
                    <div className="text-center py-10">
                        <FaNewspaper className="mx-auto text-4xl text-neutral-300 mb-4" />
                        <p className="text-neutral-500 font-medium">Chưa có bài viết mới nào.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {news.map((item) => (
                            <Link href={`/news/${item.slug}`} key={item._id} className="group block h-full">
                                <article className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col hover:-translate-y-1">
                                    <div className="relative h-56 overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                        {item.thumbnail ? (
                                            <img
                                                src={item.thumbnail}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-neutral-100 flex items-center justify-center">
                                                <FaNewspaper className="text-4xl text-neutral-300" />
                                            </div>
                                        )}
                                        <div className="absolute top-4 left-4 z-20">
                                            <span className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold text-red-600 shadow-sm">
                                                Sự kiện
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 mb-3">
                                            <FaCalendarAlt className="text-[10px]" />
                                            {new Date(item.createdAt).toLocaleDateString("vi-VN", {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric"
                                            })}
                                        </div>
                                        <h3 className="text-lg font-black text-neutral-900 leading-snug mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                                            {item.title}
                                        </h3>
                                        {/* Simple text extraction from HTML content */}
                                        <p className="text-sm text-neutral-500 leading-relaxed line-clamp-3 mb-6 flex-1"
                                            dangerouslySetInnerHTML={{ __html: item.content.slice(0, 150) + "..." }}
                                        />
                                        <div className="mt-auto flex items-center gap-1.5 text-sm font-bold text-neutral-900 group-hover:text-red-600 transition-colors">
                                            Xem chi tiết <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
