"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  FaCar,
  FaSearch,
  FaTimes,
  FaChevronDown,
  FaChevronRight,
  FaShieldAlt,
  FaGift,
  FaRoad,
  FaMapMarkerAlt,
  FaWrench,
  FaCogs,
  FaExchangeAlt,
  FaNewspaper,
} from "react-icons/fa";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoPersonOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { FaGlobe } from "react-icons/fa";

/* ──────────────────────────────────────────────
   DATA
   ────────────────────────────────────────────── */

const utilityLinks = [
  { label: "My Showroom", href: "#" },
  { label: "Tư vấn doanh nghiệp", href: "#" },
  { label: "Câu hỏi thường gặp", href: "#" },
  { label: "Liên hệ", href: "#contact" },
  { label: "Tuyển dụng", href: "#" },
  { label: "Khảo sát khách hàng", href: "#" },
];

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  megaMenu?: {
    title: string;
    description?: string;
    columns: {
      heading: string;
      links: { label: string; href: string; description?: string }[];
    }[];
  };
}

const mainNavLinks: NavItem[] = [
  {
    label: "Xe Sang",
    href: "/cars?type=sedan",
    active: true,
    megaMenu: {
      title: "Dòng Xe Sang Trọng",
      description: "Khám phá bộ sưu tập xe sang hàng đầu thế giới",
      columns: [
        {
          heading: "Sedan",
          links: [
            { label: "Mercedes-Benz S-Class", href: "/cars?brand=mercedes-benz&model=s-class", description: "Từ 3.5 tỷ VNĐ" },
            { label: "BMW 7 Series", href: "/cars?brand=bmw&model=7-series", description: "Từ 3.2 tỷ VNĐ" },
            { label: "Audi A8", href: "/cars?brand=audi&model=a8", description: "Từ 3.0 tỷ VNĐ" },
            { label: "Lexus LS", href: "/cars?brand=lexus&model=ls", description: "Từ 2.8 tỷ VNĐ" },
          ],
        },
        {
          heading: "Coupe & Sport",
          links: [
            { label: "Porsche Panamera", href: "/cars?brand=porsche&model=panamera", description: "Từ 4.5 tỷ VNĐ" },
            { label: "Mercedes-AMG GT", href: "/cars?brand=mercedes-benz&model=amg-gt", description: "Từ 5.0 tỷ VNĐ" },
            { label: "BMW M8", href: "/cars?brand=bmw&model=m8", description: "Từ 4.8 tỷ VNĐ" },
            { label: "Audi RS e-tron GT", href: "/cars?brand=audi&model=rs-etron-gt", description: "Từ 5.2 tỷ VNĐ" },
          ],
        },
        {
          heading: "Convertible",
          links: [
            { label: "Porsche 911 Cabriolet", href: "/cars?brand=porsche&model=911-cabriolet", description: "Từ 7.5 tỷ VNĐ" },
            { label: "BMW Z4", href: "/cars?brand=bmw&model=z4", description: "Từ 3.3 tỷ VNĐ" },
            { label: "Mercedes-Benz SL", href: "/cars?brand=mercedes-benz&model=sl", description: "Từ 6.8 tỷ VNĐ" },
          ],
        },
      ],
    },
  },
  {
    label: "Xe SUV",
    href: "/cars?type=suv",
    megaMenu: {
      title: "Dòng Xe SUV",
      description: "Sức mạnh và sự sang trọng trên mọi cung đường",
      columns: [
        {
          heading: "SUV Cỡ Lớn",
          links: [
            { label: "Mercedes-Benz GLS", href: "/cars?brand=mercedes-benz&model=gls", description: "Từ 4.9 tỷ VNĐ" },
            { label: "BMW X7", href: "/cars?brand=bmw&model=x7", description: "Từ 4.5 tỷ VNĐ" },
            { label: "Range Rover", href: "/cars?brand=range-rover", description: "Từ 6.0 tỷ VNĐ" },
          ],
        },
        {
          heading: "SUV Cỡ Trung",
          links: [
            { label: "Porsche Cayenne", href: "/cars?brand=porsche&model=cayenne", description: "Từ 4.0 tỷ VNĐ" },
            { label: "Mercedes-Benz GLE", href: "/cars?brand=mercedes-benz&model=gle", description: "Từ 3.5 tỷ VNĐ" },
            { label: "BMW X5", href: "/cars?brand=bmw&model=x5", description: "Từ 3.6 tỷ VNĐ" },
            { label: "Audi Q7", href: "/cars?brand=audi&model=q7", description: "Từ 3.3 tỷ VNĐ" },
          ],
        },
        {
          heading: "SUV Coupe",
          links: [
            { label: "Mercedes-Benz GLE Coupe", href: "/cars?brand=mercedes-benz&model=gle-coupe", description: "Từ 3.8 tỷ VNĐ" },
            { label: "BMW X6", href: "/cars?brand=bmw&model=x6", description: "Từ 3.9 tỷ VNĐ" },
            { label: "Porsche Cayenne Coupe", href: "/cars?brand=porsche&model=cayenne-coupe", description: "Từ 4.5 tỷ VNĐ" },
          ],
        },
      ],
    },
  },
  { label: "Về Chúng Tôi", href: "/about" },
  { label: "Tin Tức & Sự Kiện", href: "/news" },
  { label: "Trải Nghiệm Lái", href: "/test-drive" },
];

