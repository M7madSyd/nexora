import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";

export const metadata: Metadata = {
  title: { absolute: "المراجعة | هذاكر معاك hazakerm3ak" },
  description: "الأسئلة اللي غلطت فيها في الامتحانات، متجمعة بالموضوع عشان ترجع تسأل نفسك فيها.",
  alternates: { canonical: "/review" },
};

export default function ReviewPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-black mb-1">المراجعة</h1>
      <p className="text-sm text-[var(--text-dim)] mb-4">
        كل سؤال غلطت فيه أو سيبته فاضي في امتحان، متجمع هنا بالموضوع مع الإجابة الصح والشرح.
      </p>
      <ReviewList />
    </div>
  );
}
