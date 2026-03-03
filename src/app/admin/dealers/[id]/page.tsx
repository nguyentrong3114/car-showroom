"use client";

import { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import { FaArrowLeft, FaSave, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function EditDealerPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [form, setForm] = useState({
        name: "",
        address: "",
        city: "",
        phone: "",
        email: "",
        workingHours: "",
        mapsUrl: "",
        isActive: true,
    });

    useEffect(() => {
        if (!id) return;
        fetchDealerDetail();
    }, [id]);

    const fetchDealerDetail = async () => {
        try {
            setFetching(true);
            const res = await fetch(`/api/admin/dealers/${id}`);
            if (res.ok) {
                const json = await res.json();
                const dealer = json.data;
                setForm({
                    name: dealer.name || "",
                    address: dealer.address || "",
                    city: dealer.city || "",
                    phone: dealer.phone || "",
                    email: dealer.email || "",
                    workingHours: dealer.workingHours || "08:00 - 18:00",
                    mapsUrl: dealer.mapsUrl || "",
                    isActive: dealer.isActive,
                });
            } else {
                alert("Không tìm thấy dữ liệu đại lý này.");
                router.push("/admin/dealers");
            }
        } catch (error) {
            console.error("Fetch Dealer Error:", error);
            alert("Lỗi kết nối máy chủ");
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            setForm({ ...form, [name]: (e.target as HTMLInputElement).checked });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(`/api/admin/dealers/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                alert("Đã cập nhật đại lý phân phối!");
                router.push("/admin/dealers");
                router.refresh();
            } else {
                const data = await res.json();
                alert(`Lỗi: ${data.message || "Không thể cập nhật"}`);
            }
        } catch (error) {
            console.error("Error updating dealer", error);
            alert("Lỗi kết nối tới máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-neutral-50 overflow-hidden">
            <AdminHeader title="Cập nhật thông tin Đại Lý" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-3xl mx-auto">
                    <Link href="/admin/dealers" className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6 text-sm font-medium w-fit">
                        <FaArrowLeft /> Quay lại danh sách
                    </Link>

                    {fetching ? (
                        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 flex flex-col items-center justify-center">
                            <FaSpinner className="animate-spin text-red-500 text-3xl mb-4" />
                            <p className="text-neutral-500 text-sm">Đang tải biểu mẫu đại lý...</p>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-neutral-800 mb-4 border-b pb-2">Thông tin Liên hệ Đại Lý</h3>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Tên Showroom / Đại lý *</label>
                                            <input required name="name" value={form.name} onChange={handleChange} placeholder="VD: Mercedes-Benz Haxaco Láng Hạ" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Thành phố / Tỉnh *</label>
                                            <input required name="city" value={form.city} onChange={handleChange} placeholder="VD: Hà Nội" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Địa chỉ chi tiết *</label>
                                        <input required name="address" value={form.address} onChange={handleChange} placeholder="VD: Số 46 Láng Hạ, Đống Đa..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Số điện thoại *</label>
                                            <input required name="phone" value={form.phone} onChange={handleChange} placeholder="VD: 0988..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Email LH</label>
                                            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="admin@dealer.com" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Giờ mở cửa</label>
                                            <input name="workingHours" value={form.workingHours} onChange={handleChange} placeholder="08:00 - 18:00" className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-600 mb-1.5 block">Link Embed Google Maps (MapsUrl)</label>
                                        <input name="mapsUrl" value={form.mapsUrl} onChange={handleChange} placeholder="https://www.google.com/maps/embed?pb=..." className="w-full px-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 font-mono" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="isActive" name="isActive" checked={form.isActive} onChange={handleChange} className="w-4 h-4 text-red-600 rounded border-neutral-300 focus:ring-red-500" />
                                <label htmlFor="isActive" className="text-sm font-semibold text-neutral-700">Đại lý đang hoạt động</label>
                            </div>

                            {/* Form Submit */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                                <Link href="/admin/dealers" className="px-6 py-2.5 rounded-xl font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors text-sm">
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
