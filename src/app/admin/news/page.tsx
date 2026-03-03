"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaEye, FaNewspaper, FaSpinner } from "react-icons/fa";
import Link from "next/link";

interface INews {
    _id: string;
    title: string;
    slug: string;
    thumbnail?: string;
    isPublished: boolean;
    viewCount: number;
    createdAt: string;
}

export default function AdminNewsPage() {
    const [search, setSearch] = useState("");
    const [newsList, setNewsList] = useState<INews[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/news");
            if (res.ok) {
                const json = await res.json();
                setNewsList(json.data || []);
            }
        } catch (error) {
            console.error("Fetch News Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa bài viết "${title}"? Hành động này không thể hoàn tác.`)) return;

        try {
            const res = await fetch(`/api/admin/news/${id}`, { method: "DELETE" });
            if (res.ok) {
                setNewsList(newsList.filter(n => n._id !== id));
            } else {
                alert("Lỗi khi xóa bài viết.");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối máy chủ");
        }
    };

    const filtered = newsList.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
            <AdminHeader title="Tin tức & Sự kiện" />
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                    <div className="relative w-64">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm bài viết..." className="pl-9 pr-4 py-2 w-full border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                    </div>
                    <Link href="/admin/news/new" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
                        <FaPlus className="text-xs" /> Viết bài mới
                    </Link>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden relative">
                    {loading && (
                        <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl" />
                        </div>
                    )}
                    <div className="overflow-x-auto min-h-[300px]">
                        <table className="w-full text-sm">
                            <thead className="bg-neutral-50 border-b border-neutral-200">
                                <tr>
                                    {["Tiêu đề", "Ngày đăng", "Lượt xem", "Trạng thái", "Hành động"].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(news => (
                                    <tr key={news._id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200 relative">
                                                    {news.thumbnail ? (
                                                        <img src={news.thumbnail} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <FaNewspaper className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-neutral-400" />
                                                    )}
                                                </div>
                                                <p className="font-semibold text-neutral-900 text-sm leading-snug max-w-sm">{news.title}</p>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-semibold text-neutral-600">
                                            {new Date(news.createdAt).toLocaleDateString("vi-VN")}
                                        </td>
                                        <td className="px-5 py-4 text-xs font-semibold text-neutral-700">{news.viewCount.toLocaleString()}</td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${news.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {news.isPublished ? "Đã xuất bản" : "Bản nháp"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-1.5 flex-wrap">
                                                {news.slug && (
                                                    <a href={`/news/${news.slug}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors" title="Xem trước">
                                                        <FaEye className="text-xs" />
                                                    </a>
                                                )}
                                                <Link href={`/admin/news/${news._id}`} className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-500 transition-colors" title="Chỉnh sửa">
                                                    <FaEdit className="text-xs" />
                                                </Link>
                                                <button onClick={() => handleDelete(news._id, news.title)} className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors" title="Xóa">
                                                    <FaTrash className="text-xs" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-16 text-neutral-400">
                                            <FaNewspaper className="mx-auto text-4xl mb-3 opacity-20" />
                                            <p className="text-sm">Không tìm thấy bài viết nào. Thêm bài mới ngay!</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
