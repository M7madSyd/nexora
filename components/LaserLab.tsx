"use client";

import { useState } from "react";
import Icon from "./Icon";

const LASERS: Record<string, { name: string; nm: number; color: string; use: string }> = {
  hene: { name: "هيليوم-نيون", nm: 632.8, color: "#ef4444", use: "المؤشرات الضوئية وأجهزة القياس والتجارب المعملية" },
  ruby: { name: "الياقوت (روبي)", nm: 694.3, color: "#dc2626", use: "أول ليزر في التاريخ (مايمان 1960) — الحفر واللحام" },
  co2: { name: "ثاني أكسيد الكربون", nm: 10600, color: "#a3a3a3", use: "القطع واللحام الصناعي والجراحة (تحت أحمر — لا يُرى)" },
  diode: { name: "ليزر الدايود", nm: 650, color: "#f87171", use: "قارئ الأقراص وطابعات الليزر والألياف الضوئية" },
};

export default function LaserLab() {
  const [mode, setMode] = useState<"emission" | "levels" | "device">("emission");
  const [emissionType, setEmissionType] = useState<"spont" | "stim">("stim");
  const [laser, setLaser] = useState<keyof typeof LASERS>("hene");

  const reset = () => { setMode("emission"); setEmissionType("stim"); setLaser("hene"); };

  const L = LASERS[laser];
  const photonE = 1240 / L.nm; // eV

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الليزر: الانبعاث المستحث والانعكاس السكاني</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">من فوتون واحد لشعاع متماسك: تلقائي × مستحث، انعكاس سكاني، ومكونات أنبوبة الليزر</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("emission")} className={`chip text-sm ${mode === "emission" ? "bg-[var(--accent)] text-white" : ""}`}>✨ الانبعاث التلقائي والمستحث</button>
        <button onClick={() => setMode("levels")} className={`chip text-sm ${mode === "levels" ? "bg-[var(--accent)] text-white" : ""}`}>📊 الانعكاس السكاني</button>
        <button onClick={() => setMode("device")} className={`chip text-sm ${mode === "device" ? "bg-[var(--accent)] text-white" : ""}`}>🔬 مكونات الليزر</button>
      </div>

      {mode === "emission" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setEmissionType("spont")} className={`chip text-sm ${emissionType === "spont" ? "bg-[var(--accent)] text-white" : ""}`}>تلقائي</button>
              <button onClick={() => setEmissionType("stim")} className={`chip text-sm ${emissionType === "stim" ? "bg-[var(--accent)] text-white" : ""}`}>مستحث</button>
            </div>
            <svg viewBox="0 0 320 180" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* مستويان */}
              <line x1={40} x2={160} y1={40} y2={40} stroke="var(--border)" strokeWidth={2.5} />
              <text x={166} y={44} fontSize="10" fill="var(--text-dim)">E₂ (مستقر نسبيًا)</text>
              <line x1={40} x2={160} y1={140} y2={140} stroke="var(--border)" strokeWidth={2.5} />
              <text x={166} y={144} fontSize="10" fill="var(--text-dim)">E₁ (أرضي)</text>
              {/* الإلكترون */}
              <circle cx={100} cy={emissionType === "stim" ? 40 : 40} r={6} fill="#3b82f6">
                {emissionType === "stim" && <animate attributeName="cy" values="40;140" dur="1.6s" repeatCount="indefinite" />}
                {emissionType === "spont" && <animate attributeName="cy" values="40;40;140" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />}
              </circle>
              {emissionType === "stim" && (
                <g>
                  {/* الفوتون المحفز الداخل */}
                  <path d="M 30 100 q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0 q 6 8 12 0" fill="none" stroke="#f59e0b" strokeWidth={2}>
                    <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.4;1" dur="1.6s" repeatCount="indefinite" />
                  </path>
                  <text x={30} y={88} fontSize="9" fill="#f59e0b">فوتون محفز hν</text>
                  {/* فوتونان متماثلان خارجان */}
                  {[0, 1].map((k) => (
                    <path key={k} d={`M 175 ${118 + k * 16} q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0 q 6 8 12 0`} fill="none" stroke="#a855f7" strokeWidth={2}>
                      <animate attributeName="opacity" values="0;0;1;1" keyTimes="0;0.4;0.6;1" dur="1.6s" repeatCount="indefinite" />
                    </path>
                  ))}
                  <text x={245} y={122} fontSize="9" fill="#a855f7" fontWeight="bold">فوتونان</text>
                  <text x={245} y={140} fontSize="8" fill="var(--text-dim)">متماثلان تمامًا</text>
                </g>
              )}
              {emissionType === "spont" && (
                <g>
                  <path d="M 120 90 q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0" fill="none" stroke="#a855f7" strokeWidth={2}>
                    <animate attributeName="opacity" values="0;0;1;1" keyTimes="0;0.5;0.7;1" dur="2.4s" repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;0 0;40 -25;80 -50" keyTimes="0;0.5;0.75;1" dur="2.4s" repeatCount="indefinite" />
                  </path>
                  <text x={205} y={55} fontSize="9" fill="#a855f7">فوتون في اتجاه عشوائي</text>
                </g>
              )}
            </svg>
          </div>
          <div className="space-y-3">
            {emissionType === "stim" ? (
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
                <p className="font-bold mb-1">⚡ الانبعاث المستحث — أساس الليزر:</p>
                <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                  <li>فوتون طاقته hν = E₂−E₁ بالظبط يعدّي جنب ذرة مثارة ⇒ يحفزها تنزل وتطلع فوتون تاني.</li>
                  <li>الفوتونان الخارجان <b>متماثلان</b>: نفس التردد، نفس الاتجاه، نفس الطور، نفس الاستقطاب — دي خاصية التماسك.</li>
                  <li>الفوتونان يحفزا ذرتين ⇒ 4، ثم 8... تضخيم متسلسل = <b>L</b>ight <b>A</b>mplification by <b>S</b>timulated <b>E</b>mission of <b>R</b>adiation.</li>
                </ul>
              </div>
            ) : (
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
                <p className="font-bold mb-1">💡 الانبعاث التلقائي — الضوء العادي:</p>
                <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                  <li>الذرة المثارة تنزل لوحدها بعد زمن عشوائي وتطلع فوتون في اتجاه عشوائي وطور عشوائي.</li>
                  <li>ده اللي بيحصل في المصباح العادي والشمس — ضوء غير متماسك في كل الاتجاهات.</li>
                  <li>الفوتونات مش متطابقة في الطور ⇒ مفيش تضخيم ممكن.</li>
                </ul>
              </div>
            )}
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">شرط حدوث الانبعاث المستحث</p>
              <p className="text-lg font-black grad-text" dir="ltr">hν = E₂ − E₁</p>
              <p className="text-xs text-[var(--text-dim)]">فوتون بأي طاقة تانية يعدّي من غير ما يحفز حاجة</p>
            </div>
          </div>
        </div>
      )}

      {mode === "levels" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <p className="text-sm font-bold mb-2">نظام المستويات الثلاثة (زي الياقوت) — هكذا يتحقق الانعكاس السكاني:</p>
            <svg viewBox="0 0 320 190" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              <line x1={40} x2={200} y1={30} y2={30} stroke="var(--border)" strokeWidth={2.5} />
              <text x={206} y={34} fontSize="10" fill="var(--text-dim)">E₃ (نطاق ضخ)</text>
              <line x1={40} x2={200} y1={85} y2={85} stroke="#f59e0b" strokeWidth={3} />
              <text x={206} y={89} fontSize="10" fill="#f59e0b">E₂ (شبه مستقر!)</text>
              <line x1={40} x2={200} y1={160} y2={160} stroke="var(--border)" strokeWidth={2.5} />
              <text x={206} y={164} fontSize="10" fill="var(--text-dim)">E₁ (أرضي)</text>
              {/* ضخ */}
              <line x1={70} y1={160} x2={70} y2={30} stroke="#3b82f6" strokeWidth={2} markerEnd="url(#arrLz)" strokeDasharray="4 3" />
              <text x={48} y={100} fontSize="9" fill="#3b82f6">ضخ ضوئي</text>
              {/* هبوط سريع غير إشعاعي */}
              <line x1={120} y1={30} x2={120} y2={85} stroke="#22c55e" strokeWidth={2} markerEnd="url(#arrLz)" strokeDasharray="2 3" />
              <text x={126} y={52} fontSize="8" fill="#22c55e">هبوط سريع بلا إشعاع (~10⁻⁸ ث)</text>
              {/* انتقال الليزر */}
              <line x1={170} y1={85} x2={170} y2={160} stroke="#ef4444" strokeWidth={2.5} markerEnd="url(#arrLz)" />
              <text x={176} y={128} fontSize="9" fill="#ef4444" fontWeight="bold">انتقال الليزر</text>
              <defs>
                <marker id="arrLz" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="var(--text-dim)" />
                </marker>
              </defs>
              {/* ذرات متراكمة في E2 */}
              {[0, 1, 2, 3].map((k) => (
                <circle key={k} cx={55 + k * 12} cy={85} r={4} fill="#f59e0b" />
              ))}
            </svg>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">📊 الانعكاس السكاني:</p>
              <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                <li>طبيعي: معظم الذرات في المستوى الأدنى (N₁ &gt; N₂) ⇒ أي فوتون يتيمتص بدل ما يحفز.</li>
                <li>الانعكاس السكاني = تعداد المستوى الأعلى يبقى <b>أكبر</b> من الأدنى (N₂ &gt; N₁) — شرط أساسي لتشغيل الليزر.</li>
                <li>بيتحقق بوجود <b>مستوى شبه مستقر</b> (عمر طويل ~10⁻³ ث): الضخ يرفع الذرات لـ E₃، تهبط بسرعة لـ E₂ وتتجمع هناك.</li>
                <li>الضخ ممكن يكون ضوئيًا (فلاش)، أو كهربيًا (تفريغ غازي في He-Ne)، أو كيميائيًا.</li>
              </ul>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
              ⚠️ فخ امتحان: مستويان فقط لا يكفيان أبدًا للانعكاس السكاني (الضخ بينهما يساوي الامتصاص مع الانبعاث) — لازم 3 مستويات على الأقل.
            </div>
          </div>
        </div>
      )}

      {mode === "device" && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {(Object.keys(LASERS) as (keyof typeof LASERS)[]).map((k) => (
              <button key={k} onClick={() => setLaser(k)} className={`chip text-sm ${laser === k ? "bg-[var(--accent)] text-white" : ""}`}>{LASERS[k].name}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <svg viewBox="0 0 400 170" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
                {/* الأنبوبة */}
                <rect x={60} y={70} width={280} height={30} rx={15} fill="none" stroke="var(--border)" strokeWidth={2.5} />
                <text x={200} y={60} fontSize="9" fill="var(--text-dim)" textAnchor="middle">وسط نشط ({L.name}) + مصدر ضخ</text>
                {/* مرآة عاكسة كليًا */}
                <rect x={45} y={62} width={10} height={46} rx={3} fill="#94a3b8" />
                <text x={50} y={125} fontSize="9" fill="var(--text-dim)" textAnchor="middle">مرآة عاكسة 100%</text>
                {/* مرآة نصف نافذة */}
                <rect x={345} y={62} width={8} height={46} rx={3} fill="#94a3b8" opacity={0.45} />
                <text x={349} y={125} fontSize="9" fill="var(--text-dim)" textAnchor="middle">مرآة نصف نافذة (~99%)</text>
                {/* فوتونات متذبذبة */}
                {[0, 1].map((k) => (
                  <path key={k} d={`M 60 ${78 + k * 12} h 285`} fill="none" stroke={L.color} strokeWidth={1.8} strokeDasharray="14 10">
                    <animate attributeName="stroke-dashoffset" from="0" to="-48" dur={`${1.6 + k * 0.5}s`} repeatCount="indefinite" />
                  </path>
                ))}
                {/* الشعاع الخارج */}
                <line x1={353} y1={85} x2={398} y2={85} stroke={L.color} strokeWidth={4}>
                  <animate attributeName="opacity" values="0.7;1;0.7" dur="0.8s" repeatCount="indefinite" />
                </line>
                <text x={375} y={75} fontSize="9" fill={L.color} fontWeight="bold" textAnchor="middle">شعاع الليزر</text>
                <text x={200} y={155} fontSize="10" fill="var(--text-dim)" textAnchor="middle">الفوتونات بتتردد بين المرآتين فبتكبر سلسلة الانبعاث المستحث — وجزء يخرج من المرآة نصف النافذة</text>
              </svg>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                  <p className="text-xs text-[var(--text-dim)]">الطول الموجي</p>
                  <p className="text-lg font-black" style={{ color: L.color }} dir="ltr">{L.nm} nm</p>
                </div>
                <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                  <p className="text-xs text-[var(--text-dim)]">طاقة الفوتون</p>
                  <p className="text-lg font-black grad-text" dir="ltr">{photonE.toFixed(2)} eV</p>
                </div>
              </div>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
                <p className="text-xs text-[var(--text-dim)]">التطبيقات</p>
                <p className="font-bold">{L.use}</p>
              </div>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
                مكونات أي ليزر: وسط نشط (ذرات قابلة للانعكاس السكاني) + مصدر ضخ + مرآتان (واحدة نصف نافذة) يكونان <b>الرنان البصري</b>.
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>خصائص شعاع الليزر: متماسك، أحادي اللون (تردد واحد تقريبًا)، شديد التوازي (اتساع ضئيل)، شديد الشدة — كلها نتيجة الانبعاث المستحث.</li>
          <li>مثال محلول: ليزر He-Ne λ=632.8 نانومتر ⇒ طاقة الفوتون = 1240/632.8 ≈ 1.96 eV — جرّبها في تبويب المكونات.</li>
          <li>في ليزر He-Ne: تفريغ كهربي يثير ذرات الهيليوم، وهي بدورها تنقل الطاقة بالتصادم لذرات النيون (مستويات متقاربة) — النيون هو صاحب الانتقال الليزري.</li>
          <li>⚠️ فخ امتحان: المرآة نصف النافذة مش عيب — هي اللي بتطلع الشعاع، ولازم تعكس النسبة الأكبر عشان التضخيم يستمر.</li>
        </ul>
      </div>
    </div>
  );
}
