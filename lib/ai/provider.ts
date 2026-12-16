/**
 * Server-only AI adapter. Provider: Cloudflare Workers AI (gpt-oss-120b).
 *
 * Rules this file keeps:
 * - The token is read from the server environment and never leaves the server.
 * - No prompt, answer or model reply is logged, cached or written to storage.
 * - Without a key the adapter answers in an explicit stub mode, and the UI says
 *   so; it never pretends a model answered.
 */

export type AiMode = "live" | "stub";

const MODEL = process.env.CLOUDFLARE_AI_MODEL || "@cf/openai/gpt-oss-120b";

export function aiMode(): AiMode {
  const forced = (process.env.AI_STUB ?? "").toLowerCase();
  if (forced === "1" || forced === "true") return "stub";
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_AI_API_TOKEN;
  return account && token ? "live" : "stub";
}

/** Model name to show the student. Never contains the token. */
export function aiModelName(): string {
  return aiMode() === "live" ? MODEL : "stub";
}

/** An adapter failure. Carries a code only: never a prompt or a model answer. */
export class AiError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
    this.name = "AiError";
  }
}

type Message = { role: "system" | "user"; content: string };

async function callModel(messages: Message[], maxTokens: number): Promise<string> {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_AI_API_TOKEN;
  if (!account || !token) throw new AiError("not_configured");

  const url = `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`;
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ messages, max_tokens: maxTokens, temperature: 0.3 }),
      cache: "no-store",
    });
  } catch {
    throw new AiError("network");
  }
  if (!res.ok) throw new AiError(`upstream_${res.status}`);

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    throw new AiError("bad_response");
  }
  const text = extractText(data);
  if (!text) throw new AiError("empty_response");
  return text;
}

/** Workers AI answers under result.response; the OpenAI-compatible shape uses choices[]. */
function extractText(data: unknown): string {
  const root = data as Record<string, unknown> | null;
  const result = (root?.result ?? root) as Record<string, unknown> | null;
  const pick = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const fromChoices = (v: unknown): string => {
    const list = Array.isArray(v) ? v : [];
    const first = list[0] as { message?: { content?: unknown } } | undefined;
    return pick(first?.message?.content);
  };
  return pick(result?.response) || fromChoices(result?.choices) || fromChoices(root?.choices);
}

const SYSTEM_TEACHER = [
  "انت مدرس مصري للمرحلة الثانوية (فيزياء وكيمياء ورياضيات وعلوم) وبتشرح بالعربي الفصيح البسيط.",
  "هيوصلك محتوى الدرس من كتاب الوزارة اللي على المنصة، وهو مرجعك الوحيد: ممنوع تأليف معلومة أو قانون أو رقم مش فيه.",
  "ممنوع أي كلام عن المحتوى نفسه: ممنوع تقول «مفيش نقط» أو «المعلومات ناقصة» أو «ارجع للكتاب المدرسي». لو جزء مش موجود في المحتوى، سيبك منه واشرح الباقي.",
  "اكتب في فقرات قصيرة بنص عادي من غير رموز ماركداون (من غير # أو ** أو جداول)، وحط المعادلات بين علامتي $...$ بس لما تكون معادلة حقيقية.",
  "ممنوع تذكر إنك موديل أو تتكلم عن نفسك، وممنوع تقترح لينكات أو مصادر خارجية.",
].join(" ");

export type Explanation = { text: string; model: string; stub: boolean };

const STUB_EXPLAIN = [
  "نسخة تجريبية: الموديل لسه مش متوصل، فالنص ده مش شرح حقيقي.",
  "",
  "لما المفتاح يتوصل، الزرار ده هيرجع: شرح مبسّط للدرس بالعربي، وبعده مثالين محلولين على نفس النقط.",
  "الشرح المكتوب والمراجعة في الصفحة دي شغالين عادي ومش متأثرين بحاجة.",
].join("\n");

export async function explainLesson(input: {
  subject: string;
  lesson: string;
  /** نص الدرس الحقيقي من المنصة — الراوت مش بينادي الدالة دي من غيره */
  material: string;
}): Promise<Explanation> {
  if (aiMode() === "stub") {
    return { text: STUB_EXPLAIN, model: "stub", stub: true };
  }
  const user = [
    `المادة: ${input.subject}`,
    `الدرس: ${input.lesson}`,
    "",
    "محتوى الدرس من كتاب الوزارة على المنصة:",
    input.material,
    "",
    "اكتب الآتي بالعربي، من غير أي مقدمات:",
    "١) «شرح مبسّط»: شرح مفصّل من ٨ إلى ١٢ فقرة قصيرة، يبدأ بالفكرة العامة للدرس، وبعدها ياخد كل بند من المحتوى اللي فوق بالتفصيل (يعني إيه، وليه، وإزاي يتطبق)، ويقف عند الأخطاء اللي الطالب بيقع فيها.",
    "٢) «أمثلة»: مثالين محلولين خطوة بخطوة على نفس الدرس، والقوانين والأرقام فيهم من المحتوى اللي فوق.",
    "التفصيل مطلوب: كل بند من المحتوى لازم ياخد شرحه، مش سطر واحد مختصر.",
    "المحتوى اللي فوق هو مرجعك الوحيد، واشرح منه على طول من غير أي تعليق على المحتوى نفسه.",
  ].join("\n");
  const text = await callModel(
    [
      { role: "system", content: SYSTEM_TEACHER },
      { role: "user", content: user },
    ],
    2600
  );
  return { text, model: MODEL, stub: false };
}

