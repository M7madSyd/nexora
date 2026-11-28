"use client";

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import { MC_BOOK_CHAPTERS, MC_BOOK_PLACES, MC_BOOK_CHARS } from "@/lib/content/monte-cristo-book";
import { BADGES, completionPct, firstIncomplete, getProgress, type MCProgress } from "@/lib/monte-cristo/progress";

const NAVY = "#0b1b3a";
const NAVY2 = "#13264d";
const GOLD = "#d4af37";
const IVORY = "#f7f1e1";
const IDS = MC_BOOK_CHAPTERS.map((c) => c.id);
const SEEN = "nexora:monte-cristo-intro-seen";

function PortScene() {
  return (
    <svg viewBox="0 0 400 200" className="w-full" role="img" aria-label="ميناء مرسيليا">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1b3a" /><stop offset="1" stopColor="#e8b04b" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b3a6b" /><stop offset="1" stopColor="#0b1b3a" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#sky)" />
      <circle cx="320" cy="95" r="26" fill="#ffe08a" opacity="0.9" />
      <rect y="120" width="400" height="80" fill="url(#sea)" />
      <path d="M0 125 Q50 118 100 125 T200 125 T300 125 T400 125" stroke="#f7f1e1" strokeOpacity="0.35" fill="none" />
      <g fill="#07122a"><rect x="12" y="92" width="26" height="30" /><rect x="42" y="82" width="20" height="40" /><rect x="66" y="98" width="30" height="24" /><polygon points="12,92 25,80 38,92" /></g>
      <g transform="translate(170 62)"><path d="M0 62 L110 62 L96 82 L16 82 Z" fill="#3b2a1a" /><rect x="52" y="0" width="3" height="62" fill="#2b1d10" /><path d="M55 4 L100 40 L55 56 Z" fill={IVORY} /><path d="M52 10 L16 44 L52 56 Z" fill="#eadfc0" /></g>
    </svg>
  );
}

