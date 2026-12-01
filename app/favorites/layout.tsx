import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المفضلة",
  description: "دروسك المفضلة.",
  alternates: { canonical: "/favorites" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
