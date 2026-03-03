import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import QueryProvider from "@/providers/query-provider";
import AuthProvider from "@/providers/auth-provider";
import I18nProvider from "@/providers/i18n-provider";
import LenisProvider from "@/providers/lenis-provider";
import FloatingButtons from "@/components/FloatingButtons";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Car Showroom - Xe Sang Trọng & Hiện Đại",
  description: "Khám phá bộ sưu tập xe sang trọng và hiện đại nhất tại Car Showroom.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <I18nProvider>
          <LenisProvider>
            <AuthProvider>
              <QueryProvider>
                <ToastProvider>{children}</ToastProvider>
              </QueryProvider>
            </AuthProvider>
            <FloatingButtons />
          </LenisProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
