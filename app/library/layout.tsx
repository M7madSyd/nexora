import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المكتبة",
  description: "مكتبة ملفات ومراجع لتالتة ثانوي.",
  alternates: { canonical: "/library" },
  openGraph: { title: "المكتبة | هذاكر معاك", description: "مكتبة ملفات ومراجع لتالتة ثانوي.", url: "/library", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
