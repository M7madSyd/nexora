import Link from "@/components/HardLink";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "معمل الكيمياء العضوية",
  description: "تجارب كيمياء عضوية تفاعلية لتالتة ثانوي: الكحولات والألدهيدات والأحماض الكربوكسيلية والإسترة — جرّب بنفسك.",
  alternates: { canonical: "/labs/chemistry/organic" },
  openGraph: { title: "معمل الكيمياء العضوية | هذاكر معاك", description: "تجارب كيمياء عضوية تفاعلية لتالتة ثانوي.", url: "/labs/chemistry/organic", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};
import OrganicLab from "@/components/chem/OrganicLab";

export default function OrganicLabPage() {
  return (
    <div>
      <Link href="/labs/chemistry" className="text-sm text-[var(--text-dim)]">→ معمل الكيمياء</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">🧪 معمل الكيمياء العضوية</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب وكشوف الباب الخامس من كتاب الكيمياء 3ث، بالملاحظة والمعادلة ورقم الصفحة في الكتاب. الألوان والملاحظات مطابقة لما كُتب في الكتاب.</p>
      <OrganicLab />
    </div>
  );
}
