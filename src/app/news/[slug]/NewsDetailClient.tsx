"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaCalendarAlt, FaUser, FaArrowLeft, FaEye, FaTag } from "react-icons/fa";

export function NewsDetailClient({ slug }: { slug: string }) {
    const [news, setNews] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [notFoundNews, setNotFoundNews] = useState(false);

    useEffect(() => {
        fetch(`/api/public/news/${slug}`)
            .then(res => res.json())
            .then(json => {
                if (json.data) {
                    setNews(json.data);
                } else {
                    setNotFoundNews(true);
                }
            })
            .catch(err => {
                console.error(err);
                setNotFoundNews(true);
            })
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
            <div className="animate-spin w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full font-bold"></div>
        </div>
    );

    if (notFoundNews || !news) return notFound();

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <Header />

            {/* Breadcrumb */}
            <div className="bg-white border-b border-neutral-200">
                <div className="container mx-auto px-6 max-w-4xl py-4 flex items-center gap-3 text-xs text-neutral-500">
                    <Link href="/" className="hover:text-red-600 transition-colors">Trang chủ</Link>
                    <span>/</span>
                    <Link href="/news" className="hover:text-red-600 transition-colors">Tin tức</Link>
                    <span>/</span>
                    <span className="text-neutral-900 font-semibold truncate max-w-[200px] md:max-w-xs">{news.title}</span>
                </div>
            </div>

            <main className="flex-1 py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <article className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">

                        {/* Header */}
                        <div className="p-8 md:p-12 border-b border-neutral-100">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="bg-red-50 text-red-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                                    <FaTag className="text-[10px]" /> Tin tức
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-black text-neutral-900 leading-[1.15] mb-8">
                                {news.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500 font-medium">
                                <div className="flex items-center gap-2">
                                    <FaCalendarAlt className="text-red-400" />
                                    {new Date(news.createdAt).toLocaleDateString("vi-VN", {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaUser className="text-red-400" />
                                    {news.author || "Admin"}
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaEye className="text-red-400" />
                                    {news.viewCount} lượt xem
                                </div>
                            </div>
                        </div>

                        {/* Thumbnail */}
                        {news.thumbnail && (
                            <div className="w-full aspect-video md:aspect-[21/9] relative bg-neutral-900">
                                <img
                                    src={news.thumbnail}
                                    alt={news.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-8 md:p-12">
                            <div
                                className="prose prose-lg prose-neutral max-w-none prose-headings:font-bold prose-headings:text-neutral-900 prose-p:text-neutral-700 prose-p:leading-relaxed prose-a:text-red-600 prose-img:rounded-2xl"
                                dangerouslySetInnerHTML={{ __html: news.content }}
                            />
                        </div>

                        {/* Footer */}
                        <div className="p-8 md:p-12 bg-neutral-50 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-6">
                            <Link href="/news" className="flex items-center gap-2 text-neutral-600 hover:text-red-600 font-bold transition-colors">
                                <FaArrowLeft className="text-xs" /> Trở về danh sách
                            </Link>

                            <div className="flex items-center gap-3">
                                <span className="text-sm font-semibold text-neutral-500">Chia sẻ:</span>
                                {["Facebook", "Twitter", "Zalo"].map(social => (
                                    <button key={social} className="px-4 py-2 bg-white border border-neutral-200 hover:border-red-300 hover:text-red-600 rounded-xl text-xs font-bold transition-colors shadow-sm">
                                        {social}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </article>
                </div>
            </main>

            <Footer />
        </div>
    );
}
