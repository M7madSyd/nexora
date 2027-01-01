import type { QuizQuestion } from "./content/types";
import { essayPool } from "./content/essays";
import { chaptersFor, displayTotalMarks, PAPER_SPECS, type ExamSubjectId } from "./exam-specs";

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

export type PaperSection = {
  key: string;
  label: string;
  marksPerQuestion: number;
  kind: "objective" | "essay";
  required: number;
  filled: number;
  questions: QuizQuestion[];
};

export type DrawResult = {
  questions: QuizQuestion[];
  /** أقسام الورقة بالترتيب الرسمي — القسم الفاضي بيتعرض على الورقة إنه فاضي، مش بيختفي */
  sections: PaperSection[];
  marksTotal: number;
  marksFilled: number;
  rows: PlanRow[];
  target: number;
  available: number;
  notes: string[];
  counts: { سهل: number; متوسط: number; صعب: number };
  hardQuota: number;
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
    // الأسئلة اللي نصها جوه صورة (البنك العربي) ملهاش نص، فالمفتاح بيبقى المعرّف
    const k = q.question.trim() || `id:${q.id}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * توزيع صحيح بالكسر الأكبر: المجموع بيطلع قد `total` بالظبط، وكل خانة في حدود سعتها.
 * لو مجموع السعات أقل من المطلوب، بياخد كل المتاح.
 */
function allocate(caps: number[], total: number): number[] {
  const capSum = caps.reduce((a, b) => a + b, 0);
  if (capSum <= total) return caps.slice();
  const raw = caps.map((c) => (total * c) / capSum);
  const out = raw.map((r) => Math.floor(r));
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r, i) => ({ i, frac: r - Math.floor(r) }))
    .sort((a, b) => b.frac - a.frac || caps[b.i] - caps[a.i]);
  for (const { i } of order) {
    if (left <= 0) break;
    if (out[i] < caps[i]) {
      out[i] += 1;
      left -= 1;
    }
  }
  return out;
}

/**
 * سحب ورقة شاملة من الفصول المختارة فقط.
 * - نصيب كل قسم بيتوزع بنسبة حجم بنكه، والمجموع لازم يساوي حجم الورقة بالظبط.
 * - نصيب الأسئلة الأعلى (صعب) بيتحسب للورقة كلها الأول (٣٠٪ من حجم الورقة) وبعدين بيتوزع على الأقسام،
 *   فإجمالي الورقة يلتزم بالنسبة حتى لو قسم بعينه أخد أكتر أو أقل.
 * - أي نقص بيتكتب صريح في ملاحظات الإعدادات.
 */
function drawProportional(subjectId: ExamSubjectId, chapterIds: string[], seed: string): DrawResult {
  const spec = PAPER_SPECS[subjectId];
  const chapters = chaptersFor(subjectId).filter((c) => chapterIds.includes(c.id));
  const notes: string[] = [];

  const sections = chapters.flatMap((c) =>
    c.sections.map((s) => ({
      chapterId: c.id,
      chapterTitle: c.title,
      sectionId: s.id,
      sectionTitle: s.title,
      page: s.page,
      pool: dedupByStem(s.pool),
    }))
  );

  // نفس منطق الصفحة: ورقة تدريب = فيها سؤال ministry: false
  const trainingPaper = sections.some((s) => s.pool.some((q) => q.ministry === false));
  const available = sections.reduce((n, s) => n + s.pool.length, 0);
  const target = Math.min(spec.mcqCount, available);
  if (available < spec.mcqCount) {
    const want =
      trainingPaper
        ? `وحجم الورقة ${spec.mcqCount} اختيار من متعدد`
        : `والمواصفة بتطلب ${spec.mcqCount} اختيار من متعدد`;
    notes.push(
      `الفصول المختارة فيها ${available} ${spec.questionLabel ?? "سؤال وزارة"} فقط، ${want}. الورقة هتطلع بـ${available} سؤال بدل ${spec.mcqCount} — مش هنكرر سؤال ولا ننقص الورقة من غير ما ننبهك.`
    );
  }

  const drawnAlloc = allocate(sections.map((s) => s.pool.length), target);

  const higherPct = spec.difficulty ? spec.difficulty.higher : 0;
  const hardQuota = Math.round((target * higherPct) / 100);
  const hardCaps = sections.map((s, i) => Math.min(drawnAlloc[i], s.pool.filter((q) => q.difficulty === "صعب").length));
  const hardAlloc = allocate(hardCaps, hardQuota);
  const hardTotal = hardAlloc.reduce((a, b) => a + b, 0);
  const anyDifficulty = sections.some((s) => s.pool.some((q) => q.difficulty));
  if (hardTotal < hardQuota && anyDifficulty) {
    notes.push(
      `أسئلة المستوى الأعلى المتاحة في الفصول المختارة ${hardTotal} سؤالًا، والمستهدف ${hardQuota} (${higherPct}%). الورقة اتبنت بالمتاح، والباقي أسئلة بسيطة ومتوسطة.`
    );
  }

  const rand = mulberry32(hashSeed(`${subjectId}:${chapterIds.join(",")}:${seed}`));
  const questions: QuizQuestion[] = [];
  const rows: PlanRow[] = [];
  const counts = { سهل: 0, متوسط: 0, صعب: 0 };

  sections.forEach((s, i) => {
    const need = drawnAlloc[i];
    if (need === 0) {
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
    const shuffled = shuffle(s.pool, rand);
    const hardFirst = shuffled.filter((q) => q.difficulty === "صعب");
    const restPool = shuffled.filter((q) => q.difficulty !== "صعب");
    const hardPicked = hardFirst.slice(0, hardAlloc[i]);
    const restPicked = restPool.slice(0, need - hardPicked.length);
    // لو نصيب الصعب صفر أو أقل من المتاح، الباقي بيتكمّل من الصعب اللي فضل عشان الورقة متبقاش ناقصة
    const shortfall = need - hardPicked.length - restPicked.length;
    const extraHard = shortfall > 0 ? hardFirst.slice(hardAlloc[i], hardAlloc[i] + shortfall) : [];
    const picked = [...hardPicked, ...restPicked, ...extraHard];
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
    });
  });

  const shuffled = shuffle(questions, rand);
  const marksTotal = displayTotalMarks(spec);
  const specSections = spec.sections ?? [];
  if (!specSections.length) {
    return {
      questions: shuffled,
      sections: [],
      marksTotal,
      marksFilled: shuffled.length,
      rows,
      target,
      available,
      notes,
      counts,
      hardQuota,
    };
  }

  // ترتيب الأقسام الموضوعية الرسمي: القسم الأخير هو اللي بدرجة أعلى، فبياخد أصعب الأسئلة،
  // والقسم الأول بياخد الأسهل. الترتيب اللي بيتعرض على الورقة هو ترتيب المواصفة.
  const objSections = specSections.filter((x) => x.kind === "objective");
  const rank = (q: QuizQuestion) => (q.difficulty === "صعب" ? 0 : q.difficulty === "متوسط" ? 1 : 2);
  const byRank = [...shuffled].sort((a, b) => rank(a) - rank(b));
  const bucket: Record<string, QuizQuestion[]> = {};
  let restPool = byRank;
  if (objSections.length > 1) {
    const high = objSections[objSections.length - 1];
    const takeHigh = Math.min(high.count, restPool.length);
    bucket[high.key] = restPool.slice(0, takeHigh);
    restPool = restPool.slice(takeHigh);
  }
  for (const sec of objSections) {
    if (bucket[sec.key]) continue;
    const take = Math.min(sec.count, restPool.length);
    bucket[sec.key] = restPool.slice(0, take);
    restPool = restPool.slice(take);
  }

  // لو المواصفة أقسامها موسومة بمهارات (الإنجليزي) والسحب رجع نسبي (فصول مش
  // موسومة زي الوحدات أو القصة)، الأسماء الموسومة بتغيّر للاسم العام — عشان
  // مانقولش على سؤال قواعد إنه في قسم المفردات.
  const objIndex = (key: string) => specSections.filter((x) => x.kind === "objective").findIndex((x) => x.key === key);
  const genericLabel = (sec: (typeof specSections)[number]) =>
    `جزء ${objIndex(sec.key) + 1} — اختيار من متعدد (${sec.marksPerQuestion} درجة${sec.marksPerQuestion > 1 ? " لكل سؤال" : " لكل سؤال"})`;
  const paperSections: PaperSection[] = specSections.map((sec) => {
    // المقالي: لو أسئلة المادة معلّمة بمفتاح القسم (essaySectionKey) بيتسحب من قسمها هي بس،
    // عشان سؤال التعبير ميتكررش ولا يقع في القسم الغلط. المواد اللي مش معلّمة
    // (فيزياء/كيمياء/رياضة) بتفضل على نفس السحب القديم من الپول كله.
    const essayAll = essayPool[subjectId] ?? [];
    const bySection = essayAll.filter((q) => q.essaySectionKey === sec.key);
    // لو الطالب اختار ورقة معيّنة، مقاليها هي اللي بيتسحب الأول
    const inSelected = bySection.filter((q) => !q.essayPaperId || chapterIds.includes(q.essayPaperId));
    const essaySource = inSelected.length ? inSelected : bySection.length ? bySection : essayAll;
    const qs =
      sec.kind === "objective"
        ? shuffle(bucket[sec.key] ?? [], rand)
        : shuffle(essaySource, rand).slice(0, sec.count);
    return {
      key: sec.key,
      label: sec.kind === "objective" && sec.tag ? genericLabel(sec) : sec.label,
      marksPerQuestion: sec.marksPerQuestion,
      kind: sec.kind,
      required: sec.count,
      filled: qs.length,
      questions: qs,
    };
  });

  for (const sec of paperSections) {
    if (sec.filled >= sec.required) continue;
    const short = sec.required - sec.filled;
    notes.push(
      sec.kind === "essay"
        ? sec.filled === 0
          ? `القسم «${sec.label}» لسه فاضي: المواصفة بتطلب ${sec.required} سؤال مقالي (${sec.required * sec.marksPerQuestion} درجة)، ومفيش أسئلة مقالية في المصدر لحد الآن. القسم مكتوب على الورقة إنه مش متاح ومش داخل في الدرجة.`
          : `القسم «${sec.label}»: معروض ${sec.filled} من ${sec.required} سؤال مقالي من النماذج الوزارية، ومش بيتصحح آليًا — ${short} سؤال ناقص عن المواصفة، ودرجاته (${sec.required * sec.marksPerQuestion}) مش محسوبة في الدرجة الآلية.`
        : `القسم «${sec.label}» ناقص ${short} سؤال (${short * sec.marksPerQuestion} درجة) لأن البنك مفيهوش كفاية في الفصول المختارة.`
    );
  }

  // المقالي بيتعرض على الورقة لكن مش داخل في مسار التصحيح الآلي، فمش في questions ولا في marksFilled
  const ordered = paperSections.filter((sec) => sec.kind === "objective").flatMap((sec) => sec.questions);
  const marksFilled = paperSections.reduce(
    (n, sec) => n + (sec.kind === "objective" ? sec.filled * sec.marksPerQuestion : 0),
    0
  );
  return {
    questions: ordered,
    sections: paperSections,
    marksTotal,
    marksFilled,
    rows,
    target,
    available,
    notes,
    counts,
    hardQuota,
  };
}

/**
 * سحب قسم بقسم: كل قسم في المواصفة بياخد أسئلته من بنك المهارة بتاعته
 * (vocabulary / grammar / reading / rewriting / translation)، والأعداد والدرجات
 * من مواصفة الوزارة. لو بنك أي مهارة مش كفاية، القسم بيطلع ناقص وبيتكتب في الملاحظات
 * — مش بنكمّل من مهارة تانية عشان شكل الورقة يفضل زي ورقة الوزارة.
 */
function drawTagged(
  subjectId: ExamSubjectId,
  chapterIds: string[],
  seed: string,
  spec: (typeof PAPER_SPECS)[ExamSubjectId],
  sections: { chapterId: string; chapterTitle: string; sectionId: string; sectionTitle: string; page: string; pool: QuizQuestion[] }[]
): DrawResult {
  const rand = mulberry32(hashSeed(`${subjectId}:${chapterIds.join(",")}:${seed}`));
  const tagPool: Record<string, QuizQuestion[]> = {};
  for (const sec of sections) {
    for (const q of sec.pool) {
      if (q.paperEligible === false) continue;
      const tag = (q.bookHeading ?? "").trim();
      if (!tag) continue;
      (tagPool[tag] ??= []).push(q);
    }
  }
  for (const tag of Object.keys(tagPool)) tagPool[tag] = dedupByStem(tagPool[tag]);

  const notes: string[] = [];
  const counts = { سهل: 0, متوسط: 0, صعب: 0 };
  const used = new Set<string>();
  const paperSections: PaperSection[] = [];
  // ورقة «وحدات بس» = كل الفصول المختارة وحدات كتاب أو قصة (مفيش ورقة وزارة)
  const unitsOnly = chapterIds.length > 0 && chapterIds.every((id) => /^book-unit|^monte-cristo/.test(id));
  const shortSections: { label: string; missing: number; marks: number }[] = [];

  for (const sec of spec.sections ?? []) {
    if (sec.kind === "essay") {
      const essayAll = essayPool[subjectId] ?? [];
      const bySection = essayAll.filter((q) => q.essaySectionKey === sec.key);
      const inSelected = bySection.filter((q) => !q.essayPaperId || chapterIds.includes(q.essayPaperId));
      const essaySource = inSelected.length ? inSelected : bySection.length ? bySection : essayAll;
      const qs = shuffle(essaySource, rand).slice(0, sec.count);
      paperSections.push({
        key: sec.key,
        label: sec.label,
        marksPerQuestion: sec.marksPerQuestion,
        kind: "essay",
        required: sec.count,
        filled: qs.length,
        questions: qs,
      });
      if (qs.length < sec.count) {
        notes.push(
          qs.length === 0
            ? `القسم «${sec.label}» لسه فاضي: المواصفة بتطلب ${sec.count} سؤال مقالي (${sec.count * sec.marksPerQuestion} درجة)، ومفيش أسئلة مقالية في المصدر لحد الآن.`
            : `القسم «${sec.label}»: معروض ${qs.length} من ${sec.count} سؤال مقالي.`
        );
      }
      continue;
    }

    const pool = (tagPool[sec.tag ?? ""] ?? []).filter((q) => !used.has(q.id));
    const picked = shuffle(pool, rand).slice(0, sec.count);
    picked.forEach((q) => {
      used.add(q.id);
      counts[q.difficulty ?? "متوسط"] += 1;
    });
    paperSections.push({
      key: sec.key,
      label: sec.label,
      marksPerQuestion: sec.marksPerQuestion,
      kind: "objective",
      required: sec.count,
      filled: picked.length,
      questions: picked,
    });
    if (picked.length < sec.count) {
      shortSections.push({ label: sec.label, missing: sec.count - picked.length, marks: sec.marksPerQuestion });
      if (!unitsOnly) {
        notes.push(
          `قسم «${sec.label}» ناقص ${sec.count - picked.length} سؤال: البنك فيه ${picked.length} سؤال موسوم ${sec.tag} في الفصول المختارة، والمواصفة بتطلب ${sec.count}.`
        );
      }
    }
  }

  // ورقة الوحدات بس: مفيش تركيب لغوي ولا ترجمة في كتاب الوحدات، والقراءة قليلة.
  // بدل ما الورقة تطلع ناقصة، بنحوّل نصيب الأقسام الناقصة لأسئلة من نفس الوحدات
  // في قسم تعويض واضح الاسم — بنفس درجة القسم الناقص — عشان الورقة تفضل ٣٩ سؤال
  // و٥١ درجة. مفيش سحب من بره الوحدات، ومفيش دمج في قسم مش بتاعه.
  const objectiveMarks = (spec.sections ?? [])
    .filter((sec) => sec.kind === "objective")
    .reduce((n, sec) => n + sec.count * sec.marksPerQuestion, 0);
  if (unitsOnly && shortSections.length) {
    const oneMarkMissing = shortSections.filter((x) => x.marks === 1).reduce((n, x) => n + x.missing, 0);
    const twoMarkMissing = shortSections.filter((x) => x.marks === 2).reduce((n, x) => n + x.missing, 0);
    const spare = Object.values(tagPool)
      .flat()
      .filter((q) => !used.has(q.id));
    const spareShuffled = shuffle(dedupByStem(spare), rand);
    let cursor = 0;
    const take = (n: number) => {
      const picked = spareShuffled.slice(cursor, cursor + n);
      cursor += picked.length;
      picked.forEach((q) => {
        used.add(q.id);
        counts[q.difficulty ?? "متوسط"] += 1;
      });
      return picked;
    };
    const added: string[] = [];
    if (oneMarkMissing > 0) {
      const qs = take(oneMarkMissing);
      if (qs.length) {
        paperSections.push({
          key: "topup-1",
          label: "تعويض نقص الأقسام — درجة لكل سؤال (من نفس الوحدات)",
          marksPerQuestion: 1,
          kind: "objective",
          required: oneMarkMissing,
          filled: qs.length,
          questions: qs,
        });
        added.push(`${qs.length} سؤالًا بدرجة`);
      }
    }
    if (twoMarkMissing > 0) {
      const qs = take(twoMarkMissing);
      if (qs.length) {
        paperSections.push({
          key: "topup-2",
          label: "تعويض نقص الأقسام — درجتان لكل سؤال (من نفس الوحدات)",
          marksPerQuestion: 2,
          kind: "objective",
          required: twoMarkMissing,
          filled: qs.length,
          questions: qs,
        });
        added.push(`${qs.length} سؤالًا بدرجتين`);
      }
    }
    if (added.length) {
      const shortList = shortSections.map((x) => `${x.label.replace(/\s*\(.*\)$/, "")} (ناقص ${x.missing})`).join("، ");
      notes.push(
        `الوحدات المختارة مفيهاش أسئلة في: ${shortList}. عشان الورقة تفضل ${spec.mcqCount} سؤال اختيار و${objectiveMarks} درجة، اتحوّل نصيب الأقسام الناقصة لأسئلة من نفس الوحدات في قسم «تعويض نقص الأقسام»: ${added.join(" و")} — من غير أي سؤال من بره الوحدات المختارة.`
      );
    }
  }

  const ordered = paperSections.filter((sec) => sec.kind === "objective").flatMap((sec) => sec.questions);
  const marksFilled = paperSections.reduce(
    (n, sec) => n + (sec.kind === "objective" ? sec.filled * sec.marksPerQuestion : 0),
    0
  );
  return {
    questions: ordered,
    sections: paperSections,
    marksTotal: displayTotalMarks(spec),
    marksFilled,
    rows: [],
    target: spec.mcqCount,
    available: ordered.length,
    notes,
    counts,
    hardQuota: 0,
  };
}

/**
 * هل الأقسام الموسومة في المواصفة كفاية إنها تملا الورقة كلها من بنك المهارات؟
 * لو أي مهارة ناقصة بشكل كبير، بنرجع للسحب النسبي القديم عشان الورقة متطلعش ناقصة.
 */
function taggedCanFill(subjectId: ExamSubjectId, chapterIds: string[], spec: (typeof PAPER_SPECS)[ExamSubjectId]): boolean {
  const chapters = chaptersFor(subjectId).filter((c) => chapterIds.includes(c.id));
  const tagPool: Record<string, QuizQuestion[]> = {};
  for (const c of chapters) {
    for (const sec of c.sections) {
      for (const q of sec.pool) {
        if (q.paperEligible === false) continue;
        const tag = (q.bookHeading ?? "").trim();
        if (!tag) continue;
        (tagPool[tag] ??= []).push(q);
      }
    }
  }
  for (const tag of Object.keys(tagPool)) tagPool[tag] = dedupByStem(tagPool[tag]);
  // بنسحب قسم بقسم لو الفصول المختارة فيها أسئلة موسومة كفاية (نص الورقة على الأقل).
  // لو الوسوم قليلة (زي القصة لوحدها) بنرجع للسحب النسبي.
  const tagged = Object.values(tagPool).reduce((n, arr) => n + arr.length, 0);
  return tagged >= Math.ceil(spec.mcqCount / 2);
}

/**
 * سحب ورقة شاملة. لو مواصفة المادة فيها أقسام موسومة بمهارات (الإنجليزي)،
 * والسحب بيتحسب قسم بقسم؛ غير كده السلوك القديم زي ما هو لكل المواد التانية.
 */
export function drawPaper(subjectId: ExamSubjectId, chapterIds: string[], seed: string): DrawResult {
  const spec = PAPER_SPECS[subjectId];
  const tagged = (spec.sections ?? []).some((s) => s.tag);
  if (tagged && taggedCanFill(subjectId, chapterIds, spec)) {
    const chapters = chaptersFor(subjectId).filter((c) => chapterIds.includes(c.id));
    const sections = chapters.flatMap((c) =>
      c.sections.map((s) => ({
        chapterId: c.id,
        chapterTitle: c.title,
        sectionId: s.id,
        sectionTitle: s.title,
        page: s.page,
        pool: dedupByStem(s.pool),
      }))
    );
    return drawTagged(subjectId, chapterIds, seed, spec, sections);
  }
  return drawProportional(subjectId, chapterIds, seed);
}
