"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FaSpinner, FaReceipt, FaTimes, FaArrowRight } from "react-icons/fa";

type OrderStatus = "PENDING" | "CONFIRMED" | "PROCESSING" | "COMPLETED" | "CANCELLED";

type Order = {
  id: string;
  orderNumber: string;
  items: { carId: string; price: number; quantity: number }[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  PROCESSING: "Đang xử lý",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã hủy",
};

const STATUS_STYLE: Record<OrderStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-600",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const total = useMemo(() => orders.length, [orders]);

  useEffect(() => {
    fetch("/api/orders")
      .then(async (res) => {
        if (res.status === 401) {
          setUnauth(true);
          return null;
        }
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json?.success === false) {
          setError(json?.error || json?.message || "Không thể tải đơn hàng.");
          return null;
        }
        return json?.data as Order[] | undefined;
      })
      .then((data) => {
        if (data) setOrders(data);
      })
      .catch((e) => {
        console.error(e);
        setError("Lỗi kết nối máy chủ.");
      })
      .finally(() => setLoading(false));
  }, []);

  const cancelOrder = async (id: string) => {
    if (!confirm("Bạn chắc chắn muốn hủy đơn này?")) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, { method: "PATCH" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.success === false) {
        alert(json?.error || json?.message || "Không thể hủy đơn.");
        return;
      }
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "CANCELLED" } : o)));
    } catch (e) {
      console.error(e);
      alert("Lỗi kết nối máy chủ.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="bg-linear-to-r from-neutral-900 via-red-950 to-neutral-900 text-white py-14">
          <div className="container mx-auto px-6 max-w-6xl">
            <p className="text-xs font-semibold tracking-[0.3em] text-red-400 uppercase mb-3">Tài khoản</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Đơn của tôi</h1>
            <p className="text-neutral-400 text-sm">Theo dõi trạng thái đơn đặt xe và lịch sử giao dịch.</p>
          </div>
        </div>

        <div className="container mx-auto px-6 py-10 max-w-6xl">
          {loading ? (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-12 flex items-center justify-center text-neutral-500">
              <FaSpinner className="animate-spin mr-2" /> Đang tải...
            </div>
          ) : unauth ? (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-12 text-center">
              <FaReceipt className="mx-auto text-4xl mb-3 text-neutral-300" />
              <p className="text-neutral-700 font-semibold mb-2">Bạn cần đăng nhập để xem đơn hàng.</p>
              <Link href="/login" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
                Đăng nhập <FaArrowRight className="text-xs" />
              </Link>
            </div>
          ) : error ? (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-12 text-center text-red-600 font-semibold">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-12 text-center">
              <FaReceipt className="mx-auto text-4xl mb-3 text-neutral-300" />
              <p className="text-neutral-700 font-semibold mb-2">Bạn chưa có đơn nào.</p>
              <Link href="/cars" className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
                Xem xe <FaArrowRight className="text-xs" />
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
                <p className="text-sm font-semibold text-neutral-800">Tổng đơn: {total}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50 border-b border-neutral-200">
                    <tr>
                      {["Mã đơn", "Ngày tạo", "Số SP", "Giá trị", "Trạng thái", "Hành động"].map((h) => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wide whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => {
                      const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleDateString("vi-VN") : "—";
                      const priceStr = new Intl.NumberFormat("vi-VN").format(o.totalAmount) + " ₫";
                      const count = o.items?.reduce((s, it) => s + (it.quantity || 0), 0) || 0;
                      return (
                        <tr key={o.id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                          <td className="px-6 py-4 font-mono text-xs text-neutral-600">{o.orderNumber || o.id}</td>
                          <td className="px-6 py-4 text-xs text-neutral-500">{dateStr}</td>
                          <td className="px-6 py-4 text-xs font-semibold text-neutral-700">{count}</td>
                          <td className="px-6 py-4 text-xs font-semibold text-neutral-900">{priceStr}</td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[o.status]}`}>
                              {STATUS_LABEL[o.status]}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {o.status === "PENDING" ? (
                              <button
                                onClick={() => cancelOrder(o.id)}
                                disabled={busyId === o.id}
                                className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-xl disabled:opacity-70"
                              >
                                <FaTimes className="text-[10px]" /> {busyId === o.id ? "Đang hủy..." : "Hủy đơn"}
                              </button>
                            ) : (
                              <span className="text-xs text-neutral-400">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

