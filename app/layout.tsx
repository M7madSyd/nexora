import AuthGate from "@/components/AuthGate";
import "katex/dist/katex.min.css";
import AccountSync from "@/components/AccountSync";
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Announcements from "@/components/Announcements";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hazakerm3ak.vercel.app"),
  alternates: { canonical: "./" },
  verification: { google: ["AGmnpBglOQaPtfKvXOxwTjOjQJoKqQpupILhxVCuia4", "SqDn7yPisAPKIFaxTLxTjyEce0vicPoxlGw5CapIiT0"] },
  title: {
    default: "هذاكر معاك | hazakerm3ak — منصة تالتة ثانوي رياضة",
    template: "%s | هذاكر معاك",
  },
  description: "هذاكر معاك (hazakerm3ak) — منصة تعليمية مجانية لتالتة ثانوي شعبة رياضة: دروس ومراجعات وامتحانات بأسلوب الامتحان في الرياضيات والفيزياء والكيمياء والعربي والإنجليزي والإيطالي، معامل فيزياء تفاعلية، مكتبة ملفات، وحكايات صوتية. تعلم أذكى، إنجاز أكبر",
  keywords: ["تالتة ثانوي", "3 ثانوي", "شعبة رياضة", "امتحانات", "فيزياء", "رياضيات", "كيمياء", "ثانوية عامة 2026", "هذاكر معاك", "hazakerm3ak", "hazakerm3ak.com"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "هذاكر معاك | hazakerm3ak — منصة تالتة ثانوي رياضة",
    description: "هذاكر معاك (hazakerm3ak): دروس وامتحانات بأسلوب الامتحان لكل مواد تالتة ثانوي رياضة، معامل فيزياء تفاعلية، مكتبة ملفات، وحكايات صوتية — مجانًا.",
    url: "https://hazakerm3ak.vercel.app",
    siteName: "هذاكر معاك",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "هذاكر معاك | hazakerm3ak — منصة تالتة ثانوي رياضة",
    description: "هذاكر معاك (hazakerm3ak): دروس وامتحانات بأسلوب الامتحان لكل مواد تالتة ثانوي رياضة — مجانًا.",
  },
};

/** بيانات الموقع لمحركات البحث: الاسم العربي + الاسم اللاتيني اللي الناس بتدوّر بيه */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "هذاكر معاك",
  alternateName: "hazakerm3ak",
  url: "https://hazakerm3ak.vercel.app",
  inLanguage: "ar",
  description:
    "منصة تعليمية مجانية لتالتة ثانوي شعبة رياضة: دروس وامتحانات بأسلوب الوزارة ومعامل تفاعلية ومكتبة ملفات.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <div className="mx-auto max-w-5xl px-4 pt-6 md:pt-20">
          <Announcements />
          <AccountSync />
          <AuthGate>{children}</AuthGate>
          <footer className="mt-10 mb-4 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-dim)]">
            <span>هذاكر معاك</span>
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
