"use client";

import { FaBell, FaSearch, FaMoon } from "react-icons/fa";

export default function AdminHeader({ title }: { title: string }) {
    return (
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6 shrink-0">
            <h1 className="text-lg font-bold text-neutral-900">{title}</h1>
            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="hidden md:flex items-center gap-2 bg-neutral-100 rounded-xl px-3 py-2">
                    <FaSearch className="text-neutral-400 text-xs" />
                    <input placeholder="Tìm kiếm..." className="bg-transparent text-sm outline-none text-neutral-700 placeholder:text-neutral-400 w-40" />
                </div>
                {/* Bell */}
                <button className="relative w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-500 hover:bg-neutral-200 transition-colors">
                    <FaBell className="text-sm" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                {/* Avatar */}
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
                    AD
                </div>
            </div>
        </header>
    );
}