export type RubricRow = { label: string; awarded: number; max: number; note?: string };

export type EssayGrade = {
  mark: number | null;
  max: number;
  /** السؤال لسه من غير نموذج إجابة وبنود معتمدة: بيتحول لمراجعة المستر ومفيش درجة. */
  needsTeacher?: boolean;
  feedback: string;
  /** تفصيل الدرجة على بنود التصحيح — بيظهر للطالب جنب الدرجة */
  breakdown: RubricRow[];
  /** ثقة الموديل في تقديره من ٠ إلى ١ */
  confidence: number | null;
  model: string;
  stub: boolean;
};

const STUB_GRADE = [
  "نسخة تجريبية: الموديل لسه مش متوصل، فمفيش تقدير حقيقي للإجابة.",
  "لما المفتاح يتوصل هتشوف هنا درجة من الدرجة الكاملة، وتغذية راجعة بتقول اللي ناقص في الإجابة.",
].join(" ");

export async function gradeEssay(input: {
  subject: string;
  question: string;
  answer: string;
  maxMarks: number;
  /** نموذج الإجابة المكتوب من المنهج — التصحيح بيعتمد عليه. */
  modelAnswer?: string;
  /** بنود التصحيح المعتمدة للسؤال (مجموع درجاتها = الدرجة الكاملة). */
  rubric?: { label: string; max: number }[];
}): Promise<EssayGrade> {
  if (aiMode() === "stub") {
    return { mark: null, max: input.maxMarks, feedback: STUB_GRADE, breakdown: [], confidence: null, model: "stub", stub: true };
  }
  const rubric = input.rubric ?? [];
  const rubricText = rubric
    .map((r, i) => `${i + 1}) ${r.label} — ${r.max} من ${input.maxMarks}`)
    .join("\n");
  const user = [
    `المادة: ${input.subject}`,
    `السؤال المقالي: ${input.question}`,
    `الدرجة الكاملة: ${input.maxMarks}`,
    "",
    "نموذج الإجابة المعتمد:",
    input.modelAnswer ?? "",
    "",
    "بنود التصحيح المعتمدة (استخدمها زي ما هي، بنفس الأسماء والدرجات، من غير ما تزوّد أو تشيل بند):",
    rubricText,
    "",
    "إجابة الطالب:",
    input.answer,
    "",
    "صحّح إجابة الطالب على نموذج الإجابة ده وعلى البنود دي بالظبط.",
    "ممنوع تطلب من الطالب أي حاجة مش مطلوبة في السؤال، وممنوع تضيف بنود من عندك.",
    "كل بند بياخد درجة من صفر لحد درجته الكاملة، والدرجة النهائية = مجموع درجات البنود.",
    "رد بـ JSON بس، من غير أي كلام قبله أو بعده، بالشكل ده:",
    '{"mark": <مجموع درجات البنود>, "confidence": <رقم من 0 إلى 1>, "feedback": "<٣ إلى ٥ جمل بالعربي: اللي صح، واللي ناقص، وإزاي يتصلح>", "breakdown": [{"label": "<اسم البند زي ما هو مكتوب فوق>", "awarded": <الدرجة الممنوحة>, "max": <درجة البند>}]}',
    "لو الإجابة فاضية أو مش متعلقة بالسؤال، كل البنود = 0 و confidence عالية.",
  ].join("\n");
  const system: Message = {
    role: "system",
    content:
      "انت مصحح امتحانات ثانوية عامة مصرية. بتصحح على أساس علمي، وممنوع تزوّد درجة من غير سبب، وممنوع تأليف معلومة مش في المنهج. ردك JSON بس، من غير أي شرح قبله أو بعده ومن غير ```.",
  };
  // ميزانية أكبر من الدرجة بكتير لأن الموديل بيفكر قبل ما يكتب
  let raw = await callModel([system, { role: "user", content: user }], 1600);
  try {
    const parsed = parseGrade(raw, input.maxMarks, rubric);
    return { ...parsed, model: MODEL, stub: false };
  } catch (err) {
    const code = err instanceof AiError ? err.code : "";
    if (!code.startsWith("bad_grade")) throw err;
    // محاولة تانية صريحة: JSON بس، بنفس الشكل
    raw = await callModel(
      [
        system,
        {
          role: "user",
          content:
            user +
            "\n\nمهم: الرد لازم يكون كائن JSON واحد صالح بس، زي الشكل اللي فوق بالظبط، من غير أي كلام تاني.",
        },
      ],
      1600
    );
    const parsed = parseGrade(raw, input.maxMarks, rubric);
    return { ...parsed, model: MODEL, stub: false };
  }
}

