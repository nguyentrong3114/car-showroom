"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner, FaPlus, FaTrash } from "react-icons/fa";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import ImageUpload from "../../components/ImageUpload";
export default function EditCarPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [imageUrls, setImageUrls] = useState<string[]>([""]);
    const [form, setForm] = useState({
        name: "",
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        price: "",
        discountPrice: "",
        condition: "New",
        mileage: "",
        type: "SUV",
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "",
        horsepower: "",
        seats: 5,
        stock: 1,
        status: "available",
        description: "",
        introVideoUrl: "",
    });

    useEffect(() => {
        if (!id) return;
        fetchCarSettings();
    }, [id]);

    const fetchCarSettings = async () => {
        try {
            setFetching(true);
            const res = await fetch(`/api/admin/cars/${id}`);
            if (res.ok) {
                const json = await res.json();
                const car = json.data;
                setForm({
                    name: car.name || "",
                    brand: car.brand || "",
                    model: car.model || "",
                    year: car.year || new Date().getFullYear(),
                    price: car.price?.toString() || "",
                    discountPrice: car.discountPrice?.toString() || "",
                    condition: car.condition || "New",
                    mileage: car.mileage?.toString() || "",
                    type: car.type || "SUV",
                    transmission: car.transmission || "Automatic",
                    fuel: car.fuel || "Petrol",
                    engine: car.engine || "",
                    horsepower: car.horsepower?.toString() || "",
                    seats: car.seats || 5,
                    stock: car.stock || 0,
                    status: car.status || "available",
                    description: car.description || "",
                    introVideoUrl: car.introVideoUrl || "",
                });

                if (car.images && car.images.length > 0) {
                    setImageUrls(car.images);
                } else {
                    setImageUrls([""]);
                }
            } else {
                alert("Không tìm thấy dữ liệu xe này.");
                router.push("/admin/cars");
            }
        } catch (error) {
            console.error("Fetch Car Error", error);
            alert("Lỗi kết nối máy chủ.");
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImageChange = (url: string) => {
        setImageUrls(prev => [...prev, url]);
    };

    const removeImageUrl = (urlToRemove: string) => {
        setImageUrls(prev => prev.filter(url => url !== urlToRemove));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const validImages = imageUrls.filter(url => url.trim() !== "");

            const payload = {
                ...form,
                price: Number(form.price),
                discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
                year: Number(form.year),
                mileage: form.condition === "Used" ? Number(form.mileage) : 0,
                horsepower: form.horsepower ? Number(form.horsepower) : undefined,
                seats: Number(form.seats),
                stock: Number(form.stock),
                images: validImages,
                introVideoUrl: form.introVideoUrl?.trim() || undefined,
            };

            const res = await fetch(`/api/admin/cars/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                alert("Cập nhật xe thành công!");
                router.push("/admin/cars");
                router.refresh();
            } else {
                const data = await res.json();
                alert(`Lỗi: ${data.message || "Không thể cập nhật xe"}`);
            }
        } catch (error) {
            console.error("Error updating car", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Cập nhật thông tin xe" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/admin/cars" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    {fetching ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl mb-4" />
                            <p className="text-neutral-500 text-sm">Đang tải dữ liệu cấu hình xe...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                            {/* Section 1: Basic Info */}
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông tin cơ bản</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tên xe / Tiêu đề *</label>
                                        <input required name="name" value={form.name} onChange={handleChange} placeholder="Ví dụ: Mercedes-Benz S450 2024" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Hãng xe *</label>
                                            <input required name="brand" value={form.brand} onChange={handleChange} placeholder="Mercedes-Benz" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Năm SX *</label>
                                            <input required type="number" name="year" value={form.year} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Mã dòng xe (Model) *</label>
                                        <input required name="model" value={form.model} onChange={handleChange} placeholder="S-Class, C300..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Kiểu dáng (Type) *</label>
                                        <select required name="type" value={form.type} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                            <option value="SUV">SUV/Crossover</option>
                                            <option value="Sedan">Sedan</option>
                                            <option value="Hatchback">Hatchback</option>
                                            <option value="Pickup">Bán tải (Pickup)</option>
                                            <option value="Coupe">Coupe</option>
                                            <option value="Convertible">Mui trần (Convertible)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Pricing & Status */}
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Định giá & Phân loại</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giá niêm yết (VNĐ) *</label>
                                        <input required type="number" name="price" value={form.price} onChange={handleChange} placeholder="Ví dụ: 3500000000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giá ưu đãi (Bỏ trống nếu không giảm)</label>
                                        <input type="number" name="discountPrice" value={form.discountPrice} onChange={handleChange} placeholder="Ví dụ: 3200000000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tình trạng *</label>
                                            <select required name="condition" value={form.condition} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="New">Xe Mới (New)</option>
                                                <option value="Used">Xe Cũ (Used)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Odo (Số KM)</label>
                                            <input type="number" name="mileage" value={form.mileage} onChange={handleChange} disabled={form.condition === "New"} placeholder="VD: 15000" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 disabled:bg-neutral-100 disabled:text-neutral-400" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Số tồn kho *</label>
                                            <input required type="number" name="stock" value={form.stock} onChange={handleChange} min="0" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Hiển thị *</label>
                                            <select required name="status" value={form.status} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                                <option value="available">Sẵn sàng (Đang bán)</option>
                                                <option value="reserved">Đã cọc chờ giao</option>
                                                <option value="sold">Đã bán (Ẩn trên Web)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Technical Specs */}
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông số kỹ thuật</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Hộp số *</label>
                                        <select required name="transmission" value={form.transmission} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                            <option value="Automatic">Tự động (AT)</option>
                                            <option value="Manual">Số sàn (MT)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Nhiên liệu *</label>
                                        <select required name="fuel" value={form.fuel} onChange={handleChange} className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400">
                                            <option value="Petrol">Xăng</option>
                                            <option value="Diesel">Dầu (Diesel)</option>
                                            <option value="Hybrid">Cắm sạc (Hybrid)</option>
                                            <option value="Electric">Chạy điện thuần (EV)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Số chỗ ngồi *</label>
                                        <input required type="number" name="seats" value={form.seats} onChange={handleChange} min="2" max="50" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Động cơ</label>
                                        <input name="engine" value={form.engine} onChange={handleChange} placeholder="Ví dụ: V6 3.0L Twin-Turbo" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Mã lực (HP)</label>
                                        <input type="number" name="horsepower" value={form.horsepower} onChange={handleChange} placeholder="350" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Section 4: Media & Content */}
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Hình ảnh & Mô tả</h3>
                                <div className="space-y-4 mb-4">
                                    <label className="text-xs font-semibold text-neutral-600 block mb-2">Hình ảnh ứng dụng (Upload qua Cloudinary)</label>
                                    <ImageUpload
                                        value={imageUrls.filter(url => url.trim() !== "")}
                                        onChange={(url) => handleImageChange(url)}
                                        onRemove={(url) => removeImageUrl(url)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-[2fr,3fr] gap-4 mt-2">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">
                                            URL video demo (tùy chọn)
                                        </label>
                                        <input
                                            name="introVideoUrl"
                                            value={form.introVideoUrl || ""}
                                            onChange={handleChange}
                                            placeholder="VD: https://.../s-class-intro.mp4 hoặc link Cloudinary"
                                            className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400"
                                        />
                                        <p className="text-[11px] text-neutral-500 mt-1">
                                            Nếu có, video này sẽ hiển thị đầu trang chi tiết xe như một đoạn intro.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Mô tả bài viết</label>
                                    <textarea name="description" value={form.description} onChange={handleChange} rows={6} placeholder="Nhập mô tả chi tiết nội dung, options xe..." className="w-full px-4 py-2 resize-none border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                </div>
                            </div>

                            {/* Form Submit */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                                <Link href="/admin/cars" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
                                    Hủy bỏ
                                </Link>
                                <button disabled={loading} type="submit" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl text-sm transition-colors shadow-sm disabled:opacity-70">
                                    {loading ? <FaSpinner className="animate-spin" /> : <FaSave />}
                                    Lưu thay đổi
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
