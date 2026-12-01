import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "استعادة الحساب",
  robots: { index: false, follow: false },
  alternates: { canonical: "/reset" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
