"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/ui/toast";
import {
    FaCar, FaEye, FaEyeSlash, FaLock, FaEnvelope,
    FaCheckCircle, FaShieldAlt, FaBell, FaCalendarCheck,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function LoginPage() {
    const { t } = useTranslation();
    const router = useRouter();
    const [tab, setTab] = useState<"login" | "register">("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [showConfirmPw, setShowConfirmPw] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<"google" | "facebook" | null>(null);
    const [registerSuccess, setRegisterSuccess] = useState(false);
    const { show } = useToast();

    /* ── Password strength ── */
    const pwStrength = (() => {
        if (password.length === 0) return 0;
        let s = 0;
        if (password.length >= 8) s++;
        if (/[A-Z]/.test(password)) s++;
        if (/[0-9]/.test(password)) s++;
        if (/[^A-Za-z0-9]/.test(password)) s++;
        return s;
    })();

    const strengthLabel = [
        "", t("auth.passwordWeak"), t("auth.passwordFair"), t("auth.passwordStrong"), t("auth.passwordStrong"),
    ][pwStrength];
    const strengthColor = ["", "bg-red-500", "bg-yellow-400", "bg-emerald-400", "bg-emerald-400"][pwStrength];

    /* ── Handlers ── */
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true); setError("");
        const res = await signIn("credentials", { email, password, redirect: false });
        setLoading(false);
        if (res?.error) {
            setError(t("auth.wrongCredentials"));
            show({ type: "error", title: "Đăng nhập thất bại", description: t("auth.wrongCredentials") });
        } else {
            show({ type: "success", title: "Đăng nhập thành công" });
            router.push("/");
            router.refresh();
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) { setError(t("auth.passwordMismatch")); return; }
        if (password.length < 8) { setError(t("auth.passwordTooShort")); return; }
        setLoading(true); setError("");
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
            const msg = data.error || t("common.error");
            setError(msg);
            show({ type: "error", title: "Đăng ký thất bại", description: msg });
            return;
        }
        setRegisterSuccess(true);
        show({ type: "success", title: "Đăng ký thành công", description: "Bạn có thể đăng nhập ngay bây giờ." });
        setTimeout(() => { setTab("login"); setRegisterSuccess(false); setPassword(""); setConfirmPassword(""); }, 2000);
    };

    const handleSocial = async (provider: "google" | "facebook") => {
        setSocialLoading(provider);
        await signIn(provider, { callbackUrl: "/" });
    };

    const BENEFITS = [
        { icon: <FaCheckCircle />, text: t("auth.benefit1") },
        { icon: <FaBell />, text: t("auth.benefit2") },
        { icon: <FaCalendarCheck />, text: t("auth.benefit3") },
    ];

    const isLogin = tab === "login";

    return (
        <div className="min-h-screen flex relative overflow-hidden bg-white">
            {/* ── Background ── */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full bg-red-600/8 blur-[140px]" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-red-800/8 blur-[120px]" />
                <div className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage: "linear-gradient(rgba(255,80,80,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,80,80,0.4) 1px, transparent 1px)",
                        backgroundSize: "64px 64px",
                    }}
                />
            </div>

            {/* ── Left Panel ── */}
            <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-14 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
                    <FaCar className="text-[420px] text-red-300" />
                </div>

                {/* Logo */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-linear-to-br from-red-500 to-red-700 shadow-xl shadow-red-600/30">
                        <FaCar className="text-white text-xl" />
                    </div>
                    <div>
                        <p className="text-white font-extrabold text-xl tracking-tight uppercase leading-none">Car Showroom</p>
                        <p className="text-red-400/60 text-[10px] mt-0.5 tracking-[0.25em] font-medium">{t("auth.tagline")}</p>
                    </div>
                </div>

                {/* Main copy */}
                <div className="relative z-10 space-y-7">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/5 border border-red-300/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-red-400 text-xs font-medium tracking-widest">{t("auth.forMembers")}</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] tracking-tight">
                        {isLogin ? t("auth.welcomeBack") : t("auth.joinTitle")}
                        <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-red-400 via-rose-400 to-orange-400">
                            {isLogin ? t("auth.welcomeTitle") : t("auth.joinSubtitle")}
                        </span>
                    </h1>

                    <p className="text-neutral-400 text-lg leading-relaxed max-w-[360px]">
                        {isLogin ? t("auth.loginSubtitle") : t("auth.registerSubtitle")}
                    </p>

                    <div className="space-y-3 pt-1">
                        {BENEFITS.map((b, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-lg bg-red-500/10 border border-red-300/40 flex items-center justify-center shrink-0 text-red-400 text-xs">
                                    {b.icon}
                                </div>
                                <span className="text-neutral-400 text-sm">{b.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quote */}
                <div className="relative z-10 p-5 rounded-2xl bg-white/3 border border-white/7 backdrop-blur-sm">
                    <FaShieldAlt className="text-red-500/40 text-2xl mb-3" />
                    <p className="text-neutral-300 text-sm italic leading-relaxed">&ldquo;{t("auth.quote")}&rdquo;</p>
                    <p className="text-neutral-600 text-xs mt-2">— Car Showroom Vietnam</p>
                </div>
            </div>

            {/* ── Right Panel ── */}
            <div className="w-full lg:w-[45%] flex items-center justify-center p-6 relative z-10">
                <div className="w-full max-w-[420px]">
                    {/* Mobile logo */}
                    <div className="flex lg:hidden items-center gap-3 mb-8">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-linear-to-br from-red-500 to-red-700">
                            <FaCar className="text-white text-lg" />
                        </div>
                        <p className="text-neutral-900 font-extrabold text-lg tracking-tight uppercase">Car Showroom</p>
                    </div>

                    {/* Card */}
                    <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-xl shadow-neutral-200/60">

                        {/* Tab switcher */}
                        <div className="flex rounded-2xl bg-white/8 border border-red-100/60 p-1 mb-7">
                            {(["login", "register"] as const).map((t_) => (
                                <button
                                    key={t_}
                                    onClick={() => { setTab(t_); setError(""); }}
                                    className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${tab === t_
                                        ? "bg-linear-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-600/20"
                                        : "text-neutral-500 hover:text-neutral-300"
                                        }`}
                                >
                                    {t_ === "login" ? t("auth.login") : t("auth.register")}
                                </button>
                            ))}
                        </div>

                        {/* Success banner */}
                        {registerSuccess && (
                            <div className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                <FaCheckCircle className="text-emerald-400 shrink-0" />
                                <p className="text-emerald-400 text-sm font-medium">{t("auth.registerSuccess")}</p>
                            </div>
                        )}

                        {/* Error banner */}
                        {error && (
                            <div className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20">
                                <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                                </svg>
                                <p className="text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Social buttons */}
                        <div className="grid grid-cols-2 gap-3 mb-5">
                            <button
                                onClick={() => handleSocial("google")}
                                disabled={!!socialLoading || loading}
                                className="flex items-center justify-center gap-2 h-11 rounded-xl border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-800 text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                {socialLoading === "google"
                                    ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    : <FcGoogle className="text-xl" />}
                                Google
                            </button>
                            <button
                                onClick={() => handleSocial("facebook")}
                                disabled={!!socialLoading || loading}
                                className="flex items-center justify-center gap-2 h-11 rounded-xl border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-800 text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                {socialLoading === "facebook"
                                    ? <div className="w-4 h-4 border-2 border-white/30 border-t-[#1877f2] rounded-full animate-spin" />
                                    : <FaFacebook className="text-xl text-[#1877f2]" />}
                                Facebook
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center gap-3 mb-5">
                            <div className="flex-1 h-px bg-neutral-200" />
                            <span className="text-neutral-600 text-xs">
                                {isLogin ? t("auth.orLoginWith") : t("auth.orRegisterWith")}
                            </span>
                            <div className="flex-1 h-px bg-neutral-200" />
                        </div>

                        {/* ── LOGIN FORM ── */}
                        {isLogin && (
                            <form onSubmit={handleLogin} className="space-y-4">
                                {/* Email */}
                                <div className="relative">
                                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
                                    <input
                                        id="login-email"
                                        type="email" value={email} onChange={e => setEmail(e.target.value)}
                                        placeholder={t("auth.email")}
                                        required autoComplete="email"
                                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                    />
                                </div>
                                {/* Password */}
                                <div className="relative">
                                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
                                    <input
                                        id="login-password"
                                        type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                                        placeholder={t("auth.password")}
                                        required autoComplete="current-password"
                                        className="w-full h-11 pl-9 pr-11 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                    />
                                    <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors">
                                        {showPw ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                                {/* Forgot */}
                                <div className="flex justify-end">
                                    <Link href="/forgot-password" className="text-red-400/70 hover:text-red-400 text-xs transition-colors">
                                        {t("auth.forgotPassword")}
                                    </Link>
                                </div>
                                {/* Submit */}
                                <button
                                    id="login-submit" type="submit"
                                    disabled={loading || !!socialLoading}
                                    className="w-full h-12 rounded-xl bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-lg shadow-red-600/25 transition-all hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                                >
                                    {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t("auth.loggingIn")}</> : t("auth.loginBtn")}
                                </button>
                            </form>
                        )}

                        {/* ── REGISTER FORM ── */}
                        {!isLogin && (
                            <form onSubmit={handleRegister} className="space-y-4">
                                {/* Full name */}
                                <input
                                    type="text" value={name} onChange={e => setName(e.target.value)}
                                    placeholder={t("auth.fullName")}
                                    required
                                    className="w-full h-11 px-4 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                />
                                {/* Email */}
                                <div className="relative">
                                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
                                    <input
                                        type="email" value={email} onChange={e => setEmail(e.target.value)}
                                        placeholder={t("auth.email")}
                                        required autoComplete="email"
                                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                    />
                                </div>
                                {/* Password */}
                                <div className="space-y-1.5">
                                    <div className="relative">
                                        <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
                                        <input
                                            type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                                            placeholder={t("auth.password")}
                                            required
                                            className="w-full h-11 pl-9 pr-11 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                        />
                                        <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors">
                                            {showPw ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                                    </div>
                                    {/* Strength bar */}
                                    {password && (
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 flex gap-1">
                                                {[1, 2, 3, 4].map(i => (
                                                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= pwStrength ? strengthColor : "bg-white/10"}`} />
                                                ))}
                                            </div>
                                            <span className="text-[10px] text-neutral-500">{strengthLabel}</span>
                                        </div>
                                    )}
                                </div>
                                {/* Confirm password */}
                                <div className="relative">
                                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
                                    <input
                                        type={showConfirmPw ? "text" : "password"} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                                        placeholder={t("auth.confirmPassword")}
                                        required
                                        className="w-full h-11 pl-9 pr-11 rounded-xl bg-neutral-50 border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 transition-all"
                                    />
                                    <button type="button" onClick={() => setShowConfirmPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors">
                                        {showConfirmPw ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading || !!socialLoading}
                                    className="w-full h-12 rounded-xl bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-lg shadow-red-600/25 transition-all hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                                >
                                    {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t("auth.registering")}</> : t("auth.registerBtn")}
                                </button>
                                {/* Agree */}
                                <p className="text-neutral-600 text-[10px] text-center leading-relaxed">
                                    {t("auth.agreeWith")}{" "}
                                    <a href="#" className="text-neutral-500 hover:text-neutral-400 underline underline-offset-2 transition-colors">{t("auth.terms")}</a>
                                    {" "}{t("auth.and")}{" "}
                                    <a href="#" className="text-neutral-500 hover:text-neutral-400 underline underline-offset-2 transition-colors">{t("auth.privacy")}</a>
                                </p>
                            </form>
                        )}

                        {/* Bottom link */}
                        {isLogin && (
                            <p className="text-neutral-600 text-[11px] text-center mt-6 leading-relaxed">
                                {t("auth.loginAgree")}{" "}
                                <a href="#" className="text-neutral-500 hover:text-neutral-400 underline underline-offset-2 transition-colors">{t("auth.terms")}</a>
                                {" "}{t("auth.and")}{" "}
                                <a href="#" className="text-neutral-500 hover:text-neutral-400 underline underline-offset-2 transition-colors">{t("auth.privacy")}</a>
                            </p>
                        )}
                    </div>

                    {/* Back to home */}
                    <p className="text-center mt-5">
                        <Link href="/" className="text-neutral-600 hover:text-neutral-400 text-xs transition-colors">
                            ← {t("common.home")}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
