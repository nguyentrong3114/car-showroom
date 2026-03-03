"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import ImageUpload from "../../components/ImageUpload";

export default function EditNewsPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    const [form, setForm] = useState({
        title: "",
        content: "",
        author: "Admin",
        isPublished: true,
    });

    useEffect(() => {
        if (!id) return;
        fetchNewsDetail();
    }, [id]);

    const fetchNewsDetail = async () => {
        try {
            setFetching(true);
            const res = await fetch(`/api/admin/news/${id}`);
            if (res.ok) {
                const json = await res.json();
                const news = json.data;
                setForm({
                    title: news.title || "",
                    content: news.content || "",
                    author: news.author || "Admin",
                    isPublished: news.isPublished,
                });

                if (news.thumbnail) {
                    setImageUrls([news.thumbnail]);
                }
            } else {
                alert("Không tìm thấy dữ liệu tin tức này.");
                router.push("/admin/news");
            }
        } catch (error) {
            console.error("Fetch News Error:", error);
            alert("Lỗi kết nối máy chủ");
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            setForm({ ...form, [name]: (e.target as HTMLInputElement).checked });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleImageChange = (url: string) => {
        setImageUrls([url]); // We only need one thumbnail for news
    };

    const removeImageUrl = () => {
        setImageUrls([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                ...form,
                thumbnail: imageUrls.length > 0 ? imageUrls[0] : "",
            };

            const res = await fetch(`/api/admin/news/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                alert("Đã cập nhật bài viết thành công!");
                router.push("/admin/news");
                router.refresh();
            } else {
                const data = await res.json();
                alert(`Lỗi: ${data.message || "Không thể cập nhật"}`);
            }
        } catch (error) {
            console.error("Error update news", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Cập nhật bài viết" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/admin/news" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    {fetching ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl mb-4" />
                            <p className="text-neutral-500 text-sm">Đang tải biểu mẫu tin tức...</p>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Nội dung bài viết</h3>
                                <div className="space-y-5">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tiêu đề (Title) *</label>
                                        <input required name="title" value={form.title} onChange={handleChange} placeholder="VD: Mercedes AMG GT63 S ra mắt tại Việt Nam..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tác giả</label>
                                            <input name="author" value={form.author} onChange={handleChange} placeholder="Admin" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Trạng thái xuất bản</label>
                                            <select name="isPublished" value={form.isPublished ? "true" : "false"} onChange={(e) => setForm({ ...form, isPublished: e.target.value === "true" })} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="true">Xuất bản ngay lập tức</option>
                                                <option value="false">Lưu làm bản nháp (Nháp)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Nội dung chi tiết (HTML/Text) *</label>
                                        <textarea required name="content" value={form.content} onChange={handleChange} rows={12} placeholder="Nhập cấu trúc nội dung..." className="w-full px-4 py-2 resize-none border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 font-mono" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Hình thu nhỏ (Thumbnail)</h3>
                                <ImageUpload
                                    value={imageUrls}
                                    onChange={(url) => handleImageChange(url)}
                                    onRemove={() => removeImageUrl()}
                                />
                            </div>

                            {/* Form Submit */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                                <Link href="/admin/news" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
                                    Hủy bỏ
                                </Link>
                                <button disabled={loading} type="submit" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl text-sm transition-colors shadow-sm disabled:opacity-70">
                                    {loading ? <FaSpinner className="animate-spin" /> : <FaSave />}
                                    Lưu cập nhật
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