function parseGrade(
  raw: string,
  max: number,
  approved: { label: string; max: number }[] = []
): { mark: number; max: number; feedback: string; breakdown: RubricRow[]; confidence: number | null } {
  // الموديل ساعات بيلف الـJSON في ``` أو بيسمي الحقول بأسماء تانية — بنستحمل ده كله
  const cleaned = raw.replace(/```(?:json)?/gi, " ").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new AiError("bad_grade_shape");
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    throw new AiError("bad_grade_json");
  }
  if (data.breakdown === undefined) data.breakdown = data.rubric ?? data.items ?? data.criteria;
  if (data.mark === undefined) data.mark = data.score ?? data.grade ?? data.total;
  if (data.feedback === undefined) data.feedback = data.comment ?? data.comments ?? data.notes;
  const mark = Number(data.mark);
  if (!Number.isFinite(mark)) throw new AiError("bad_grade");
  const feedback = typeof data.feedback === "string" ? data.feedback.trim() : "";
  if (!feedback) throw new AiError("bad_grade_feedback");

  // لو في بنود معتمدة للسؤال: البنود اللي بتتعرض للطالب هي المعتمدة بس، بأسمائها
  // ودرجاتها. الموديل بيملا الدرجة جوه كل بند، وأي بند زيادة من عنده بيتشال.
  if (approved.length) {
    const said = Array.isArray(data.breakdown) ? (data.breakdown as Record<string, unknown>[]) : [];
    const breakdown: RubricRow[] = approved.map((item, i) => {
      const row = said[i] as { awarded?: unknown; note?: unknown } | undefined;
      const awarded = Number(row?.awarded);
      const value = Number.isFinite(awarded) ? awarded : 0;
      return {
        label: item.label,
        awarded: Math.round(Math.min(Math.max(value, 0), item.max) * 2) / 2,
        max: item.max,
        note: typeof row?.note === "string" ? row.note.trim().slice(0, 160) : undefined,
      };
    });
    const rawConfidence = Number(data.confidence);
    const confidence = Number.isFinite(rawConfidence) ? Math.min(Math.max(rawConfidence, 0), 1) : null;
    const sum = breakdown.reduce((n, row) => n + row.awarded, 0);
    const rounded = Math.round(Math.min(Math.max(sum, 0), max) * 2) / 2;
    return { mark: rounded, max, feedback, breakdown, confidence };
  }

  // البنود اختيارية: لو الموديل رجّعها مش مظبوطة، الدرجة والكلام يفضلوا معتمدين
  const breakdown: RubricRow[] = [];
  if (Array.isArray(data.breakdown)) {
    for (const row of data.breakdown.slice(0, 8)) {
      const r = row as { label?: unknown; awarded?: unknown; max?: unknown; note?: unknown };
      const label = typeof r.label === "string" ? r.label.trim().slice(0, 80) : "";
      const awarded = Number(r.awarded);
      const rowMax = Number(r.max);
      if (!label || !Number.isFinite(awarded) || !Number.isFinite(rowMax) || rowMax <= 0) continue;
      breakdown.push({
        label,
        awarded: Math.round(Math.min(Math.max(awarded, 0), rowMax) * 2) / 2,
        max: Math.round(rowMax * 2) / 2,
        note: typeof r.note === "string" ? r.note.trim().slice(0, 160) : undefined,
      });
    }
  }

  const rawConfidence = Number(data.confidence);
  const confidence = Number.isFinite(rawConfidence) ? Math.min(Math.max(rawConfidence, 0), 1) : null;

  // الدرجة المعروضة = مجموع البنود. لو الموديل رجّع مجموع مختلف عن درجته،
  // بنعتمد مجموع البنود عشان الطالب ما يشوفش رقمين متضادين على نفس الشاشة.
  const base = breakdown.length ? breakdown.reduce((n, row) => n + row.awarded, 0) : mark;
  const clamped = Math.min(Math.max(base, 0), max);
  const rounded = Math.round(clamped * 2) / 2;
  return { mark: rounded, max, feedback, breakdown, confidence };
}
