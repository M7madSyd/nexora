import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import HomeProgress from "@/components/HomeProgress";
import TutorEntry from "@/components/TutorEntry";
import HomeTeaser from "@/components/HomeTeaser";
import { subjects, totalQuestions } from "@/lib/content";

export default function Home() {
  const allQ = subjects.reduce((n, s) => n + totalQuestions(s), 0);
  const allLessons = subjects.reduce((n, s) => n + s.lessons.length, 0);
  const lightSubjects = subjects.map((s) => ({ id: s.id, title: s.title, lessons: s.lessons.map((l) => ({ id: l.id, title: l.title })) }));
  return (
    <div>
      <header className="rounded-2xl p-6 mb-6 text-center" style={{ background: "var(--accent)", color: "#07101f" }}>
        <h1 className="text-4xl md:text-5xl font-black mb-2 inline-flex items-center gap-3">
          <Icon name="book" size={38} strokeWidth={2} />
          هذاكر معاك
        </h1>
        <p className="font-bold">تعلم أذكى، إنجاز أكبر</p>
        <p className="text-sm mt-2 opacity-80">{subjects.length} مواد • {allLessons} درس • {allQ} سؤال امتحان</p>
      </header>

      <form action="/search" className="mb-6">
        <input
          name="q"
          placeholder="دوّر في المنصة كلها: درس، قانون، سؤال..."
          className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-center"
        />
      </form>

      <HomeProgress subjects={lightSubjects} />

      <HomeTeaser />

      <h2 className="font-black text-lg mb-3 flex items-center gap-2"><Icon name="subjects" size={20} /> المواد الدراسية</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {subjects.map((s) => (
          <Link key={s.id} href={`/subjects/${s.id}`} className="card p-4 block hover:border-[var(--accent)] transition">
            <div className="mb-2 text-[var(--accent)]"><Icon name={SUBJECT_ICONS[s.id] ?? "book"} size={30} strokeWidth={1.6} /></div>
            <h3 className="font-black">{s.title}</h3>
            <p className="text-xs text-[var(--text-dim)] mt-1">{totalQuestions(s)} سؤال</p>
          </Link>
        ))}
      </div>

      <h2 className="font-black text-lg mb-3 flex items-center gap-2"><Icon name="labs" size={20} /> المعامل التفاعلية</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        <Link href="/labs/physics" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="physics" size={24} /></div>
          <h3 className="font-bold">معمل الفيزياء</h3>
          <p className="text-xs text-[var(--text-dim)]">تجارب تفاعلية لأبواب الكتاب الثمانية + حلّالة القوانين خطوة بخطوة</p>
        </Link>
        <Link href="/labs/chemistry" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="chemistry" size={24} /></div>
          <h3 className="font-bold">معمل الكيمياء</h3>
          <p className="text-xs text-[var(--text-dim)]">تحليل الشقوق، الاتزان الكيميائي، وتجارب العضوية</p>
        </Link>
      </div>

      <h2 className="font-black text-lg mb-3 flex items-center gap-2"><Icon name="stories" size={20} /> الحكايات المقروءة</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        <Link href="/stories/al-ayyam" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="mic" size={24} /></div>
          <h3 className="font-bold">الأيام — طه حسين يروي حياته</h3>
          <p className="text-xs text-[var(--text-dim)]">عميد الأدب يحكي سيرته بنفسه فصلًا فصلًا</p>
        </Link>
        <Link href="/stories/monte-cristo" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="stories" size={24} /></div>
          <h3 className="font-bold">مونت كريستو — الكونت يروي قصته</h3>
          <p className="text-xs text-[var(--text-dim)]">كل فصل بالعربي ثم بالإنجليزي — افهم الأحداث واللغة</p>
        </Link>
      </div>

      <h2 className="font-black text-lg mb-3 flex items-center gap-2"><Icon name="book" size={20} /> المدرّس الذكي</h2>
      <Link href="/subjects" className="card p-4 block mb-8 hover:border-[var(--accent)] transition">
        <div className="mb-1 text-[var(--accent)]"><Icon name="book" size={24} /></div>
        <h3 className="font-bold">✨ اشرحلي الدرس</h3>
        <p className="text-xs text-[var(--text-dim)]">
          افتح أي درس واضغط «اشرحلي الدرس»: شرح مبسّط بالذكاء الاصطناعي على نقط الدرس، وتقدر تسمعه بصوت عربي.
          الشرح من صياغة الذكاء الاصطناعي مش نص الكتاب — والكتاب هو المرجع.
        </p>
      </Link>
      <TutorEntry subjects={lightSubjects} />

      <h2 className="font-black text-lg mb-3 flex items-center gap-2"><Icon name="bolt" size={20} /> وصل لأي حتة بسرعة</h2>
      <div className="grid grid-cols-2 gap-3">
        <Link href="/exams" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="exams" size={24} /></div>
          <h3 className="font-bold">امتحان شامل</h3>
          <p className="text-xs text-[var(--text-dim)]">أسئلة عشوائية من كل المنهج</p>
        </Link>
        <Link href="/labs" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="labs" size={24} /></div>
          <h3 className="font-bold">المعامل التفاعلية</h3>
          <p className="text-xs text-[var(--text-dim)]">تجارب فيزيا وكيميا</p>
        </Link>
        <Link href="/search" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="search" size={24} /></div>
          <h3 className="font-bold">البحث الشامل</h3>
          <p className="text-xs text-[var(--text-dim)]">دوّر في كل المحتوى</p>
        </Link>
        <Link href="/summaries" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="summaries" size={24} /></div>
          <h3 className="font-bold">الملخصات</h3>
          <p className="text-xs text-[var(--text-dim)]">مراجعة سريعة لكل درس</p>
        </Link>
        <Link href="/library" className="card p-4 block hover:border-[var(--accent)] transition">
          <div className="mb-1 text-[var(--accent)]"><Icon name="library" size={24} /></div>
          <h3 className="font-bold">مكتبة الملفات</h3>
          <p className="text-xs text-[var(--text-dim)]">PDF وكتب ومذكرات</p>
        </Link>
      </div>
    </div>
  );
}
