 "use client";

import { useEffect, useMemo, useState } from "react";
import AdminHeader from "./components/AdminHeader";
import { FaCar, FaUsers, FaCalendarCheck, FaGift } from "react-icons/fa";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
} from "recharts";

type OrderStatus = "PENDING" | "CONFIRMED" | "PROCESSING" | "COMPLETED" | "CANCELLED";

type DashboardOrder = {
    id: string;
    orderNumber?: string;
    customerName?: string;
    status: OrderStatus;
    totalAmount: number;
    createdAt: string;
};

type DashboardTestDrive = {
    id: string;
    fullName: string;
    carName: string;
    preferredDate: string;
    timeSlot?: string;
};

type RevenueByMonth = { month: string; year: number; revenue: number; count: number };
type OrdersByStatusItem = { status: string; label: string; count: number };

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444"];

const ORDER_STATUS_STYLE: Record<OrderStatus, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    CONFIRMED: "bg-blue-100 text-blue-700",
    PROCESSING: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-600",
};

const TEST_STATUS_STYLE: Record<"Sắp tới" | "Đã qua", string> = {
    "Sắp tới": "bg-violet-100 text-violet-700",
    "Đã qua": "bg-neutral-100 text-neutral-500",
};

export default function AdminDashboard() {
    const [totalCars, setTotalCars] = useState<number | null>(null);
    const [totalUsers, setTotalUsers] = useState<number | null>(null);
    const [totalOrders, setTotalOrders] = useState<number | null>(null);
    const [monthRevenue, setMonthRevenue] = useState<number | null>(null);
    const [recentOrders, setRecentOrders] = useState<DashboardOrder[]>([]);
    const [testDrives, setTestDrives] = useState<DashboardTestDrive[]>([]);
    const [revenueByMonth, setRevenueByMonth] = useState<RevenueByMonth[]>([]);
    const [ordersByStatus, setOrdersByStatus] = useState<OrdersByStatusItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [carsRes, usersRes, ordersRes, testRes, statsRes] = await Promise.all([
                    fetch("/api/cars?page=1&limit=1"),
                    fetch("/api/admin/users"),
                    fetch("/api/admin/orders?page=1&limit=5"),
                    fetch("/api/test-drive"),
                    fetch("/api/admin/stats"),
                ]);

                // Cars
                const carsJson = await carsRes.json().catch(() => ({}));
                setTotalCars(carsJson?.meta?.total ?? (carsJson?.data?.length ?? null));

                // Users
                const usersJson = await usersRes.json().catch(() => ({}));
                if (Array.isArray(usersJson?.data)) setTotalUsers(usersJson.data.length);

                // Orders
                const ordersJson = await ordersRes.json().catch(() => ({}));
                if (Array.isArray(ordersJson?.data)) {
                    const list = ordersJson.data as DashboardOrder[];
                    setRecentOrders(list);
                    const total = ordersJson?.meta?.total ?? list.length;
                    setTotalOrders(total);

                    const now = new Date();
                    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const monthTotal = list
                        .filter((o) => new Date(o.createdAt) >= startOfMonth)
                        .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
                    setMonthRevenue(monthTotal || null);
                }

                // Test drives
                const testJson = await testRes.json().catch(() => ({}));
                if (Array.isArray(testJson?.data)) {
                    setTestDrives(testJson.data as DashboardTestDrive[]);
                }

                // Stats for charts
                const statsJson = await statsRes.json().catch(() => ({}));
                if (statsJson?.data) {
                    if (Array.isArray(statsJson.data.revenueByMonth)) {
                        setRevenueByMonth(statsJson.data.revenueByMonth);
                    }
                    if (Array.isArray(statsJson.data.ordersByStatus)) {
                        setOrdersByStatus(statsJson.data.ordersByStatus);
                    }
                }
            } catch (e) {
                console.error("[AdminDashboard] fetch error", e);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, []);

    const upcomingTestDrives = useMemo(() => {
        if (!testDrives.length) return [];
        const today = new Date();
        return testDrives
            .map((td) => {
                const date = new Date(td.preferredDate);
                const status = date >= today ? "Sắp tới" : "Đã qua";
                return { ...td, date, status };
            })
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 3);
    }, [testDrives]);

    const stats = [
        {
            label: "Tổng số xe",
            value: totalCars != null ? totalCars.toLocaleString("vi-VN") : "—",
            icon: <FaCar />,
            color: "bg-blue-500",
        },
        {
            label: "Người dùng",
            value: totalUsers != null ? totalUsers.toLocaleString("vi-VN") : "—",
            icon: <FaUsers />,
            color: "bg-violet-500",
        },
        {
            label: "Đơn đặt xe",
            value: totalOrders != null ? totalOrders.toLocaleString("vi-VN") : "—",
            icon: <FaCalendarCheck />,
            color: "bg-green-500",
        },
        {
            label: "Doanh thu tháng",
            value:
                monthRevenue != null
                    ? new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(
                          monthRevenue
                      )
                    : "—",
            icon: <FaGift />,
            color: "bg-red-500",
        },
    ];

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <AdminHeader title="Dashboard" />

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="bg-white rounded-2xl p-5 border border-neutral-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-white text-base`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                            <p className="text-xs text-neutral-400 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden p-6">
                        <h2 className="font-bold text-neutral-900 mb-4">Doanh thu 6 tháng gần nhất</h2>
                        <div className="h-64">
                            {revenueByMonth.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueByMonth} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                                                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                                        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} />
                                        <Tooltip
                                            formatter={(value: number | undefined) => [
                                                value != null ? new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value) : "—",
                                                "Doanh thu",
                                            ]}
                                            labelFormatter={(label) => `Tháng ${label}`}
                                        />
                                        <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revenueGradient)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-neutral-400 text-sm">Chưa có dữ liệu</div>
                            )}
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden p-6">
                        <h2 className="font-bold text-neutral-900 mb-4">Đơn hàng theo trạng thái</h2>
                        <div className="h-64">
                            {ordersByStatus.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={ordersByStatus} layout="vertical" margin={{ top: 8, right: 24, left: 80, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                        <XAxis type="number" tick={{ fontSize: 11 }} />
                                        <YAxis type="category" dataKey="label" tick={{ fontSize: 11 }} width={72} />
                                        <Tooltip formatter={(value: number | undefined) => [value ?? 0, "Số đơn"]} />
                                        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                                            {ordersByStatus.map((_, i) => (
                                                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-neutral-400 text-sm">Chưa có dữ liệu</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent orders */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
                            <h2 className="font-bold text-neutral-900">Đơn đặt xe gần đây</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-neutral-100">
                                        <th className="text-left px-6 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide">Mã đơn</th>
                                        <th className="text-left px-6 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide">Khách hàng</th>
                                        <th className="text-left px-6 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide">Trạng thái</th>
                                        <th className="text-right px-6 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide hidden lg:table-cell">
                                            Giá trị
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order) => {
                                        const dateStr = order.createdAt
                                            ? new Date(order.createdAt).toLocaleDateString("vi-VN")
                                            : "";
                                        const priceStr = new Intl.NumberFormat("vi-VN").format(order.totalAmount || 0) + " ₫";
                                        const code = order.orderNumber || order.id;
                                        return (
                                            <tr
                                                key={order.id}
                                                className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors"
                                            >
                                                <td className="px-6 py-3.5 font-mono text-xs text-neutral-500">{code}</td>
                                                <td className="px-6 py-3.5">
                                                    <p className="font-semibold text-neutral-800 text-xs">
                                                        {order.customerName || "—"}
                                                    </p>
                                                    <p className="text-neutral-400 text-[10px]">{dateStr}</p>
                                                </td>
                                                <td className="px-6 py-3.5">
                                                    <span
                                                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                                            ORDER_STATUS_STYLE[order.status] || "bg-neutral-100 text-neutral-500"
                                                        }`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3.5 text-xs text-right font-semibold text-neutral-700 hidden lg:table-cell">
                                                    {priceStr}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {!loading && recentOrders.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-10 text-center text-neutral-400 text-sm">
                                                Chưa có đơn đặt xe nào.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Upcoming test drives */}
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
                            <h2 className="font-bold text-neutral-900">Lịch lái thử</h2>
                        </div>
                        <div className="divide-y divide-neutral-50">
                            {upcomingTestDrives.map((td) => {
                                const dateStr = td.date.toLocaleDateString("vi-VN");
                                const statusLabel = td.status as "Sắp tới" | "Đã qua";
                                return (
                                    <div key={td.id} className="px-6 py-4 hover:bg-neutral-50 transition-colors">
                                        <div className="flex items-start justify-between mb-1">
                                            <p className="font-semibold text-neutral-800 text-xs">{td.fullName}</p>
                                            <span
                                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                                    TEST_STATUS_STYLE[statusLabel]
                                                }`}
                                            >
                                                {statusLabel}
                                            </span>
                                        </div>
                                        <p className="text-xs text-neutral-500">{td.carName}</p>
                                        <p className="text-[10px] text-neutral-400 mt-1">
                                            {dateStr}
                                            {td.timeSlot ? ` • ${td.timeSlot}` : ""}
                                        </p>
                                    </div>
                                );
                            })}
                            {!loading && upcomingTestDrives.length === 0 && (
                                <div className="px-6 py-10 text-center text-neutral-400 text-sm">
                                    Chưa có lịch lái thử nào.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
