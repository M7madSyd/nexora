"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function SemiconductorLab() {
  const [mode, setMode] = useState<"doping" | "diode" | "curve" | "transistor">("diode");
  const [doping, setDoping] = useState<"pure" | "p" | "n">("n");
  const [bias, setBias] = useState<"forward" | "reverse">("forward");
  const [voltage, setVoltage] = useState(0.7);
  const [baseOn, setBaseOn] = useState(true);

  const reset = () => { setMode("diode"); setDoping("n"); setBias("forward"); setVoltage(0.7); setBaseOn(true); };

  // منحنى الدايود (سيليكون): أمامي I ≈ I0(exp(V/0.026)-1) مبسط بركبة عند 0.7؛ عكسي: تسريب ضئيل حتى الانهيار
  const diodeCurrent = (v: number) => (v < 0.5 ? v * 0.02 : Math.pow((v - 0.5) / 0.2, 3)); // mA تقريبي تعليمي
  const iNow = bias === "forward" ? diodeCurrent(voltage) : 0.002;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل أشباه الموصلات: التطعيم والوصلة والترانزستور</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">بلورة سيليكون نقية ومطعّمة، دايود في الانحيازين، منحنى الخاصية، والترانزستور كمفتاح إلكتروني</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("doping")} className={`chip text-sm ${mode === "doping" ? "bg-[var(--accent)] text-white" : ""}`}>🧪 التطعيم P و N</button>
        <button onClick={() => setMode("diode")} className={`chip text-sm ${mode === "diode" ? "bg-[var(--accent)] text-white" : ""}`}>🔌 الوصلة والانحياز</button>
        <button onClick={() => setMode("curve")} className={`chip text-sm ${mode === "curve" ? "bg-[var(--accent)] text-white" : ""}`}>📈 منحنى الدايود</button>
        <button onClick={() => setMode("transistor")} className={`chip text-sm ${mode === "transistor" ? "bg-[var(--accent)] text-white" : ""}`}>🎚️ الترانزستور مفتاح</button>
      </div>

      {mode === "doping" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setDoping("pure")} className={`chip text-sm ${doping === "pure" ? "bg-[var(--accent)] text-white" : ""}`}>نقية</button>
              <button onClick={() => setDoping("n")} className={`chip text-sm ${doping === "n" ? "bg-[var(--accent)] text-white" : ""}`}>N (خماسي)</button>
              <button onClick={() => setDoping("p")} className={`chip text-sm ${doping === "p" ? "bg-[var(--accent)] text-white" : ""}`}>P (ثلاثي)</button>
            </div>
            <svg viewBox="0 0 300 170" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* شبكة بلورية 4x3 */}
              {[0, 1, 2, 3].map((col) =>
                [0, 1, 2].map((row) => {
                  const x = 55 + col * 60, y = 35 + row * 50;
                  const isDopant = doping !== "pure" && col === 2 && row === 1;
                  return (
                    <g key={`${col}-${row}`}>
                      <circle cx={x} cy={y} r={13} fill={isDopant ? (doping === "n" ? "#3b82f6" : "#ef4444") : "var(--border)"} opacity={isDopant ? 0.9 : 0.6} />
                      <text x={x} y={y + 4} fontSize="9" textAnchor="middle" fill="var(--text)" fontWeight="bold">
                        {isDopant ? (doping === "n" ? "Sb" : "B") : "Si"}
                      </text>
                    </g>
                  );
                })
              )}
              {/* حاملات الشحنة */}
              {doping === "n" && (
                <g>
                  {[0, 1, 2].map((k) => (
                    <circle key={k} r={4} fill="#3b82f6">
                      <animateMotion dur={`${2 + k * 0.7}s`} repeatCount="indefinite" path={`M ${60 + k * 70} 145 h 50`} />
                    </circle>
                  ))}
                  <text x={150} y={165} fontSize="9" fill="#3b82f6" textAnchor="middle">إلكترونات حرة (الأغلبية) — سالبة</text>
                </g>
              )}
              {doping === "p" && (
                <g>
                  {[0, 1, 2].map((k) => (
                    <circle key={k} r={4} fill="none" stroke="#ef4444" strokeWidth={2}>
                      <animateMotion dur={`${2.3 + k * 0.7}s`} repeatCount="indefinite" path={`M ${110 + k * 70} 145 h -50`} />
                    </circle>
                  ))}
                  <text x={150} y={165} fontSize="9" fill="#ef4444" textAnchor="middle">فجوات موجبة (الأغلبية)</text>
                </g>
              )}
              {doping === "pure" && (
                <text x={150} y={155} fontSize="9" fill="var(--text-dim)" textAnchor="middle">روابط تكافؤية مكتملة — حاملات قليلة جدًا عند درجة حرارة الغرفة</text>
              )}
            </svg>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">{doping === "pure" ? "⚪ البلورة النقية:" : doping === "n" ? "🔵 شبه الموصل N:" : "🔴 شبه الموصل P:"}</p>
              <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                {doping === "pure" && (<>
                  <li>السيليكون رباعي التكافؤ: كل ذرة ترتبط بـ 4 جيران بروابط تكافؤية.</li>
                  <li>موصليته ضعيفة عند درجة الحرارة العادية وتزيد بارتفاع الحرارة (معامل حراري سالب للمقاومة).</li>
                </>)}
                {doping === "n" && (<>
                  <li>تطعيم بعنصر <b>خماسي</b> التكافؤ (فوسفور/زرنيخ/أنتيمون): 4 إلكترونات للروابط + إلكترون خامس حر.</li>
                  <li>الأغلبية: إلكترونات (سالبة) — والبلورة ككل متعادلة كهربيًا!</li>
                  <li>الأقلية: فجوات (ناتجة من التوليد الحراري).</li>
                </>)}
                {doping === "p" && (<>
                  <li>تطعيم بعنصر <b>ثلاثي</b> التكافؤ (بورون/ألومنيوم): 3 روابط فقط + فجوة موجبة.</li>
                  <li>الأغلبية: فجوات (موجبة) — والبلورة ككل متعادلة كهربيًا!</li>
                  <li>الأقلية: إلكترونات حرة.</li>
                </>)}
              </ul>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
              ⚠️ فخ امتحان: البلورة المطعمة (N أو P) متعادلة شحنيًا — التطعيم بيغير نوع حاملات الأغلبية مش الشحنة الكلية.
            </div>
          </div>
        </div>
      )}

      {mode === "diode" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setBias("forward")} className={`chip text-sm ${bias === "forward" ? "bg-[var(--accent)] text-white" : ""}`}>انحياز أمامي</button>
              <button onClick={() => setBias("reverse")} className={`chip text-sm ${bias === "reverse" ? "bg-[var(--accent)] text-white" : ""}`}>انحياز عكسي</button>
            </div>
            <svg viewBox="0 0 340 170" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* الوصلة */}
              <rect x={120} y={45} width={45} height={60} fill="#ef4444" opacity={0.25} />
              <text x={142} y={80} fontSize="12" textAnchor="middle" fill="#ef4444" fontWeight="bold">P</text>
              <rect x={165} y={45} width={45} height={60} fill="#3b82f6" opacity={0.25} />
              <text x={188} y={80} fontSize="12" textAnchor="middle" fill="#3b82f6" fontWeight="bold">N</text>
              {/* منطقة الاستنزاف */}
              <rect x={158} y={45} width={bias === "forward" ? 14 : 40} height={60} fill="var(--border)" opacity={0.35}>
                <animate attributeName="x" values={bias === "forward" ? "158;160;158" : "158;152;158"} dur="2s" repeatCount="indefinite" />
              </rect>
              <text x={165} y={122} fontSize="8" fill="var(--text-dim)" textAnchor="middle">منطقة الاستنزاف {bias === "forward" ? "(تضيق)" : "(تتسع)"}</text>
              {/* البطارية */}
              <g>
                <line x1={60} y1={70} x2={60} y2={80} stroke="var(--text)" strokeWidth={bias === "forward" ? 4 : 1.5} />
                <line x1={72} y1={60} x2={72} y2={90} stroke="var(--text)" strokeWidth={bias === "forward" ? 1.5 : 4} />
                <text x={45} y={78} fontSize="10" fill="var(--text)">{bias === "forward" ? "+" : "−"}</text>
                <text x={78} y={78} fontSize="10" fill="var(--text)">{bias === "forward" ? "−" : "+"}</text>
              </g>
              {/* الأسلاك */}
              <line x1={72} y1={75} x2={120} y2={75} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={210} y1={75} x2={280} y2={75} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={280} y1={75} x2={280} y2={130} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={280} y1={130} x2={66} y2={130} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={66} y1={130} x2={66} y2={75} stroke="var(--text)" strokeWidth={1.5} />
              {/* لمبة */}
              <circle cx={170} cy={130} r={12} fill="none" stroke="var(--text)" strokeWidth={1.5} />
              <line x1={161} y1={121} x2={179} y2={139} stroke="var(--text)" strokeWidth={1} />
              <line x1={179} y1={121} x2={161} y2={139} stroke="var(--text)" strokeWidth={1} />
              {bias === "forward" && (
                <circle cx={170} cy={130} r={15} fill="#fbbf24" opacity={0.5}>
                  <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1s" repeatCount="indefinite" />
                </circle>
              )}
              {/* حاملات تتحرك في الأمامي */}
              {bias === "forward" && [0, 1, 2].map((k) => (
                <circle key={k} r={3.5} fill="#22c55e">
                  <animateMotion dur={`${1.5 + k * 0.4}s`} repeatCount="indefinite" path="M 85 75 H 250" />
                </circle>
              ))}
            </svg>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">حالة الدايود</p>
              <p className="text-2xl font-black grad-text">{bias === "forward" ? "✅ يمرر التيار (ON)" : "🚫 لا يمرر التيار (OFF)"}</p>
              <p className="text-xs text-[var(--text-dim)] mt-1">
                {bias === "forward"
                  ? "الموجب على P والسالب على N ⇒ يدفع حاملات الأغلبية نحو الوصلة ⇒ الاستنزاف تضيق ⇒ تيار يمر (جهد عتبة ~0.7V للسيليكون، 0.3V للجرمانيوم)"
                  : "السالب على P والموجب على N ⇒ يسحب حاملات الأغلبية بعيدًا ⇒ الاستنزاف تتسع ⇒ تيار تسريب ضئيل جدًا (حاملات الأقلية)"}
              </p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
              الدايود = وصلة P-N واحدة — صمام أحادي الاتجاه: يمرر في الأمامي ويقفل في العكسي. استخدامه الأشهر: تقويم التيار المتردد (تحويل AC لـ DC).
            </div>
          </div>
        </div>
      )}

      {mode === "curve" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>الجهد الأمامي V</span><span className="text-[var(--accent)]">{voltage.toFixed(2)} V</span></label>
              <input type="range" min={0} max={1} step={0.02} value={voltage} onChange={(e) => setVoltage(+e.target.value)} />
            </div>
            <svg viewBox="0 0 320 190" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] mt-2">
              <line x1={160} y1={15} x2={160} y2={175} stroke="var(--border)" strokeWidth={1.5} />
              <line x1={25} y1={140} x2={305} y2={140} stroke="var(--border)" strokeWidth={1.5} />
              <text x={305} y={130} fontSize="10" fill="var(--text-dim)" textAnchor="end">V ←</text>
              <text x={150} y={30} fontSize="10" fill="var(--text-dim)" textAnchor="end">I</text>
              <text x={245} y={152} fontSize="9" fill="var(--text-dim)">أمامي</text>
              <text x={60} y={152} fontSize="9" fill="var(--text-dim)">عكسي</text>
              {/* المنحنى الأمامي: ركبة عند ~0.7 */}
              <path d="M 160 140 Q 230 138 250 100 T 290 25" fill="none" stroke="#22c55e" strokeWidth={2.5} />
              {/* العكسي: خط شبه أفقي ثم انهيار */}
              <path d="M 160 140 Q 100 143 55 143 Q 40 143 38 160" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <text x={45} y={178} fontSize="8" fill="#ef4444">انهيار (V كبير عكسيًا)</text>
              <text x={222} y={158} fontSize="9" fill="#22c55e">0.7 V</text>
              <line x1={228} y1={140} x2={228} y2={145} stroke="#22c55e" strokeWidth={2} />
              {/* نقطة التشغيل الحالية */}
              <circle cx={160 + (voltage / 1) * 125} cy={140 - Math.min(iNow * 22, 118)} r={5} fill="var(--accent)" stroke="#fff" strokeWidth={1.5} />
            </svg>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">التيار المار عند V = {voltage.toFixed(2)} V</p>
              <p className="text-2xl font-black grad-text">{iNow.toFixed(2)} mA</p>
              <p className="text-xs text-[var(--text-dim)]">{voltage < 0.5 ? "تحت جهد العتبة — تيار شبه معدوم" : voltage < 0.7 ? "عند الركبة — بداية التوصيل الحقيقي" : "فوق 0.7V — توصيل كامل وتيار يزيد بسرعة"}</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">📌 قراءة المنحنى:</p>
              <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                <li>أمامي: تيار مهمل حتى جهد العتبة (0.7V سيليكون / 0.3V جرمانيوم)، بعدها ينفجر تصاعديًا.</li>
                <li>عكسي: تيار تسريب بالميكروأمبير ثابت تقريبًا (حاملات الأقلية) حتى <b>جهد الانهيار</b>.</li>
                <li>دايود زينر مصمم يشتغل في منطقة الانهيار بأمان — مثبت جهد.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {mode === "transistor" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <button onClick={() => setBaseOn(!baseOn)} className={`chip text-sm ${baseOn ? "bg-[var(--accent)] text-white" : ""}`}>{baseOn ? "🔵 تيار القاعدة: موجود" : "⚪ تيار القاعدة: معدوم"}</button>
            </div>
            <svg viewBox="0 0 320 180" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* رمز الترانزستور NPN */}
              <circle cx={150} cy={95} r={32} fill="none" stroke="var(--text)" strokeWidth={1.5} />
              <line x1={140} y1={75} x2={140} y2={115} stroke="var(--text)" strokeWidth={3} />
              <line x1={140} y1={85} x2={165} y2={62} stroke="var(--text)" strokeWidth={2} />
              <line x1={140} y1={105} x2={165} y2={128} stroke="var(--text)" strokeWidth={2} />
              <line x1={165} y1={128} x2={158} y2={122} stroke="var(--text)" strokeWidth={2} />
              <line x1={165} y1={128} x2={165} y2={119} stroke="var(--text)" strokeWidth={2} />
              <text x={172} y={60} fontSize="9" fill="var(--text-dim)">المجمع C</text>
              <text x={172} y={140} fontSize="9" fill="var(--text-dim)">الباعث E</text>
              <text x={100} y={80} fontSize="9" fill="var(--text-dim)">القاعدة B</text>
              {/* دائرة القاعدة */}
              <line x1={30} y1={95} x2={140} y2={95} stroke="var(--text)" strokeWidth={1.5} />
              <rect x={55} y={90} width={26} height={10} fill="none" stroke="var(--text)" strokeWidth={1.2} />
              <text x={68} y={84} fontSize="8" fill="var(--text-dim)" textAnchor="middle">R</text>
              {/* مفتاح القاعدة */}
              <line x1={30} y1={95} x2={30} y2={150} stroke="var(--text)" strokeWidth={1.5} />
              {baseOn ? (
                <line x1={30} y1={150} x2={58} y2={150} stroke="#22c55e" strokeWidth={2} />
              ) : (
                <line x1={30} y1={150} x2={55} y2={138} stroke="#ef4444" strokeWidth={2} />
              )}
              <line x1={60} y1={150} x2={95} y2={150} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={95} y1={150} x2={165} y2={150} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={165} y1={150} x2={165} y2={128} stroke="var(--text)" strokeWidth={1.5} />
              {/* دائرة المجمع */}
              <line x1={165} y1={62} x2={165} y2={30} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={165} y1={30} x2={250} y2={30} stroke="var(--text)" strokeWidth={1.5} />
              {/* لمبة الحمل */}
              <circle cx={250} cy={55} r={14} fill="none" stroke="var(--text)" strokeWidth={1.5} />
              <line x1={250} y1={30} x2={250} y2={41} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={250} y1={69} x2={250} y2={150} stroke="var(--text)" strokeWidth={1.5} />
              <line x1={250} y1={150} x2={165} y2={150} stroke="var(--text)" strokeWidth={1.5} opacity={0.4} />
              {baseOn && (
                <>
                  <circle cx={250} cy={55} r={17} fill="#fbbf24" opacity={0.55}>
                    <animate attributeName="opacity" values="0.35;0.75;0.35" dur="1s" repeatCount="indefinite" />
                  </circle>
                  {[0, 1].map((k) => (
                    <circle key={k} r={3} fill="#22c55e">
                      <animateMotion dur={`${1.2 + k * 0.5}s`} repeatCount="indefinite" path="M 250 150 V 70" />
                    </circle>
                  ))}
                </>
              )}
              <text x={250} y={88} fontSize="8" fill="var(--text-dim)" textAnchor="middle">الحمل</text>
            </svg>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">حالة المفتاح</p>
              <p className="text-2xl font-black grad-text">{baseOn ? "✅ ON — اللمبة منورة" : "🚫 OFF — اللمبة مطفية"}</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">🎚️ الترانزستور كمفتاح:</p>
              <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                <li>تيار قاعدة صغير (ميكروأمبير) يتحكم في تيار مجمع كبير (مللي أمبير) ⇒ مفتاح إلكتروني بلا أجزاء متحركة.</li>
                <li>قاعدة بلا تيار ⇒ الوصلة مقفولة ⇒ لا تيار مجمع ⇒ الحمل مطفي (cut-off).</li>
                <li>قاعدة عليها تيار ⇒ الترانزستور يشبع (saturation) ⇒ تيار كبير ⇒ الحمل يشتغل.</li>
                <li>دي فكرة عمل مليارات الترانزستورات جوه المعالج — ومنها البوابات المنطقية في التجربة الجاية.</li>
              </ul>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
              النظام الثنائي: الحالتان ON/OFF = 1/0 — أساس كل الدوائر الرقمية.
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>شبه الموصل النقي مقاومته تقل بارتفاع الحرارة (عكس الفلزات) — دي أشهر مقارنة امتحانية.</li>
          <li>الوصلة الثنائية بتتكون لما P تلتقي N: الإلكترونات تهاجر من N لـ P وتتكون منطقة استنزاف خالية من الحاملات + جهد حاجز داخلي.</li>
          <li>⚠️ فخ: في الانحياز الأمامي منطقة الاستنزاف <b>تضيق</b> مش تتسع — راجعها في الرسم المتحرك فوق.</li>
          <li>الترانزستور = وصلتان (NPN أو PNP): باعث شديد التطعيم، قاعدة رقيقة جدًا وخفيفة التطعيم، مجمع كبير لتبديد الحرارة.</li>
        </ul>
      </div>
    </div>
  );
}
