"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import ImageUpload from "../../components/ImageUpload";

export default function EditPromotionPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        discountPercentage: "",
        discountAmount: "",
        startDate: "",
        endDate: "",
        isActive: true,
    });

    useEffect(() => {
        if (!id) return;
        fetchPromotionDetail();
    }, [id]);

    const fetchPromotionDetail = async () => {
        try {
            setFetching(true);
            const res = await fetch(`/api/admin/promotions/${id}`);
            if (res.ok) {
                const json = await res.json();
                const promo = json.data;
                setForm({
                    title: promo.title || "",
                    description: promo.description || "",
                    discountPercentage: promo.discountPercentage || "",
                    discountAmount: promo.discountAmount || "",
                    startDate: promo.startDate ? new Date(promo.startDate).toISOString().substring(0, 10) : "",
                    endDate: promo.endDate ? new Date(promo.endDate).toISOString().substring(0, 10) : "",
                    isActive: promo.isActive,
                });
                if (promo.banner) setImageUrls([promo.banner]);
            } else {
                alert("Không tìm thấy Khuyến mãi này.");
                router.push("/admin/promotions");
            }
        } catch (error) {
            console.error(error);
            alert("Lỗi kết nối");
        } finally {
            setFetching(false);
        }
    };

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

        const start = new Date(form.startDate);
        const end = new Date(form.endDate);
        if (end < start) {
            alert("Ngày kết thúc không được nhỏ hơn ngày bắt đầu");
            return;
        }

        setLoading(true);
        try {
            const payload = {
                ...form,
                banner: imageUrls.length > 0 ? imageUrls[0] : "",
            };

            const res = await fetch(`/api/admin/promotions/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                alert("Cập nhật khuyến mãi thành công!");
                router.push("/admin/promotions");
                router.refresh();
            } else {
                const data = await res.json();
                alert(`Lỗi: ${data.message || "Không thể cập nhật"}`);
            }
        } catch (error) {
            console.error("Error updating promotion", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Phân quyền Khuyến mãi" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/admin/promotions" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    {fetching ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl mb-4" />
                            <p className="text-neutral-500 text-sm">Đang tải dữ liệu...</p>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông tin Khuyến Mãi</h3>
                                <div className="space-y-5">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tên sự kiện ưu đãi *</label>
                                        <input required name="title" value={form.title} onChange={handleChange} placeholder="VD: Khuyến Mãi Đặc Biệt Mùa Hè" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giảm giá theo % (Tùy chọn)</label>
                                            <input type="number" name="discountPercentage" value={form.discountPercentage} min="0" max="100" onChange={handleChange} placeholder="VD: 10" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giảm tiền mặt VNĐ (Tùy chọn)</label>
                                            <input type="number" name="discountAmount" value={form.discountAmount} min="0" onChange={handleChange} placeholder="VD: 50000000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Ngày bắt đầu *</label>
                                            <input type="date" required name="startDate" value={form.startDate} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Ngày kết thúc *</label>
                                            <input type="date" required name="endDate" value={form.endDate} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Nội dung chi tiết chương trình *</label>
                                        <textarea required name="description" value={form.description} onChange={handleChange} rows={6} placeholder="Nhập chi tiết về khuyến mãi và thể lệ chương trình..." className="w-full px-4 py-2 resize-none border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Banner Sự kiện</h3>
                                <ImageUpload
                                    value={imageUrls}
                                    onChange={(url) => handleImageChange(url)}
                                    onRemove={() => removeImageUrl()}
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="isActive" name="isActive" checked={form.isActive} onChange={handleChange} className="w-4 h-4 text-red-600 rounded border-neutral-300 focus:ring-red-500" />
                                <label htmlFor="isActive" className="text-sm font-semibold text-neutral-700">Kích hoạt chiến dịch ngay</label>
                            </div>

                            {/* Form Submit */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                                <Link href="/admin/promotions" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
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
