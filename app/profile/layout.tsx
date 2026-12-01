import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ملفي الشخصي",
  robots: { index: false, follow: false },
  alternates: { canonical: "/profile" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
