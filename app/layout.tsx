import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "هذاكر معاك 💪",
  description: "هذاكر معاك — منصة تعليمية لتالتة ثانوي شعبة رياضة: دروس وامتحانات بأسلوب الامتحان ومعامل تفاعلية. تعلم أذكى، إنجاز أكبر",
};

export const viewport: Viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} min-h-screen pb-24 md:pb-8`}>
        <div className="mx-auto max-w-5xl px-4 pt-6">{children}</div>
        <Navbar />
      </body>
    </html>
  );
}
