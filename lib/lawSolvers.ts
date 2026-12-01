// حلّالة القوانين خطوة بخطوة (كتاب الوزارة 3ث): الطالب يدخل المعطيات ويشوف القانون والتعويض والنتيجة
export type LawInput = { key: string; label: string; unit: string; def?: number };
export type LawResult = { label: string; value: string; unit: string; steps: string[] };
export type LawDef = {
  id: string;
  name: string;
  chapter: string; // ch1..ch8
  law: string;
  inputs: LawInput[];
  solve: (v: Record<string, number>) => LawResult;
};

const f = (x: number, d = 3) => {
  const r = Math.abs(x) >= 1e4 || (Math.abs(x) < 1e-3 && x !== 0) ? x.toExponential(3) : +x.toFixed(d);
  return String(r);
};

export const LAWS: LawDef[] = [
  {
    id: "ohm", name: "قانون أوم (شدة التيار)", chapter: "ch1", law: "I = V ÷ R",
    inputs: [
      { key: "V", label: "فرق الجهد V", unit: "فولت", def: 12 },
      { key: "R", label: "المقاومة R", unit: "أوم", def: 6 },
    ],
    solve: ({ V, R }) => ({
      label: "شدة التيار I", value: f(V / R), unit: "أمبير",
      steps: [`القانون: I = V ÷ R`, `التعويض: I = ${f(V)} ÷ ${f(R)}`, `I = ${f(V / R)} أمبير`],
    }),
  },
  {
    id: "closed", name: "الدائرة المغلقة (القوة الدافعة والمقاومة الداخلية)", chapter: "ch1", law: "I = E ÷ (R + r) — V = E − I×r",
    inputs: [
      { key: "E", label: "القوة الدافعة E", unit: "فولت", def: 12 },
      { key: "R", label: "المقاومة الخارجية R", unit: "أوم", def: 6 },
      { key: "r", label: "المقاومة الداخلية r", unit: "أوم", def: 1 },
    ],
    solve: ({ E, R, r }) => {
      const I = E / (R + r), V = E - I * r;
      return {
        label: "التيار I وقراءة الفولتميتر V", value: `${f(I)} — ${f(V)}`, unit: "أمبير — فولت",
        steps: [`أولًا التيار: I = E ÷ (R + r)`, `I = ${f(E)} ÷ (${f(R)} + ${f(r)}) = ${f(E)} ÷ ${f(R + r)}`, `I = ${f(I)} أمبير`, `ثانيًا جهد الأطراف: V = E − I × r`, `V = ${f(E)} − ${f(I)} × ${f(r)}`, `V = ${f(V)} فولت`],
      };
    },
  },
  {
    id: "resistivity", name: "مقاومة موصل (المقاومة النوعية)", chapter: "ch1", law: "R = ρ × L ÷ A",
    inputs: [
      { key: "rho", label: "المقاومة النوعية ρ", unit: "أوم.متر", def: 1.7e-8 },
      { key: "L", label: "الطول L", unit: "متر", def: 100 },
      { key: "A", label: "مساحة المقطع A", unit: "متر²", def: 1e-6 },
    ],
    solve: ({ rho, L, A }) => ({
      label: "المقاومة R", value: f((rho * L) / A), unit: "أوم",
      steps: [`القانون: R = ρ × L ÷ A`, `R = ${f(rho)} × ${f(L)} ÷ ${f(A)}`, `R = ${f(rho * L)} ÷ ${f(A)}`, `R = ${f((rho * L) / A)} أوم`],
    }),
  },
  {
    id: "power", name: "القدرة الكهربية", chapter: "ch1", law: "P = V × I = I²R = V² ÷ R",
    inputs: [
      { key: "V", label: "فرق الجهد V", unit: "فولت", def: 12 },
      { key: "I", label: "شدة التيار I", unit: "أمبير", def: 2 },
    ],
    solve: ({ V, I }) => ({
      label: "القدرة P", value: f(V * I), unit: "وات",
      steps: [`القانون: P = V × I`, `P = ${f(V)} × ${f(I)}`, `P = ${f(V * I)} وات`],
    }),
  },
  {
    id: "series", name: "المقاومة المكافئة (توالي وتوازي)", chapter: "ch1", law: "توالي: R′ = R₁ + R₂ — توازي: R′ = R₁R₂ ÷ (R₁ + R₂)",
    inputs: [
      { key: "R1", label: "المقاومة الأولى R₁", unit: "أوم", def: 4 },
      { key: "R2", label: "المقاومة الثانية R₂", unit: "أوم", def: 12 },
    ],
    solve: ({ R1, R2 }) => ({
      label: "المكافئة توالي وتوازي", value: `${f(R1 + R2)} — ${f((R1 * R2) / (R1 + R2))}`, unit: "أوم — أوم",
      steps: [`على التوالي: R′ = R₁ + R₂ = ${f(R1)} + ${f(R2)} = ${f(R1 + R2)} أوم`, `على التوازي: R′ = R₁ × R₂ ÷ (R₁ + R₂)`, `R′ = ${f(R1 * R2)} ÷ ${f(R1 + R2)} = ${f((R1 * R2) / (R1 + R2))} أوم`],
    }),
  },
  {
    id: "force", name: "القوة المغناطيسية على سلك", chapter: "ch2", law: "F = B × I × L × sinθ",
    inputs: [
      { key: "B", label: "كثافة الفيض B", unit: "تسلا", def: 0.5 },
      { key: "I", label: "شدة التيار I", unit: "أمبير", def: 2 },
      { key: "L", label: "طول السلك L", unit: "متر", def: 0.3 },
      { key: "th", label: "الزاوية θ", unit: "درجة", def: 90 },
    ],
    solve: ({ B, I, L, th }) => {
      const s = Math.sin((th * Math.PI) / 180), F = B * I * L * s;
      return {
        label: "القوة F", value: f(F), unit: "نيوتن",
        steps: [`القانون: F = B × I × L × sinθ`, `sin(${f(th)}°) = ${f(s)}`, `F = ${f(B)} × ${f(I)} × ${f(L)} × ${f(s)}`, `F = ${f(F)} نيوتن`],
      };
    },
  },
  {
    id: "wire-field", name: "المجال المغناطيسي حول سلك مستقيم", chapter: "ch2", law: "B = μ × I ÷ (2π × d)",
    inputs: [
      { key: "I", label: "شدة التيار I", unit: "أمبير", def: 10 },
      { key: "d", label: "البعد عن السلك d", unit: "متر", def: 0.05 },
    ],
    solve: ({ I, d }) => {
      const B = (4 * Math.PI * 1e-7 * I) / (2 * Math.PI * d);
      return {
        label: "كثافة الفيض B", value: f(B), unit: "تسلا",
        steps: [`القانون: B = μ₀ × I ÷ (2π × d) حيث μ₀ = 4π × 10⁻⁷`, `B = (4π × 10⁻⁷ × ${f(I)}) ÷ (2π × ${f(d)})`, `B = ${f(2e-7 * I)} ÷ ${f(d)}`, `B = ${f(B)} تسلا`],
      };
    },
  },
  {
    id: "faraday", name: "قانون فاراداي (القوة الدافعة المستحثة)", chapter: "ch3", law: "emf = −N × ΔΦ ÷ Δt",
    inputs: [
      { key: "N", label: "عدد اللفات N", unit: "لفة", def: 200 },
      { key: "dphi", label: "التغير في الفيض ΔΦ", unit: "ويبر", def: 0.02 },
      { key: "dt", label: "الزمن Δt", unit: "ثانية", def: 0.1 },
    ],
    solve: ({ N, dphi, dt }) => ({
      label: "القوة الدافعة المستحثة emf", value: f((N * dphi) / dt), unit: "فولت",
      steps: [`القانون (بالمقدار): emf = N × ΔΦ ÷ Δt`, `emf = ${f(N)} × ${f(dphi)} ÷ ${f(dt)}`, `emf = ${f(N * dphi)} ÷ ${f(dt)}`, `emf = ${f((N * dphi) / dt)} فولت`],
    }),
  },
  {
    id: "transformer", name: "المحول الكهربي", chapter: "ch3", law: "Vs ÷ Vp = Ns ÷ Np",
    inputs: [
      { key: "Vp", label: "جهد الابتدائي Vp", unit: "فولت", def: 220 },
      { key: "Np", label: "لفات الابتدائي Np", unit: "لفة", def: 1000 },
      { key: "Ns", label: "لفات الثانوي Ns", unit: "لفة", def: 50 },
    ],
    solve: ({ Vp, Np, Ns }) => ({
      label: "جهد الثانوي Vs", value: f((Vp * Ns) / Np), unit: "فولت",
      steps: [`القانون: Vs = Vp × (Ns ÷ Np)`, `Ns ÷ Np = ${f(Ns)} ÷ ${f(Np)} = ${f(Ns / Np)}`, `Vs = ${f(Vp)} × ${f(Ns / Np)}`, `Vs = ${f((Vp * Ns) / Np)} فولت (${Ns > Np ? "رافع" : "خافض"} للجهد)`],
    }),
  },
  {
    id: "impedance", name: "الممانعة وشدة التيار في دوائر AC", chapter: "ch4", law: "Z = √(R² + X²) — I = V ÷ Z",
    inputs: [
      { key: "R", label: "المقاومة R", unit: "أوم", def: 30 },
      { key: "X", label: "المفاعلة X (|XL − XC|)", unit: "أوم", def: 40 },
      { key: "V", label: "الجهد الفعال V", unit: "فولت", def: 220 },
    ],
    solve: ({ R, X, V }) => {
      const Z = Math.sqrt(R * R + X * X), I = V / Z;
      return {
        label: "الممانعة Z والتيار I", value: `${f(Z)} — ${f(I)}`, unit: "أوم — أمبير",
        steps: [`الممانعة: Z = √(R² + X²)`, `Z = √(${f(R)}² + ${f(X)}²) = √${f(R * R + X * X)}`, `Z = ${f(Z)} أوم`, `التيار: I = V ÷ Z = ${f(V)} ÷ ${f(Z)} = ${f(I)} أمبير`],
      };
    },
  },
  {
    id: "resonance", name: "تردد الرنين في دائرة RLC", chapter: "ch4", law: "f₀ = 1 ÷ (2π√(LC))",
    inputs: [
      { key: "L", label: "معامل الحث L", unit: "هنري", def: 0.2 },
      { key: "C", label: "السعة C", unit: "فاراد", def: 2e-6 },
    ],
    solve: ({ L, C }) => {
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return {
        label: "تردد الرنين f₀", value: f(f0), unit: "هرتز",
        steps: [`القانون: f₀ = 1 ÷ (2π√(L × C))`, `L × C = ${f(L * C)}`, `√(L × C) = ${f(Math.sqrt(L * C))}`, `f₀ = 1 ÷ ${f(2 * Math.PI * Math.sqrt(L * C))} = ${f(f0)} هرتز`],
      };
    },
  },
  {
    id: "photoelectric", name: "الظاهرة الكهروضوئية", chapter: "ch5", law: "hf = φ + KE — و E(eV) = 1240 ÷ λ(نانومتر)",
    inputs: [
      { key: "lam", label: "الطول الموجي للضوء λ", unit: "نانومتر", def: 400 },
      { key: "phi", label: "دالة الشغل φ", unit: "إلكترون فولت", def: 2.1 },
    ],
    solve: ({ lam, phi }) => {
      const E = 1240 / lam, KE = E - phi;
      return {
        label: "طاقة الفوتون والطاقة الحركية العظمى", value: `${f(E)} — ${f(KE)}`, unit: "eV — eV",
        steps: [`طاقة الفوتون: E = 1240 ÷ λ`, `E = 1240 ÷ ${f(lam)} = ${f(E)} eV`, `معادلة أينشتين: KE = E − φ`, `KE = ${f(E)} − ${f(phi)} = ${f(KE)} eV`, KE < 0 ? `⚠️ الناتج سالب: الطاقة أقل من دالة الشغل ⇒ لا ينبعث أي إلكترون!` : `تنبعث إلكترونات بطاقة حركية عظمى ${f(KE)} eV`],
      };
    },
  },
  {
    id: "bohr", name: "طاقة الانتقال في ذرة الهيدروجين (بور)", chapter: "ch6", law: "hν = 13.6 × (1/n₁² − 1/n₂²)",
    inputs: [
      { key: "n2", label: "المستوى الأعلى n₂", unit: "", def: 3 },
      { key: "n1", label: "المستوى الأدنى n₁", unit: "", def: 2 },
    ],
    solve: ({ n2, n1 }) => {
      const E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2)), lam = 1240 / E;
      return {
        label: "طاقة الفوتون وطوله الموجي", value: `${f(E)} — ${f(lam, 1)}`, unit: "eV — نانومتر",
        steps: [`E = 13.6 × (1/n₁² − 1/n₂²)`, `E = 13.6 × (1/${n1}² − 1/${n2}²) = 13.6 × (${f(1 / (n1 * n1))} − ${f(1 / (n2 * n2))})`, `E = ${f(E)} eV`, `λ = 1240 ÷ E = 1240 ÷ ${f(E)} = ${f(lam, 1)} نانومتر`],
      };
    },
  },
  {
    id: "xray", name: "أشعة X: أقل طول موجي (دوين وهنت)", chapter: "ch6", law: "λmin = 12400 ÷ V",
    inputs: [{ key: "V", label: "جهد التسريع V", unit: "فولت", def: 50000 }],
    solve: ({ V }) => ({
      label: "أقل طول موجي λmin", value: f(12400 / V), unit: "أنجستروم",
      steps: [`القانون: λmin = 12400 ÷ V (V بالفولت والناتج بالأنجستروم)`, `λmin = 12400 ÷ ${f(V)}`, `λmin = ${f(12400 / V)} أنجستروم`],
    }),
  },
];

export const lawsForChapter = (ch: string) => LAWS.filter((l) => l.chapter === ch);