interface SubNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  dropdown?: { label: string; href: string }[];
}

const subNavLinks: SubNavItem[] = [
  { label: "Sản phẩm", href: "/cars", icon: <FaCar className="text-[10px]" /> },
  { label: "Bảo hiểm xe", href: "/insurance", icon: <FaShieldAlt className="text-[10px]" /> },
  { label: "Khuyến mãi", href: "/promotions", icon: <FaGift className="text-[10px]" /> },
  { label: "Lái thử xe", href: "/test-drive", icon: <FaRoad className="text-[10px]" /> },
  { label: "Đại lý", href: "/dealers", icon: <FaMapMarkerAlt className="text-[10px]" /> },
  {
    label: "Dịch vụ sau bán hàng",
    href: "/services",
    icon: <FaWrench className="text-[10px]" />,
    dropdown: [
      { label: "Bảo dưỡng định kỳ", href: "/services/maintenance" },
      { label: "Sửa chữa & thay thế", href: "/services/repair" },
      { label: "Đặt lịch hẹn dịch vụ", href: "/services/booking" },
      { label: "Chương trình chăm sóc xe", href: "/services/care-program" },
    ],
  },
  {
    label: "Phụ tùng và Phụ kiện",
    href: "/accessories",
    icon: <FaCogs className="text-[10px]" />,
    dropdown: [
      { label: "Phụ tùng chính hãng", href: "/accessories/parts" },
      { label: "Phụ kiện ngoại thất", href: "/accessories/exterior" },
      { label: "Phụ kiện nội thất", href: "/accessories/interior" },
      { label: "Gói phụ kiện ưu đãi", href: "/accessories/packages" },
    ],
  },
  { label: "Xe qua sử dụng", href: "/used-cars", icon: <FaExchangeAlt className="text-[10px]" /> },
  { label: "Tin tức", href: "/news", icon: <FaNewspaper className="text-[10px]" /> },
];

/* ──────────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────────── */