export default function MonteCristoHub() {
  const [p, setP] = useState<MCProgress | null>(null);
  const [intro, setIntro] = useState(false);
  const [place, setPlace] = useState<string>("marseille");
  const [side, setSide] = useState<"all" | "hero" | "friend" | "enemy">("all");

  useEffect(() => {
    setP(getProgress());
    try { if (!localStorage.getItem(SEEN)) setIntro(true); } catch { /* ignore */ }
  }, []);

  const start = () => { try { localStorage.setItem(SEEN, "1"); } catch { /* ignore */ } setIntro(false); };
  const pr = p ?? { completed: [], lastChapter: null, points: 0, badges: [], puzzles: {} };
  const pct = completionPct(IDS, pr);
  const nextId = firstIncomplete(IDS, pr);
  const done = pr.completed.length === IDS.length;
  const pl = MC_BOOK_PLACES.find((x) => x.id === place)!;
  const chars = MC_BOOK_CHARS.filter((c) => side === "all" || c.side === side);

  const card = { background: NAVY2, border: `1px solid ${GOLD}55`, borderRadius: 16 } as const;

  if (intro) {
    return (
      <div style={{ background: NAVY, color: IVORY, borderRadius: 20, overflow: "hidden", border: `1px solid ${GOLD}` }}>
        <PortScene />
        <div className="p-5 text-center">
          <p style={{ color: GOLD }} className="text-xs tracking-widest mb-1">THE COUNT OF MONTE CRISTO</p>
          <h1 className="text-2xl font-black mb-3">ميناء مرسيليا</h1>
          <p className="leading-loose text-[15px] mb-2">تدخل السفينة «فرعون» الميناء، والبحر يلمع، وعلى سطحها بحّار في التاسعة عشرة يحلم بحياة جديدة.</p>
          <p className="leading-loose text-[15px] mb-5" style={{ color: `${IVORY}cc` }}>لا يعرف إدموند دانتيس أن في الزحام عيونًا تحسده، وأن هذا اليوم هو آخر أيام حريته.</p>
          <button onClick={start} className="font-black px-8 py-3 rounded-full" style={{ background: GOLD, color: NAVY }}>ابدأ الرحلة ⚓</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: NAVY, color: IVORY, borderRadius: 20, border: `1px solid ${GOLD}66` }} className="p-4">
      <Link href="/stories" style={{ color: `${IVORY}aa` }} className="text-sm">→ كل الحكايات</Link>
      <div className="flex items-center gap-3 mt-2 mb-3">
        <span className="text-4xl">🏴‍☠️</span>
        <div>
          <h1 className="text-2xl font-black" style={{ color: GOLD }}>كونت مونتي كريستو</h1>
          <p className="text-xs" dir="ltr" style={{ textAlign: "right", color: `${IVORY}aa` }}>The Count of Monte Cristo · Secondary 3 · Ministry book 2026/2027</p>
        </div>
      </div>
      <p className="text-sm leading-loose mb-4" style={{ color: `${IVORY}dd` }}>نص القصة الإنجليزي هنا منقول من كتاب الوزارة (الفصول 1-6 ترم أول، 7-12 ترم ثاني)، مع ملخص عربي لكل فصل، ومفردات الكتاب، وأسئلة على الأحداث.</p>

      <div style={card} className="p-4 mb-4">
        <div className="flex justify-between text-sm mb-2"><span>تقدمك في الرحلة</span><span style={{ color: GOLD }}>{pct}% · {pr.points} نقطة</span></div>
        <div style={{ height: 10, background: "#0007", borderRadius: 99 }}><div style={{ width: `${pct}%`, height: 10, background: GOLD, borderRadius: 99, transition: "width .4s" }} /></div>
        {done ? (
          <p className="mt-3 text-center font-black leading-loose" style={{ color: GOLD }}>🎉 مبروك! أنهيت رحلة كونت مونتي كريستو كاملة. «Wait and hope» — انتظر وتفاءل.</p>
        ) : (
          <Link href={`/stories/monte-cristo/${nextId}`} className="block text-center mt-3 font-black py-3 rounded-xl" style={{ background: GOLD, color: NAVY }}>
            {pr.completed.length ? `كمّل من الفصل ${nextId.replace("c", "")}` : "ابدأ من الفصل الأول"} ←
          </Link>
        )}
      </div>

      <h2 className="font-black mb-2" style={{ color: GOLD }}>📖 الفصول</h2>
      <div className="space-y-2 mb-5">
        {MC_BOOK_CHAPTERS.map((c) => {
          const ok = pr.completed.includes(c.id);
          const pz = pr.puzzles[c.id];
          return (
            <Link key={c.id} href={`/stories/monte-cristo/${c.id}`} style={card} className="p-3 flex items-center gap-3">
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-black" style={{ background: ok ? GOLD : "#0006", color: ok ? NAVY : IVORY, border: `1px solid ${GOLD}` }}>{ok ? "✓" : c.n}</span>
              <div className="flex-1">
                <p className="font-bold">{c.titleAr}</p>
                <p className="text-xs" dir="ltr" style={{ textAlign: "right", color: `${IVORY}99` }}>Chapter {c.n}: {c.title} · Term {c.term}</p>
              </div>
              {pz && <span className="text-xs" style={{ color: GOLD }}>🧩 {pz.solved}/{pz.total}</span>}
            </Link>
          );
        })}
      </div>

      <h2 className="font-black mb-2" style={{ color: GOLD }}>🗺️ خريطة الأحداث</h2>
      <div style={card} className="p-3 mb-5">
        <svg viewBox="0 0 100 100" className="w-full" style={{ background: "#0a1a38", borderRadius: 12 }}>
          <path d="M5 95 L5 10 L95 10" stroke="#ffffff10" fill="none" />
          {MC_BOOK_PLACES.map((x) => (
            <g key={x.id} onClick={() => setPlace(x.id)} style={{ cursor: "pointer" }}>
              <circle cx={x.x} cy={x.y} r={place === x.id ? 6 : 4.5} fill={place === x.id ? GOLD : "#8fa6d8"} stroke={IVORY} strokeWidth="0.6" />
              <text x={x.x} y={x.y - 8} fontSize="5" fill={IVORY} textAnchor="middle">{x.name}</text>
            </g>
          ))}
        </svg>
        <p className="text-[11px] mt-1" style={{ color: `${IVORY}88` }}>خريطة تخطيطية للأحداث وليست جغرافية دقيقة. اضغط على المكان.</p>
        <div className="mt-2">
          <p className="font-black" style={{ color: GOLD }}>{pl.name} <span className="text-xs" dir="ltr" style={{ color: `${IVORY}99` }}>{pl.nameEn}</span></p>
          <p className="text-sm leading-loose">{pl.desc}</p>
          <p className="text-xs mt-1" style={{ color: `${IVORY}99` }}>الفصول: {pl.chapters.map((c) => c.replace("c", "")).join("، ")}</p>
        </div>
      </div>

      <h2 className="font-black mb-2" style={{ color: GOLD }}>🎭 الشخصيات</h2>
      <div className="flex gap-2 mb-2 flex-wrap">
        {([["all", "الكل"], ["hero", "البطل"], ["friend", "الأوفياء"], ["enemy", "الخصوم"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setSide(k)} className="text-xs px-3 py-1 rounded-full" style={{ background: side === k ? GOLD : "#0006", color: side === k ? NAVY : IVORY, border: `1px solid ${GOLD}66` }}>{l}</button>
        ))}
      </div>
      <div className="grid gap-2 mb-5">
        {chars.map((c) => (
          <div key={c.nameEn} style={card} className="p-3">
            <p className="font-black">{c.side === "enemy" ? "🗡️" : c.side === "hero" ? "👑" : "🤝"} {c.name}</p>
            <p className="text-xs" dir="ltr" style={{ textAlign: "right", color: `${IVORY}99` }}>{c.nameEn}</p>
            <p className="text-sm leading-loose mt-1">{c.role}</p>
          </div>
        ))}
      </div>

      <h2 className="font-black mb-2" style={{ color: GOLD }}>🏅 الشارات</h2>
      <div className="grid grid-cols-2 gap-2">
        {BADGES.map((b) => {
          const has = pr.badges.includes(b.id);
          return (
            <div key={b.id} style={{ ...card, opacity: has ? 1 : 0.6 }} className="p-3 text-center">
              <div className="text-3xl">{b.icon}</div>
              <p className="font-bold text-sm">{b.title}</p>
              <p className="text-[11px]" style={{ color: `${IVORY}aa` }}>{has ? "✓ " : ""}{b.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
