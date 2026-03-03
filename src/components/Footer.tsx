"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { FaCar, FaFacebook, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const socialLinks = [
  { icon: <FaFacebook />, href: "#", label: "Facebook" },
  { icon: <FaInstagram />, href: "#", label: "Instagram" },
  { icon: <FaYoutube />, href: "#", label: "Youtube" },
  { icon: <FaTiktok />, href: "#", label: "Tiktok" },
];

function ContactForm() {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { show } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, message }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
        show({ type: "success", title: "Gửi liên hệ thành công" });
      } else {
        setStatus("error");
        const msg = json.error || "Gửi thất bại.";
        setErrorMsg(msg);
        show({ type: "error", title: "Gửi liên hệ thất bại", description: msg });
      }
    } catch {
      setStatus("error");
      const msg = "Lỗi kết nối.";
      setErrorMsg(msg);
      show({ type: "error", title: "Lỗi kết nối", description: msg });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Input placeholder={t("footer.contactName", "Họ tên")} value={fullName} onChange={(e) => setFullName(e.target.value)} className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 text-sm" required />
      <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 text-sm" required />
      <Input placeholder={t("footer.contactPhone", "Số điện thoại")} value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 text-sm" required />
      <textarea placeholder={t("footer.contactMessage", "Nội dung")} value={message} onChange={(e) => setMessage(e.target.value)} rows={2} className="w-full rounded-md border border-neutral-700 bg-neutral-800/50 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-500/30" required />
      <Button type="submit" size="sm" className="w-full bg-red-600 hover:bg-red-700" disabled={status === "loading"}>
        {status === "loading" ? "Đang gửi..." : t("footer.sendContact", "Gửi liên hệ")}
      </Button>
      {status === "success" && <p className="text-xs text-green-400">Đã gửi thành công.</p>}
      {status === "error" && <p className="text-xs text-red-400">{errorMsg}</p>}
    </form>
  );
}

export default function Footer() {
  const { t } = useTranslation();

  const footerLinks = [
    {
      titleKey: "footer.quickLinks",
      links: [
        { labelKey: "footer.aboutUs", label: t("footer.aboutUs") ?? "Về Chúng Tôi", href: "/about" },
        { labelKey: "footer.cars", label: t("footer.cars") ?? "Xe nổi bật", href: "/cars" },
        { labelKey: "footer.service", label: t("footer.service") ?? "Dịch vụ", href: "/services" },
        { labelKey: "footer.newsLink", label: t("footer.newsLink") ?? "Tin tức", href: "/news" },
      ],
    },
    {
      titleKey: "footer.services",
      links: [
        { labelKey: "footer.testDrive", label: t("testDrive.title"), href: "/test-drive" },
        { labelKey: "footer.booking", label: t("services.booking"), href: "/services/booking" },
        { labelKey: "footer.maintenance", label: t("services.maintenance"), href: "/services/maintenance" },
        { labelKey: "footer.careProgram", label: t("services.careProgram"), href: "/services/care-program" },
      ],
    },
  ];

  return (
    <footer id="contact" className="bg-neutral-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white text-neutral-950">
                <FaCar className="text-lg" />
              </div>
              <span className="text-xl font-bold tracking-tight">Car Showroom</span>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>
            {/* Social */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <Button key={social.label} variant="ghost" size="icon-sm"
                  className="text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg" asChild>
                  <a href={social.href} aria-label={social.label}>{social.icon}</a>
                </Button>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.titleKey}>
              <h4 className="font-semibold text-sm tracking-wide uppercase text-neutral-300 mb-4">
                {t(section.titleKey)}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.labelKey}>
                    <Link href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact + Form */}
          <div className="lg:col-span-1">
            <h4 className="font-semibold text-sm tracking-wide uppercase text-neutral-300 mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <HiPhone className="mt-0.5 text-base shrink-0" />
                <span>1900 1234</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <HiMail className="mt-0.5 text-base shrink-0" />
                <span>info@carshowroom.vn</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <HiLocationMarker className="mt-0.5 text-base shrink-0" />
                <span>{t("footer.address")}</span>
              </li>
            </ul>
            <ContactForm />
          </div>
        </div>

        <Separator className="bg-neutral-800" />

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4 text-sm text-neutral-500">
          <p>&copy; 2025 Car Showroom. {t("footer.rights")}.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-300 transition-colors">{t("auth.terms")}</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">{t("auth.privacy")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
