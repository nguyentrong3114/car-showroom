"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaCar, FaEye, FaEyeSlash, FaCheck } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

function PasswordStrength({ password }: { password: string }) {
    const checks = [
        { label: "Ít nhất 6 ký tự", ok: password.length >= 6 },
        { label: "Có chữ hoa", ok: /[A-Z]/.test(password) },
        { label: "Có số", ok: /\d/.test(password) },
    ];
    const score = checks.filter((c) => c.ok).length;
    const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-400", "bg-emerald-500"];
    const labels = ["", "Yếu", "Trung bình", "Mạnh"];

    if (!password) return null;

    return (
        <div className="mt-2 space-y-2">
            <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < score ? colors[score] : "bg-white/10"}`}
                    />
                ))}
            </div>
            <div className="flex items-center justify-between">
                <div className="flex gap-3">
                    {checks.map((c) => (
                        <span key={c.label} className={`flex items-center gap-1 text-[10px] transition-colors ${c.ok ? "text-emerald-400" : "text-neutral-600"}`}>
                            <FaCheck className="text-[8px]" />
                            {c.label}
                        </span>
                    ))}
                </div>
                {score > 0 && (
                    <span className={`text-[10px] font-semibold ${colors[score].replace("bg-", "text-")}`}>
                        {labels[score]}
                    </span>
                )}
            </div>
        </div>
    );
}

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<"google" | "facebook" | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password !== confirm) {
            setError("Mật khẩu xác nhận không khớp.");
            return;
        }
        if (password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự.");
            return;
        }
        if (!agreed) {
            setError("Vui lòng đồng ý với điều khoản dịch vụ.");
            return;
        }

        setLoading(true);

        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
            setError(data.error || "Đăng ký thất bại.");
            return;
        }

        setSuccess(true);
        // Auto login after register
        setTimeout(async () => {
            await signIn("credentials", { email, password, callbackUrl: "/" });
        }, 1500);
    };

    const handleSocial = async (provider: "google" | "facebook") => {
        setSocialLoading(provider);
        await signIn(provider, { callbackUrl: "/" });
    };

    if (success) {
        return (
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6">
                <div className="text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto animate-bounce">
                        <FaCheck className="text-emerald-400 text-3xl" />
                    </div>
                    <h2 className="text-white text-2xl font-bold">Đăng ký thành công!</h2>
                    <p className="text-neutral-400">Đang chuyển hướng, vui lòng chờ...</p>
                    <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin mx-auto" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex relative overflow-hidden bg-[#0a0a0f]">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-red-600/10 blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-orange-800/8 blur-[100px]" />
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,100,100,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,100,100,0.3) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            {/* Left Panel - Form */}
            <div className="w-full lg:w-[50%] flex items-center justify-center p-6 relative z-10">
                <div className="w-full max-w-[430px]">
                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-600 shadow-lg shadow-red-600/40 group-hover:shadow-red-600/60 transition-all">
                                <FaCar className="text-white text-lg" />
                            </div>
                            <p className="text-white font-extrabold text-lg tracking-tight uppercase">
                                Car Showroom
                            </p>
                        </Link>
                    </div>

                    {/* Card */}
                    <div className="bg-white/[0.04] border border-white/[0.08] rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-white">Tạo tài khoản</h2>
                            <p className="text-neutral-400 text-sm mt-1.5">
                                Đã có tài khoản?{" "}
                                <Link href="/login" className="text-red-400 hover:text-red-300 font-semibold transition-colors">
                                    Đăng nhập
                                </Link>
                            </p>
                        </div>

                        {/* Social Buttons */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button
                                type="button"
                                onClick={() => handleSocial("google")}
                                disabled={!!socialLoading || loading}
                                className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.1] text-white text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {socialLoading === "google" ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <FcGoogle className="text-xl" />
                                )}
                                Google
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSocial("facebook")}
                                disabled={!!socialLoading || loading}
                                className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.1] text-white text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {socialLoading === "facebook" ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-[#1877f2] rounded-full animate-spin" />
                                ) : (
                                    <FaFacebook className="text-xl text-[#1877f2]" />
                                )}
                                Facebook
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center gap-3 mb-5">
                            <div className="flex-1 h-px bg-white/10" />
                            <span className="text-neutral-500 text-xs font-medium">hoặc điền thông tin</span>
                            <div className="flex-1 h-px bg-white/10" />
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-4 flex items-center gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20">
                                <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.937-.816 1.994-1.85l.09-1.65c.07-1.3-.88-2.41-2.18-2.43L19 13H5l-1.822.07c-1.3.02-2.25 1.13-2.18 2.43l.09 1.65C1.145 18.184 2.028 19 3.082 19z" />
                                </svg>
                                <p className="text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-neutral-300 text-sm font-medium mb-2">
                                    Họ và tên
                                </label>
                                <input
                                    id="reg-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nguyễn Văn A"
                                    required
                                    autoComplete="name"
                                    className="w-full h-11 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-red-500/10 transition-all duration-200"
                                />
                            </div>

                            <div>
                                <label className="block text-neutral-300 text-sm font-medium mb-2">
                                    Email
                                </label>
                                <input
                                    id="reg-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@email.com"
                                    required
                                    autoComplete="email"
                                    className="w-full h-11 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-red-500/10 transition-all duration-200"
                                />
                            </div>

                            <div>
                                <label className="block text-neutral-300 text-sm font-medium mb-2">
                                    Mật khẩu
                                </label>
                                <div className="relative">
                                    <input
                                        id="reg-password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        className="w-full h-11 px-4 pr-11 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-red-500/10 transition-all duration-200"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors p-1"
                                    >
                                        {showPassword ? <FaEyeSlash className="text-base" /> : <FaEye className="text-base" />}
                                    </button>
                                </div>
                                <PasswordStrength password={password} />
                            </div>

                            <div>
                                <label className="block text-neutral-300 text-sm font-medium mb-2">
                                    Xác nhận mật khẩu
                                </label>
                                <div className="relative">
                                    <input
                                        id="reg-confirm"
                                        type={showConfirm ? "text" : "password"}
                                        value={confirm}
                                        onChange={(e) => setConfirm(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        className={`w-full h-11 px-4 pr-11 rounded-xl bg-white/[0.06] border text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${confirm && confirm !== password
                                                ? "border-red-500/50 focus:border-red-500/70 focus:ring-red-500/10"
                                                : confirm && confirm === password
                                                    ? "border-emerald-500/40 focus:border-emerald-500/60 focus:ring-emerald-500/10"
                                                    : "border-white/10 focus:border-red-500/50 focus:ring-red-500/10"
                                            } focus:bg-white/[0.08]`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((v) => !v)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors p-1"
                                    >
                                        {showConfirm ? <FaEyeSlash className="text-base" /> : <FaEye className="text-base" />}
                                    </button>
                                    {confirm && confirm === password && (
                                        <FaCheck className="absolute right-10 top-1/2 -translate-y-1/2 text-emerald-400 text-xs" />
                                    )}
                                </div>
                            </div>

                            {/* Terms checkbox */}
                            <div className="flex items-start gap-2.5 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setAgreed((v) => !v)}
                                    className={`shrink-0 mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center transition-all duration-200 ${agreed
                                            ? "bg-red-600 border-red-600"
                                            : "bg-transparent border-white/20 hover:border-white/40"
                                        }`}
                                >
                                    {agreed && <FaCheck className="text-white text-[8px]" />}
                                </button>
                                <p className="text-neutral-400 text-xs leading-relaxed">
                                    Tôi đồng ý với{" "}
                                    <a href="#" className="text-red-400/80 hover:text-red-400 transition-colors underline underline-offset-2">Điều khoản dịch vụ</a>
                                    {" "}và{" "}
                                    <a href="#" className="text-red-400/80 hover:text-red-400 transition-colors underline underline-offset-2">Chính sách bảo mật</a>
                                    {" "}của Car Showroom.
                                </p>
                            </div>

                            <button
                                id="register-submit"
                                type="submit"
                                disabled={loading || !!socialLoading}
                                className="w-full h-12 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-lg shadow-red-600/25 transition-all duration-200 hover:shadow-red-600/40 hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 mt-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Đang đăng ký...
                                    </>
                                ) : (
                                    "Tạo tài khoản"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Right Panel - Branding */}
            <div className="hidden lg:flex lg:w-[50%] relative flex-col justify-between p-12 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                    <FaCar className="text-[400px] text-red-400" />
                </div>

                <div className="relative z-10" />

                <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/15 border border-red-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-red-400 text-xs font-medium tracking-wider">
                            THAM GIA MIỄN PHÍ
                        </span>
                    </div>
                    <h1 className="text-5xl font-black text-white leading-[1.1] tracking-tight">
                        Trải nghiệm
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-orange-400">
                            đẳng cấp
                        </span>
                    </h1>
                    <p className="text-neutral-400 text-lg leading-relaxed max-w-sm">
                        Đăng ký để trở thành thành viên VIP và nhận quyền truy cập vào những ưu đãi độc quyền nhất.
                    </p>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                        {[
                            { num: "500+", label: "Mẫu xe cao cấp" },
                            { num: "10K+", label: "Thành viên VIP" },
                            { num: "15+", label: "Thương hiệu hàng đầu" },
                            { num: "24/7", label: "Hỗ trợ khách hàng" },
                        ].map((stat) => (
                            <div key={stat.label} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                                <p className="text-red-400 text-2xl font-black">{stat.num}</p>
                                <p className="text-neutral-500 text-xs mt-0.5">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                            {["#ef4444", "#f97316", "#eab308"].map((color) => (
                                <div key={color} className="w-8 h-8 rounded-full border-2 border-[#0a0a0f] flex items-center justify-center text-xs font-bold text-white" style={{ background: color }}>
                                    V
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="text-white text-sm font-semibold">10,000+ thành viên</p>
                            <p className="text-neutral-500 text-xs">đã tin tưởng Car Showroom</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
