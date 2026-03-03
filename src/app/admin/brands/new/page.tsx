"use client";

import { useState } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ImageUpload from "../../components/ImageUpload";

export default function NewBrandPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        isActive: true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            setForm({ ...form, [name]: (e.target as HTMLInputElement).checked });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleImageChange = (url: string) => { setImageUrls([url]); };
    const removeImageUrl = () => { setImageUrls([]); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                ...form,
                image: imageUrls.length > 0 ? imageUrls[0] : "",
            };

            const slug = (form.name || "").toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "") || "brand-" + Date.now();
            const res = await fetch("/api/brands", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: form.name, slug, logo: payload.image, description: form.description }),
            });

            const json = await res.json();
            if (res.ok && json.success) {
                alert("Đã thêm thương hiệu thành công!");
                router.push("/admin/brands");
                router.refresh();
            } else {
                alert(`Lỗi: ${json?.error || json?.message || "Không thể thêm thương hiệu"}`);
            }
        } catch (error) {
            console.error("Error creating brand", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Thêm Thương Hiệu Mới" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-3xl mx-auto">
                    <Link href="/admin/brands" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                        <div>
                            <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông tin Cơ Bản</h3>
                            <div className="space-y-5">
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tên Thương Hiệu (Brand Name) *</label>
                                    <input required name="name" value={form.name} onChange={handleChange} placeholder="VD: Mercedes-Benz, BMW, Audi..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Mô tả giới thiệu</label>
                                    <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Nhập tóm tắt về thương hiệu xe..." className="w-full px-4 py-2 resize-none border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Logo (Hình ảnh đại diện)</h3>
                            <ImageUpload
                                value={imageUrls}
                                onChange={(url) => handleImageChange(url)}
                                onRemove={() => removeImageUrl()}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="isActive" name="isActive" checked={form.isActive} onChange={handleChange} className="w-4 h-4 text-red-600 rounded border-neutral-300 focus:ring-red-500" />
                            <label htmlFor="isActive" className="text-sm font-semibold text-neutral-700">Trạng thái (Hiển thị ngay trên web)</label>
                        </div>

                        {/* Form Submit */}
                        <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                            <Link href="/admin/brands" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
                                Hủy bỏ
                            </Link>
                            <button disabled={loading} type="submit" className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-2.5 rounded-xl text-sm transition-colors shadow-sm disabled:opacity-70">
                                {loading ? <FaSpinner className="animate-spin" /> : <FaSave />}
                                Lưu Thương Hiệu
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
