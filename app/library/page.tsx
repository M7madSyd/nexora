"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";
import Icon from "@/components/Icon";

type Doc = {
  id: string;
  title: string;
  subject: string;
  kind: string;
  storage_path: string;
  owner: string | null;
  created_at: string;
};

const kinds = ["الكل", "مذكرة", "ملخص", "كتاب", "امتحان"];
const uploadKinds = ["مذكرة", "ملخص", "كتاب", "امتحان"];
const subjects = ["رياضيات", "فيزياء", "كيمياء", "عربي", "إنجليزي", "إيطالي", "عام"];

const BUCKET = "documents";

// كتب الوزارة الرسمية — الترم الأول 2026/2027، من موقع الوزارة نفسه
// (elearnningcontent.blob.core.windows.net) زي ما محمد بعتها 29 نوفمبر.
const MINISTRY_BASE = "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/";
const MINISTRY_BOOKS: { file: string; subject: string; title: string }[] = [
  { file: "pure_Mathematics_ARABIC_Sec3.pdf", subject: "رياضيات", title: "الرياضيات البحتة" },
  { file: "applied_Mathematics_ARABIC_Sec3.pdf", subject: "رياضيات", title: "الرياضيات التطبيقية" },
  { file: "Physics_Arabic_Sec3.pdf", subject: "فيزياء", title: "الفيزياء" },
  { file: "Chemistry_Arabic_Sec3.pdf", subject: "كيمياء", title: "الكيمياء" },
  { file: "Arabic_language_Sec3.pdf", subject: "عربي", title: "اللغة العربية" },
  { file: "Arabic_language_Story_Sec3.pdf", subject: "عربي", title: "قصة الأيام" },
  { file: "English_language_Sec3_tr1.pdf", subject: "إنجليزي", title: "اللغة الإنجليزية" },
  { file: "Italiano_language_Sec3.pdf", subject: "إيطالي", title: "اللغة الإيطالية" },
];

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("الكل");
  const [docs, setDocs] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(() => supabaseConfigured());
  const [msg, setMsg] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const configured = supabaseConfigured();

  async function load() {
    const sb = getSupabase();
    if (!sb) return;
    const { data, error } = await sb
      .from("documents")
      .select("id,title,subject,kind,storage_path,owner,created_at")
      .order("created_at", { ascending: false });
    if (!error && data) setDocs(data as Doc[]);
    setLoading(false);
  }

  useEffect(() => {
    const sb = getSupabase();
    if (sb) {
      sb.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
    }
    Promise.resolve().then(() => load());
  }, []);

  const results = useMemo(
    () =>
      docs.filter(
        (d) =>
          (kind === "الكل" || d.kind === kind) &&
          (query.trim() === "" || d.title.includes(query.trim()) || d.subject.includes(query.trim()))
      ),
    [docs, query, kind]
  );

  function publicUrl(path: string) {
    const sb = getSupabase();
    if (!sb) return "#";
    return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  async function removeDoc(doc: Doc) {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("documents").delete().eq("id", doc.id);
    if (error) {
      setMsg(`مشكلة في المسح: ${error.message}`);
      return;
    }
    await sb.storage.from(BUCKET).remove([doc.storage_path]);
    setDocs((prev) => prev.filter((d) => d.id !== doc.id));
  }

  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="library" size={22} className="inline-block ml-1" /> مكتبة الملفات</h1>
      <p className="text-[var(--text-dim)] text-sm mb-4">كتب ومذكرات وملخصات PDF — وابحث فيها بسرعة</p>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔍 ابحث عن ملف أو مادة..."
        className="w-full card p-3 mb-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
      />
      <div className="flex gap-2 mb-5 overflow-x-auto">
        {kinds.map((k) => (
          <button key={k} onClick={() => setKind(k)} className={`chip whitespace-nowrap ${kind === k ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>{k}</button>
        ))}
      </div>

      <section className="card p-4 mb-5">
        <h2 className="font-black mb-1">كتب الوزارة — الترم الأول 2026/2027</h2>
        <p className="text-xs text-[var(--text-dim)] mb-3">نسخة PDF رسمية من موقع وزارة التربية والتعليم، لكل مادة. بتفتح في تاب جديد.</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {MINISTRY_BOOKS.map((b) => (
            <a key={b.file} href={MINISTRY_BASE + b.file} target="_blank" rel="noreferrer"
              className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center gap-3">
              <Icon name="book" size={20} className="text-[var(--accent)] shrink-0" />
              <span className="flex-1 min-w-0">
                <span className="block font-bold text-sm truncate">{b.title}</span>
                <span className="block text-[11px] text-[var(--text-dim)]">{b.subject} · PDF</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="space-y-2 mb-6">
        {loading && <p className="text-center text-[var(--text-dim)] text-sm py-6">بنحمّل الملفات...</p>}
        {!loading && results.map((d) => (
          <div key={d.id} className="card p-3 flex items-center gap-3">
            <span className="text-[var(--accent)]"><Icon name="book" size={20} /></span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{d.title}</p>
              <p className="text-xs text-[var(--text-dim)]">{d.subject} • {d.kind}</p>
            </div>
            <a href={publicUrl(d.storage_path)} target="_blank" rel="noreferrer" className="chip hover:border-[var(--accent)]">
              تحميل
            </a>
            {userId && d.owner === userId && (
              <button onClick={() => removeDoc(d)} className="chip hover:border-red-400" title="امسح الملف">
                ×
              </button>
            )}
          </div>
        ))}
        {!loading && results.length === 0 && (
          <p className="text-center text-[var(--text-dim)] text-sm py-6">
            {docs.length === 0 ? "المكتبة لسه فاضية — ارفع أول ملف تحت" : `مفيش نتايج لـ «${query}»`}
          </p>
        )}
      </div>

      {configured ? (
        <Uploader userId={userId} onUploaded={(d) => setDocs((prev) => [d, ...prev])} setMsg={setMsg} />
      ) : (
        <div className="card p-5">
          <h2 className="font-black mb-1">ارفع ملفك</h2>
          <p className="text-sm text-[var(--text-dim)]">
            رفع الملفات بيشتغل لما توصّل بيانات Supabase بالمشروع.
          </p>
        </div>
      )}
      {msg && <p className="text-xs text-center text-[var(--text-dim)] mt-3 leading-relaxed">{msg}</p>}
    </div>
  );
}

function Uploader({
  userId,
  onUploaded,
  setMsg,
}: {
  userId: string | null;
  onUploaded: (d: Doc) => void;
  setMsg: (m: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [kind, setKind] = useState(uploadKinds[0]);
  const [busy, setBusy] = useState(false);
  const [fileName, setFileName] = useState("");

  async function upload() {
    const sb = getSupabase();
    const file = fileRef.current?.files?.[0];
    if (!sb || !file) {
      setMsg("اختار ملف PDF الأول");
      return;
    }
    if (!title.trim()) {
      setMsg("اكتب اسم للملف الأول");
      return;
    }
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setMsg("المكتبة للـPDF بس دلوقتي");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setMsg("الملف أكبر من 25 ميجا");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const path = `${userId}/${Date.now()}-${file.name.replace(/[^\w.\-ء-ي]/g, "_")}`;
      const { error: upErr } = await sb.storage.from(BUCKET).upload(path, file, {
        contentType: "application/pdf",
      });
      if (upErr) {
        setMsg(`الرفع مكملش: ${upErr.message}`);
        return;
      }
      const { data, error } = await sb
        .from("documents")
        .insert({ title: title.trim(), subject, kind, storage_path: path, owner: userId })
        .select("id,title,subject,kind,storage_path,owner,created_at")
        .single();
      if (error || !data) {
        setMsg(`اترفع بس ماتسجلش في القايمة: ${error?.message ?? "خطأ غير معروف"}`);
        return;
      }
      onUploaded(data as Doc);
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      setMsg("اترفع، بقى متاح ليك ولأصحابك");
    } finally {
      setBusy(false);
    }
  }

  if (!userId) {
    return (
      <div className="card p-5">
        <h2 className="font-black mb-1">ارفع ملفك</h2>
        <p className="text-sm text-[var(--text-dim)]">
          سجّل دخولك الأول من صفحة «دخول» عشان تقدر ترفع ملفات وتشاركها مع أصحابك.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="font-black mb-3">ارفع ملفك</h2>
      <div className="space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="اسم الملف (مثال: مذكرة قوانين الفيزياء — الباب الأول)"
          className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
        />
        <div className="flex gap-2">
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className="card p-2 bg-[var(--card)] text-sm flex-1">
            {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={kind} onChange={(e) => setKind(e.target.value)} className="card p-2 bg-[var(--card)] text-sm flex-1">
            {uploadKinds.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
        <label className="btn btn-ghost w-full cursor-pointer inline-flex items-center justify-center gap-2 text-sm">
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
          <Icon name="library" size={16} />
          {fileName ? fileName : "اختار ملف PDF من جهازك"}
        </label>
        <button onClick={upload} disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
          {busy ? "بنرفع..." : "ارفع الـPDF"}
        </button>
      </div>
    </div>
  );
}
