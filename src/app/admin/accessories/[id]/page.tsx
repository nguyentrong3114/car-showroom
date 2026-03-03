"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner, FaTrash } from "react-icons/fa";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import ImageUpload from "../../components/ImageUpload";

interface ICategory {
    _id: string;
    name: string;
}

export default function EditAccessoryPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [imageUrls, setImageUrls] = useState<string[]>([]);
    const [categories, setCategories] = useState<ICategory[]>([]);

    const [form, setForm] = useState({
        name: "",
        categoryId: "",
        price: "",
        discountPrice: "",
        description: "",
        stock: "0",
        compatibleCars: "",
        status: "available",
    });

    useEffect(() => {
        // Fetch categories for dropdown
        fetch("/api/admin/categories")
            .then(res => res.json())
            .then(json => {
                if (json.data) setCategories(json.data);
            })
            .catch(err => console.error(err));

        if (!id) return;
        fetchAccessoryDetail();
    }, [id]);

    const fetchAccessoryDetail = async () => {
        try {
            setFetching(true);
            const res = await fetch(`/api/admin/accessories/${id}`);
            if (res.ok) {
                const json = await res.json();
                const acc = json.data;
                setForm({
                    name: acc.name || "",
                    categoryId: acc.categoryId || "",
                    price: acc.price?.toString() || "",
                    discountPrice: acc.discountPrice?.toString() || "",
                    description: acc.description || "",
                    stock: acc.stock?.toString() || "0",
                    compatibleCars: acc.compatibleCars ? acc.compatibleCars.join(", ") : "",
                    status: acc.status || "available",
                });

                if (acc.images && Array.isArray(acc.images)) {
                    setImageUrls(acc.images);
                }
            } else {
                alert("Không tìm thấy dữ liệu phụ kiện này.");
                router.push("/admin/accessories");
            }
        } catch (error) {
            console.error("Fetch Accessory Error:", error);
            alert("Lỗi kết nối máy chủ");
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleImageChange = (url: string) => { setImageUrls(prev => [...prev, url]); };
    const removeImageUrl = (index: number) => { setImageUrls(prev => prev.filter((_, i) => i !== index)); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                ...form,
                images: imageUrls,
            };

            const res = await fetch(`/api/admin/accessories/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                alert("Cập nhật phụ kiện thành công!");
                router.push("/admin/accessories");
                router.refresh();
            } else {
                const data = await res.json();
                alert(`Lỗi: ${data.message || "Không thể cập nhật"}`);
            }
        } catch (error) {
            console.error("Error updating accessory", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Cập nhật Phụ Kiện" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/admin/accessories" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    {fetching ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl mb-4" />
                            <p className="text-neutral-500 text-sm">Đang tải biểu mẫu phụ kiện...</p>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông tin Cơ Bản</h3>
                                <div className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tên phụ kiện *</label>
                                            <input required name="name" value={form.name} onChange={handleChange} placeholder="VD: Thảm lót sàn ô tô 6D" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Thương hiệu / Danh mục</label>
                                            <select name="categoryId" value={form.categoryId} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="">-- Chọn một danh mục --</option>
                                                {categories.map(c => (
                                                    <option key={c._id} value={c._id}>{c.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giá Gốc (VNĐ) *</label>
                                            <input required type="number" name="price" value={form.price} onChange={handleChange} placeholder="VD: 5500000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giá Giảm Giá (VNĐ - Tùy chọn)</label>
                                            <input type="number" name="discountPrice" value={form.discountPrice} onChange={handleChange} placeholder="VD: 4500000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Số lượng tồn kho</label>
                                            <input type="number" required name="stock" value={form.stock} onChange={handleChange} placeholder="VD: 100" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Dòng xe tương thích (Cách nhau bởi dấu phẩy)</label>
                                        <input name="compatibleCars" value={form.compatibleCars} onChange={handleChange} placeholder="VD: Mercedes C300, BMW 320i, Audi A4..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Mô tả sản phẩm</label>
                                        <textarea name="description" value={form.description} onChange={handleChange} rows={5} placeholder="Nhập chi tiết về tính năng phụ kiện..." className="w-full px-4 py-2 resize-none border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Hình Ảnh Phụ Kiện</h3>
                                <p className="text-xs text-neutral-500 mb-3 block">Có thể tải lên nhiều ảnh.</p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    {imageUrls.map((url, i) => (
                                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 group">
                                            <img src={url} alt="Image" className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => removeImageUrl(i)} className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <FaTrash />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <ImageUpload
                                    value={[]}
                                    onChange={(url) => handleImageChange(url)}
                                    onRemove={() => { }}
                                />
                            </div>

                            <div className="flex items-center gap-3">
                                <label className="text-sm font-semibold text-neutral-700">Tình trạng kinh doanh:</label>
                                <select name="status" value={form.status} onChange={handleChange} className="px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                    <option value="available">Còn hàng (Đang bán)</option>
                                    <option value="out_of_stock">Hết hàng (Tạm ngưng)</option>
                                </select>
                            </div>

                            {/* Form Submit */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                                <Link href="/admin/accessories" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
                                    Hủy bỏ
                                </Link>
                                <button disabled={loading} type="submit" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl text-sm transition-colors shadow-sm disabled:opacity-70">
                                    {loading ? <FaSpinner className="animate-spin" /> : <FaSave />}
                                    Lưu Cập Nhật
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
