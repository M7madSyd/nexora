import Link from "@/components/HardLink";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "معمل الفيزياء",
  description: "تجارب فيزياء تفاعلية لتالتة ثانوي: الدوائر الكهربية، كيرشوف، المجال المغناطيسي والحث — جرّب بنفسك وشوف النتيجة.",
  alternates: { canonical: "/labs/physics" },
  openGraph: { title: "معمل الفيزياء | هذاكر معاك", description: "تجارب فيزياء تفاعلية لتالتة ثانوي: جرّب بنفسك وشوف النتيجة.", url: "/labs/physics", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};
import Icon from "@/components/Icon";
import { PHYSICS_CHAPTERS } from "@/lib/physicsChapters";

export default function PhysicsLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1"><Icon name="physics" size={22} className="inline-block ml-1" /> معمل الفيزياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">كل باب على صفحة لوحده عشان التجارب متخشش على بعضها — اختار الباب اللي بتذاكره</p>
      <div className="space-y-3">
        {PHYSICS_CHAPTERS.map((c) => (
          <Link key={c.id} href={`/labs/physics/${c.id}`} className="card p-4 flex items-center gap-3 hover:border-[var(--accent)] transition block">
            <span className="text-3xl">{c.icon}</span>
            <div className="flex-1">
              <h2 className="font-bold">{c.title}</h2>
              <p className="text-xs text-[var(--text-dim)]">{c.desc}</p>
            </div>
            <span className="chip">{c.labs.length} تجارب</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
