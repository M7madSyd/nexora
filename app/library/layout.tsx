import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "المكتبة | هذاكر معاك hazakerm3ak" },
  description: "مكتبة ملفات ومراجع لتالتة ثانوي.",
  alternates: { canonical: "/library" },
  openGraph: { title: "المكتبة | هذاكر معاك hazakerm3ak", description: "مكتبة ملفات ومراجع لتالتة ثانوي.", url: "/library", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
