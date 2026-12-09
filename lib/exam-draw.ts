import type { QuizQuestion } from "./content/types";
import { chaptersFor, PAPER_SPECS } from "./exam-specs";

export type PlanRow = {
  sectionId: string;
  sectionTitle: string;
  page: string;
  chapterId: string;
  chapterTitle: string;
  pool: number;
  drawn: number;
  hard: number;
  note?: string;
};

export type DrawResult = {
  questions: QuizQuestion[];
  rows: PlanRow[];
  target: number;
  available: number;
  notes: string[];
  counts: { سهل: number; متوسط: number; صعب: number };
};

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function dedupByStem(pool: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return pool.filter((q) => {
    if (q.paperEligible === false) return false;
    const k = q.question.trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * سحب ورقة شاملة من الفصول المختارة فقط.
 * - النصيب بيتوزع على أقسام الكتاب بنسبة حجم بنك كل قسم.
 * - أي قسم بنكه أقل من نصيبه بيتسجل في الخطة كملاحظة، والفارق بيتوزع على باقي أقسام الفصل.
 * - لو مجموع الفصول المختارة أقل من عدد أسئلة المواصفة، الورقة بتطلع بعدد المتاح وبيتقال ده صريح.
 */
export function drawPaper(subjectId: "chemistry" | "physics", chapterIds: string[], seed: string): DrawResult {
  const spec = PAPER_SPECS[subjectId];
  const chapters = chaptersFor(subjectId).filter((c) => chapterIds.includes(c.id));
  const notes: string[] = [];

  const sections = chapters.flatMap((c) =>
    c.sections.map((s) => {
      const pool = dedupByStem(s.pool);
      return { chapterId: c.id, chapterTitle: c.title, sectionId: s.id, sectionTitle: s.title, page: s.page, pool };
    })
  );

  const available = sections.reduce((n, s) => n + s.pool.length, 0);
  const target = Math.min(spec.mcqCount, available);
  if (available < spec.mcqCount) {
    notes.push(
      `الفصول المختارة فيها ${available} سؤال وزارة فقط، والمواصفة بتطلب ${spec.mcqCount} اختيار من متعدد. الورقة هتطلع بـ${available} سؤال بدل ${spec.mcqCount} — مش هنكرر سؤال ولا ننقص الورقة من غير ما ننبهك.`
    );
  }

  // توزيع بالنصيب مع مراعاة سقف بنك كل قسم
  const alloc = new Array(sections.length).fill(0) as number[];
  let remaining = target;
  let active = sections.map((s, i) => i).filter((i) => sections[i].pool.length > 0);
  let guard = 0;
  while (remaining > 0 && active.length && guard++ < 100) {
    const totalPool = active.reduce((n, i) => n + sections[i].pool.length, 0);
    if (totalPool === 0) break;
    const raw = active.map((i) => (remaining * sections[i].pool.length) / totalPool);
    let assigned = 0;
    active.forEach((i, k) => {
      const add = Math.floor(raw[k]);
      alloc[i] += add;
      assigned += add;
    });
    let left = remaining - assigned;
    const byFrac = active
      .map((i, k) => ({ i, frac: raw[k] - Math.floor(raw[k]) }))
      .sort((a, b) => b.frac - a.frac || sections[b.i].pool.length - sections[a.i].pool.length);
    for (const { i } of byFrac) {
      if (left <= 0) break;
      if (alloc[i] < sections[i].pool.length) {
        alloc[i] += 1;
        left -= 1;
      }
    }
    // سقف البنك
    let excess = 0;
    active.forEach((i) => {
      if (alloc[i] > sections[i].pool.length) {
        excess += alloc[i] - sections[i].pool.length;
        alloc[i] = sections[i].pool.length;
      }
    });
    if (excess === 0 && left > 0) {
      // مفيش سعة زيادة
      break;
    }
    remaining = excess;
    active = active.filter((i) => alloc[i] < sections[i].pool.length);
  }

  const rand = mulberry32(hashSeed(`${subjectId}:${chapterIds.join(",")}:${seed}`));
  const questions: QuizQuestion[] = [];
  const rows: PlanRow[] = [];
  const counts = { سهل: 0, متوسط: 0, صعب: 0 };
  const higherPct = spec.difficulty ? spec.difficulty.higher : 0;

  sections.forEach((s, i) => {
    const need = alloc[i];
    if (need === 0) {
      if (s.pool.length === 0) {
        notes.push(`قسم «${s.sectionTitle}» مفيهوش أسئلة وزارة، فمش داخل الورقة.`);
      }
      rows.push({
        sectionId: s.sectionId,
        sectionTitle: s.sectionTitle,
        page: s.page,
        chapterId: s.chapterId,
        chapterTitle: s.chapterTitle,
        pool: s.pool.length,
        drawn: 0,
        hard: 0,
        note: s.pool.length === 0 ? "مفيش أسئلة في البنك" : "نصيبه صفر بعد التوزيع",
      });
      return;
    }
    const hardPool = s.pool.filter((q) => q.difficulty === "صعب");
    const restPool = s.pool.filter((q) => q.difficulty !== "صعب");
    const hardWanted = Math.min(hardPool.length, Math.round((need * higherPct) / 100));
    const hardPicked = shuffle(hardPool, rand).slice(0, hardWanted);
    const restPicked = shuffle(restPool, rand).slice(0, need - hardPicked.length);
    const picked = [...hardPicked, ...restPicked];
    const shortBy = need - picked.length;
    picked.forEach((q) => {
      questions.push(q);
      counts[q.difficulty ?? "متوسط"] += 1;
    });
    rows.push({
      sectionId: s.sectionId,
      sectionTitle: s.sectionTitle,
      page: s.page,
      chapterId: s.chapterId,
      chapterTitle: s.chapterTitle,
      pool: s.pool.length,
      drawn: picked.length,
      hard: hardPicked.length,
      note:
        shortBy > 0
          ? `بنك القسم ${s.pool.length} سؤال فقط، فاتسحب ${picked.length} ونقص ${shortBy} اتحول على باقي أقسام الفصل`
          : hardPicked.length < Math.round((need * higherPct) / 100)
            ? `أسئلة المستوى الأعلى في القسم ${hardPool.length} فقط`
            : undefined,
    });
  });

  const shuffled = shuffle(questions, rand);
  return { questions: shuffled, rows, target, available, notes, counts };
}
