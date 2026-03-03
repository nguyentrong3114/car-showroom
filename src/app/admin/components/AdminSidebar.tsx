"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    FaTachometerAlt, FaCar, FaNewspaper, FaGift, FaUsers,
    FaCalendarCheck, FaWrench, FaChevronRight, FaBars, FaTimes,
    FaSignOutAlt, FaBell, FaShieldAlt,
} from "react-icons/fa";
import { useState } from "react";

const NAV_GROUPS = [
    {
        label: "Tổng quan",
        items: [
            { href: "/admin", label: "Dashboard", icon: <FaTachometerAlt /> },
        ],
    },
    {
        label: "Nội dung xe",
        items: [
            { href: "/admin/cars", label: "Quản lý xe", icon: <FaCar /> },
            { href: "/admin/brands", label: "Thương hiệu", icon: <FaShieldAlt /> },
            { href: "/admin/accessories", label: "Phụ kiện", icon: <FaWrench /> },
            { href: "/admin/dealers", label: "Hệ thống Đại lý", icon: <FaTachometerAlt /> },
        ],
    },
    {
        label: "Marketing",
        items: [
            { href: "/admin/news", label: "Tin tức & Sự kiện", icon: <FaNewspaper /> },
            { href: "/admin/promotions", label: "Khuyến mãi", icon: <FaGift /> },
        ],
    },
    {
        label: "Khách hàng",
        items: [
            { href: "/admin/users", label: "Người dùng", icon: <FaUsers /> },
            { href: "/admin/orders", label: "Đơn đặt xe", icon: <FaCalendarCheck /> },
            { href: "/admin/test-drives", label: "Lịch lái thử", icon: <FaCar /> },
            { href: "/admin/service-bookings", label: "Lịch bảo dưỡng", icon: <FaWrench /> },
            { href: "/admin/contacts", label: "Liên hệ", icon: <FaBell /> },
        ],
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(true);

    return (
        <>
            {/* Mobile overlay */}
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="fixed top-4 left-4 z-50 lg:hidden w-9 h-9 rounded-lg flex items-center justify-center shadow-lg"
                >
                    <FaBars />
                </button>
            )}

            <aside className={`fixed top-0 left-0 z-40 h-full  border-r border-white/5 flex flex-col transition-all duration-300 ${open ? "w-60" : "w-0 overflow-hidden"} lg:w-60 lg:static lg:h-screen`}>
                {/* Logo */}
                <div className="flex items-center justify-between px-5 py-5 border-b border-white/5 shrink-0">
                    <div className="flex items-center gap-2.5">
                        <Image
                            src="/logo/logo.jpeg"
                            alt="Global Auto Showroom Admin"
                            width={120}
                            height={36}
                            className="h-8 w-auto rounded-sm shadow-sm bg-white/5"
                        />
                    </div>
                    <button onClick={() => setOpen(false)} className="text-neutral-500  lg:hidden">
                        <FaTimes className="text-sm" />
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label} className="mb-5">
                            <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-[0.15em] px-3 mb-1.5">{group.label}</p>
                            {group.items.map((item) => {
                                const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 group ${active
                                            ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                                            : "text-neutral-400 hover:text-red-600 hover:bg-red-50/5"
                                            }`}
                                    >
                                        <span className={`text-base ${active ? "text-white" : "text-red-500 group-hover:text-red-600"}`}>
                                            {item.icon}
                                        </span>
                                        {item.label}
                                        {active && <FaChevronRight className="ml-auto text-[10px] opacity-60" />}
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="p-3 border-t border-white/5 shrink-0">
                    <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
                        <div className="w-8 h-8 rounded-full bg-linear-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            AD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-semibold truncate">Admin</p>
                            <p className="text-neutral-500 text-[10px] truncate">admin@carshowroom.vn</p>
                        </div>
                    </div>
                    <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-all text-sm">
                        <FaSignOutAlt className="text-base" /> Về trang chủ
                    </Link>
                </div>
            </aside>
        </>
    );
}
