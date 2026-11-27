import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hazakerm3ak.vercel.app"),
  title: "هذاكر معاك 💪",
  description: "هذاكر معاك — منصة تعليمية لتالتة ثانوي شعبة رياضة: دروس وامتحانات بأسلوب الامتحان ومعامل تفاعلية. تعلم أذكى، إنجاز أكبر",
  openGraph: {
    title: "هذاكر معاك 💪",
    description: "منصة تعليمية لتالتة ثانوي شعبة رياضة: دروس وامتحانات بأسلوب الامتحان، معامل تفاعلية، مكتبة ملفات، وبحث عام.",
    url: "https://hazakerm3ak.vercel.app",
    siteName: "هذاكر معاك",
    locale: "ar_EG",
    type: "website",
  },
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
        <div className="mx-auto max-w-5xl px-4 pt-6">
          {children}
          <footer className="mt-10 mb-4 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-dim)]">
            <span>هذاكر معاك 💪</span>
            <span className="flex gap-4">
              <a href="/privacy" className="hover:text-[var(--text)]">سياسة الخصوصية</a>
              <a href="/terms" className="hover:text-[var(--text)]">شروط الاستخدام</a>
            </span>
          </footer>
        </div>
        <Navbar />
      </body>
    </html>
  );
}
