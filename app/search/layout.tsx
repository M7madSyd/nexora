import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بحث",
  description: "بحث في دروس المنصة.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