export default function Header() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [activeSubDrop, setActiveSubDrop] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const megaTimeout = useRef<NodeJS.Timeout | null>(null);
  const subDropTimeout = useRef<NodeJS.Timeout | null>(null);

  // Focus search input when opening
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close mega menu with delay
  const handleMegaEnter = (label: string) => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setActiveMega(label);
  };
  const handleMegaLeave = () => {
    megaTimeout.current = setTimeout(() => setActiveMega(null), 200);
  };

  // Close sub dropdown with delay
  const handleSubEnter = (label: string) => {
    if (subDropTimeout.current) clearTimeout(subDropTimeout.current);
    setActiveSubDrop(label);
  };
  const handleSubLeave = () => {
    subDropTimeout.current = setTimeout(() => setActiveSubDrop(null), 150);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-sm">
        {/* ═══ TOP UTILITY BAR ═══ */}
        <div className="bg-white border-b border-neutral-200 hidden lg:block">
          <div className="container mx-auto px-6 flex items-center justify-between h-10">
            {/* Logo + Tagline */}
            <div className="flex items-center gap-3">
              <a href="#home" className="flex items-center gap-2.5 group">
                <Image
                  src="/logo/logo.jpeg"
                  alt="Global Auto Showroom"
                  width={140}
                  height={40}
                  className="h-8 w-auto rounded-sm shadow-sm transition-transform group-hover:scale-105"
                  priority
                />
              </a>
              <Separator orientation="vertical" className="h-4! bg-neutral-300" />
              <span className="text-[11px] text-neutral-500 tracking-wide italic">
                Đẳng cấp dẫn lối thành công
              </span>
            </div>

            {/* Utility Links */}
            <div className="flex items-center">
              {utilityLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] text-neutral-500 hover:text-neutral-800 transition-colors px-2 py-1 hover:underline underline-offset-2"
                >
                  {link.label}
                  {idx < utilityLinks.length - 1 && (
                    <span className="ml-2 text-neutral-300">|</span>
                  )}
                </a>
              ))}
              <button
                onClick={() => setSearchOpen(true)}
                className="ml-2 p-1.5 text-neutral-500 hover:text-neutral-800 transition-colors rounded hover:bg-neutral-100"
                aria-label="Tìm kiếm"
              >
                <FaSearch className="text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* ═══ MAIN NAVIGATION BAR (RED) ═══ */}
        <div className="bg-linear-to-r from-red-700 via-red-600 to-red-700 text-white relative">
          <div className="container mx-auto px-6 flex items-center justify-between h-11">
            {/* Mobile Logo */}
            <a href="#home" className="flex lg:hidden items-center gap-2 group">
              <Image
                src="/logo/logo.jpeg"
                alt="Global Auto Showroom"
                width={120}
                height={36}
                className="h-8 w-auto rounded-sm shadow-sm transition-transform group-hover:scale-105"
              />
            </a>

            {/* Main Nav Links + Mega Menu */}
            <nav className="hidden lg:flex items-center h-full">
              {mainNavLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative h-11 flex items-center"
                  onMouseEnter={() =>
                    link.megaMenu && handleMegaEnter(link.label)
                  }
                  onMouseLeave={() => link.megaMenu && handleMegaLeave()}
                >
                  <a
                    href={link.href}
                    className={`flex items-center gap-1 px-4 h-full text-[13px] font-semibold tracking-wide transition-all relative
                      ${link.active
                        ? "bg-white/15 text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                      }
                      ${activeMega === link.label ? "bg-white/20 text-white" : ""}
                    `}
                  >
                    {link.label}
                    {link.megaMenu && (
                      <FaChevronDown
                        className={`text-[8px] ml-0.5 transition-transform duration-200 ${activeMega === link.label ? "rotate-180" : ""
                          }`}
                      />
                    )}
                    {link.active && (
                      <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-white rounded-full" />
                    )}
                  </a>

                  {/* Mega Menu Dropdown */}
                  {link.megaMenu && activeMega === link.label && (
                    <div
                      className="absolute top-full left-0 min-w-[680px] bg-white text-neutral-800 rounded-b-lg shadow-2xl border border-neutral-200 border-t-0 z-50 animate-in fade-in slide-in-from-top-1 duration-200"
                      onMouseEnter={() => handleMegaEnter(link.label)}
                      onMouseLeave={handleMegaLeave}
                    >
                      {/* Mega header */}
                      <div className="px-6 pt-5 pb-3 border-b border-neutral-100">
                        <h3 className="text-base font-bold text-neutral-900">
                          {link.megaMenu.title}
                        </h3>
                        {link.megaMenu.description && (
                          <p className="text-xs text-neutral-500 mt-0.5">
                            {link.megaMenu.description}
                          </p>
                        )}
                      </div>

                      {/* Columns */}
                      <div className="grid grid-cols-3 gap-0 p-4">
                        {link.megaMenu.columns.map((col) => (
                          <div key={col.heading} className="px-2">
                            <h4 className="text-[11px] font-bold text-red-600 uppercase tracking-wider mb-2 px-2">
                              {col.heading}
                            </h4>
                            <div className="space-y-0.5">
                              {col.links.map((item) => (
                                <a
                                  key={item.label}
                                  href={item.href}
                                  className="flex flex-col px-2 py-1.5 rounded-md hover:bg-neutral-100 transition-colors group/item"
                                >
                                  <span className="text-sm font-medium text-neutral-800 group-hover/item:text-red-600 transition-colors">
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="text-[11px] text-neutral-400">
                                      {item.description}
                                    </span>
                                  )}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mega footer */}
                      <div className="px-6 py-3 bg-neutral-50 rounded-b-lg border-t border-neutral-100 flex items-center justify-between">
                        <span className="text-xs text-neutral-500">
                          Xem tất cả dòng xe {link.label.toLowerCase()}
                        </span>
                        <Button
                          size="xs"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 text-xs font-semibold"
                          asChild
                        >
                          <a href={link.href}>
                            Xem tất cả
                            <FaChevronRight className="ml-1 text-[8px]" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Search (mobile) */}
              <Button
                variant="ghost"
                size="icon-sm"
                className="lg:hidden text-white/90 hover:text-white hover:bg-white/10"
                onClick={() => setSearchOpen(true)}
              >
                <FaSearch className="text-sm" />
              </Button>

              {isAuthenticated && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden md:inline-flex text-white/90 hover:text-white hover:bg-white/10 text-xs font-medium gap-1.5"
                    asChild
                  >
                    <Link href="/orders">
                      <IoPersonOutline className="text-sm" />
                      Đơn của tôi
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden md:inline-flex bg-transparent border-white/40 text-white/90 hover:bg-white/10 hover:text-white text-xs font-medium ml-1"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Đăng xuất
                  </Button>
                </>
              )}

              {/* Mobile menu */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="lg:hidden text-white hover:bg-white/10"
                  >
                    <HiMenuAlt3 className="text-xl" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[320px] p-0 overflow-y-auto">
                  <SheetHeader className="p-4 pb-3">
                    <SheetTitle className="flex items-center gap-2 text-base">
                      <Image
                        src="/logo/logo.jpeg"
                        alt="Global Auto Showroom"
                        width={110}
                        height={32}
                        className="h-8 w-auto rounded-sm shadow-sm"
                      />
                    </SheetTitle>
                  </SheetHeader>
                  <Separator />

                  {/* Mobile Main Nav */}
                  <div className="px-2 py-2">
                    <p className="px-3 py-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                      Danh mục xe
                    </p>
                    {mainNavLinks.map((link) => (
                      <div key={link.label}>
                        <Button
                          variant={link.active ? "secondary" : "ghost"}
                          className="w-full justify-between font-medium text-sm h-9"
                          onClick={() => {
                            if (!link.megaMenu) setIsOpen(false);
                          }}
                          asChild={!link.megaMenu}
                        >
                          {link.megaMenu ? (
                            <span className="flex items-center justify-between w-full">
                              {link.label}
                              <FaChevronRight className="text-[9px] text-neutral-400" />
                            </span>
                          ) : (
                            <a href={link.href}>{link.label}</a>
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Mobile Sub Nav */}
                  <div className="px-2 py-2">
                    <p className="px-3 py-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                      Dịch vụ & Hỗ trợ
                    </p>
                    {subNavLinks.map((link) => (
                      <Button
                        key={link.label}
                        variant="ghost"
                        className="w-full justify-start font-normal text-sm text-neutral-600 h-9 gap-2.5"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <a href={link.href}>
                          <span className="text-neutral-400">{link.icon}</span>
                          {link.label}
                        </a>
                      </Button>
                    ))}
                  </div>

                  <Separator />

                  {/* Mobile Utility */}
                  <div className="px-2 py-2">
                    <p className="px-3 py-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                      Tiện ích
                    </p>
                    {utilityLinks.map((link) => (
                      <Button
                        key={link.label}
                        variant="ghost"
                        className="w-full justify-start font-normal text-sm text-neutral-500 h-8"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <a href={link.href}>{link.label}</a>
                      </Button>
                    ))}
                  </div>

                  <Separator />

                  <div className="p-4 space-y-2">
                    {!isAuthenticated && (
                      <Button
                        className="w-full bg-red-600 hover:bg-red-700 font-semibold"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <Link href="/login">
                          <IoPersonOutline className="mr-1.5" />
                          Đăng nhập
                        </Link>
                      </Button>
                    )}
                    {isAuthenticated && (
                      <>
                        <Button
                          className="w-full bg-red-600 hover:bg-red-700 font-semibold"
                          asChild
                          onClick={() => setIsOpen(false)}
                        >
                          <Link href="/orders">
                            <IoPersonOutline className="mr-1.5" />
                            Đơn của tôi
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full text-black font-medium"
                          onClick={() => {
                            setIsOpen(false);
                            signOut({ callbackUrl: "/" });
                          }}
                        >
                          Đăng xuất
                        </Button>
                      </>
                    )}
                    {!isAuthenticated && (
                      <Button
                        variant="outline"
                        className="w-full font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        Đặt Lịch Tư Vấn
                      </Button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* ═══ SUB NAVIGATION BAR ═══ */}
        <div className="bg-neutral-100 border-b border-neutral-200 hidden lg:block">
          <div className="container mx-auto px-6">
            <nav className="flex items-center overflow-x-auto">
              {subNavLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() =>
                    link.dropdown && handleSubEnter(link.label)
                  }
                  onMouseLeave={() => link.dropdown && handleSubLeave()}
                >
                  <a
                    href={link.href}
                    className={`flex items-center gap-1.5 px-3 py-2.5 text-[12px] text-neutral-600 hover:text-neutral-900 transition-colors whitespace-nowrap font-medium hover:bg-neutral-200/70 ${activeSubDrop === link.label
                      ? "bg-neutral-200/70 text-neutral-900"
                      : ""
                      }`}
                  >
                    <span className="text-neutral-400">{link.icon}</span>
                    {link.label}
                    {link.dropdown && (
                      <FaChevronDown
                        className={`text-[7px] text-neutral-400 transition-transform duration-200 ${activeSubDrop === link.label ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </a>

                  {/* Sub Dropdown */}
                  {link.dropdown && activeSubDrop === link.label && (
                    <div
                      className="absolute top-full left-0 min-w-[220px] bg-white rounded-b-lg shadow-lg border border-neutral-200 border-t-0 z-40 py-1.5 animate-in fade-in slide-in-from-top-1 duration-150"
                      onMouseEnter={() => handleSubEnter(link.label)}
                      onMouseLeave={handleSubLeave}
                    >
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-2 px-4 py-2 text-[12px] text-neutral-600 hover:text-red-600 hover:bg-neutral-50 transition-colors font-medium"
                        >
                          <FaChevronRight className="text-[7px] text-neutral-300" />
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* ═══ BREADCRUMB ═══ */}
        <BreadcrumbBar />
      </header>

      {/* ═══ SEARCH OVERLAY ═══ */}
      {searchOpen && (
        <div className="fixed inset-0 z-60 flex flex-col">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSearchOpen(false)}
          />

          {/* Search Panel */}
          <div className="relative bg-white shadow-2xl animate-in slide-in-from-top duration-300">
            <div className="container mx-auto px-6 py-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-red-600 text-white shrink-0">
                  <FaSearch className="text-sm" />
                </div>
                <div className="flex-1 relative">
                  <Input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Tìm kiếm xe, dịch vụ, tin tức..."
                    className="h-12 text-base pl-4 pr-12 border-neutral-300 focus-visible:ring-red-500/30 focus-visible:border-red-500 rounded-xl"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-neutral-500 hover:text-neutral-800"
                  onClick={() => setSearchOpen(false)}
                >
                  <FaTimes className="text-lg" />
                </Button>
              </div>

              {/* Quick Links */}
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-neutral-500 mr-1">
                  Tìm kiếm phổ biến:
                </span>
                {[
                  "Mercedes-Benz S-Class",
                  "BMW X7",
                  "Porsche Cayenne",
                  "Bảo dưỡng",
                  "Lái thử xe",
                ].map((term) => (
                  <button
                    key={term}
                    className="px-3 py-1 text-xs bg-neutral-100 hover:bg-red-50 hover:text-red-600 text-neutral-600 rounded-full transition-colors font-medium"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Breadcrumb động ──────────────────────────────────────────────────────────

const PATH_LABELS: Record<string, string> = {
  cars: "Xe",
  news: "Tin tức & Sự kiện",
  "test-drive": "Lái thử xe",
  dealers: "Đại lý",
  promotions: "Khuyến mãi",
  insurance: "Bảo hiểm xe",
  services: "Dịch vụ",
  maintenance: "Bảo dưỡng",
  repair: "Sửa chữa",
  booking: "Đặt lịch",
  "care-program": "Chăm sóc xe",
  accessories: "Phụ kiện",
  parts: "Phụ tùng",
  exterior: "Ngoại thất",
  interior: "Nội thất",
  packages: "Gói ưu đãi",
  "used-cars": "Xe đã qua sử dụng",
  about: "Về chúng tôi",
  admin: "Admin",
  users: "Người dùng",
  orders: "Đơn đặt xe",
  "test-drives": "Lịch lái thử",
  brands: "Thương hiệu",
  login: "Đăng nhập",
  register: "Đăng ký",
};

function BreadcrumbBar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const crumbs = useMemo(() => {
    if (pathname === "/") return [];
    const segments = pathname.split("/").filter(Boolean);
    const items: { label: string; href: string }[] = [];
    let href = "";
    for (const seg of segments) {
      href += `/${seg}`;
      const label = PATH_LABELS[seg] ?? seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      items.push({ label, href });
    }
    return items;
  }, [pathname]);

  return (
    <div className="bg-neutral-50/80 border-b border-neutral-100 hidden lg:block">
      <div className="container mx-auto px-6 py-1.5 flex items-center justify-between">
        <nav className="flex items-center gap-1.5 text-[11px] text-neutral-400">
          <Link href="/" className="hover:text-neutral-700 transition-colors">
            {t("common.home")}
          </Link>
          {crumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              <FaChevronRight className="text-[7px] text-neutral-300" />
              {i === crumbs.length - 1 ? (
                <span className="text-neutral-700 font-medium">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-neutral-700 transition-colors">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>
        {/* Language switcher in breadcrumb bar */}
        <LangDropdown />
      </div>
    </div>
  );
}

// ─── Language Dropdown ────────────────────────────────────────────────────────

const LANGUAGES = [
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

function LangDropdown() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => i18n.language?.startsWith(l.code)) ?? LANGUAGES[0];

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-neutral-200 hover:border-neutral-400 text-neutral-600 hover:text-neutral-900 transition-all text-[11px] font-semibold bg-white"
      >
        <FaGlobe className="text-neutral-400 text-[10px]" />
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <FaChevronDown className={`text-[8px] text-neutral-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 bg-white border border-neutral-200 rounded-xl shadow-lg overflow-hidden z-50 min-w-[150px]">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => { i18n.changeLanguage(lang.code); setOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[12px] font-medium transition-colors text-left
                ${current.code === lang.code
                  ? "bg-red-50 text-red-600"
                  : "text-neutral-700 hover:bg-neutral-50"}`}
            >
              <span className="text-base">{lang.flag}</span>
              <span>{lang.label}</span>
              {current.code === lang.code && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Phiên bản dropdown dành cho nền đỏ (main nav) */
function LangDropdownDark() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => i18n.language?.startsWith(l.code)) ?? LANGUAGES[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all text-[11px] font-semibold border border-white/20"
      >
        <FaGlobe className="text-[10px] opacity-70" />
        <span>{current.flag}</span>
        <span className="hidden lg:inline">{current.label}</span>
        <FaChevronDown className={`text-[8px] opacity-60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden z-50 min-w-[155px]">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => { i18n.changeLanguage(lang.code); setOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] font-medium transition-colors text-left
                ${current.code === lang.code
                  ? "bg-red-50 text-red-600"
                  : "text-neutral-700 hover:bg-neutral-50"}`}
            >
              <span className="text-base">{lang.flag}</span>
              <span>{lang.label}</span>
              {current.code === lang.code && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
