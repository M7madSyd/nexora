// Al-Ayyam quest metadata: scene art, map stations and per-chapter context.
// Content (chapter text) stays in lib/content/stories.ts untouched; this file
// only ADDS presentation/learning metadata keyed by chapter id.

export type SceneId =
  | "village"
  | "canal"
  | "home"
  | "kuttab"
  | "moulid"
  | "town"
  | "journey"
  | "azhar"
  | "books";

export interface Station {
  chapterId: string;
  scene: SceneId;
  place: string; // where this part of the journey happens
  short: string; // one-line map teaser (from the chapter's own events)
}

export const STATIONS: Station[] = [
  { chapterId: "intro", scene: "village", place: "القرية", short: "مدخل: من هو طه حسين ولماذا كتب «الأيام»؟" },
  { chapterId: "ch1", scene: "village", place: "القرية", short: "خيالات الطفولة: سياج القصب وصوت الشاعر والعفاريت" },
  { chapterId: "ch2", scene: "canal", place: "عند القناة", short: "ذاكرة صبي: العالم ما وراء القناة" },
  { chapterId: "ch3", scene: "home", place: "منزل الأسرة", short: "أسرتي: سابع ثلاثة عشر من الأبناء" },
  { chapterId: "ch4", scene: "kuttab", place: "الكتّاب", short: "مرارة الفشل: امتحان القرآن أمام سيدنا" },
  { chapterId: "ch5", scene: "kuttab", place: "الكتّاب", short: "الشيخ الصغير: الجبة وعهد الوفاء" },
  { chapterId: "ch6", scene: "home", place: "منزل الأسرة", short: "سعادة لا تدوم: الفقيه الجديد والعودة للكتّاب" },
  { chapterId: "ch7", scene: "moulid", place: "القرية — المولد", short: "الاستعداد للأزهر: ألفية ابن مالك ويوم المولد" },
  { chapterId: "ch8", scene: "town", place: "المدينة", short: "العلم بين مكانتين: علماء المدينة الثلاثة" },
  { chapterId: "ch9", scene: "journey", place: "الطريق إلى القاهرة", short: "من القرية إلى الأزهر: الضجيج والوحدة" },
  { chapterId: "ch10", scene: "azhar", place: "الأزهر", short: "الإمام محمد عبده وسر التحول" },
  { chapterId: "ch11", scene: "books", place: "الأزهر — عالم الأدب", short: "إقبالي على الأدب: بذرة الصراع مع التقليد" },
];

export function stationFor(chapterId: string): Station | undefined {
  return STATIONS.find((s) => s.chapterId === chapterId);
}

// ===== Learning layer: highlight terms per chapter (characters/places/ideas).
// Terms come ONLY from the chapter's own text. Longest match wins at render.

export type HighlightKind = "person" | "place" | "idea";
export interface HighlightTerm { term: string; kind: HighlightKind }

export const HIGHLIGHTS: Record<string, HighlightTerm[]> = {
  intro: [
    { term: "طه حسين", kind: "person" },
    { term: "عميد الأدب العربي", kind: "person" },
    { term: "مجلة «الهلال»", kind: "place" },
    { term: "«الأيام»", kind: "idea" },
    { term: "ضمير الغائب", kind: "idea" },
    { term: "السيرة الذاتية", kind: "idea" },
  ],
  ch1: [
    { term: "سياج القصب", kind: "place" },
    { term: "الأرانب", kind: "idea" },
    { term: "الشاعر", kind: "person" },
    { term: "أبي زيد", kind: "person" },
    { term: "خليفة ودياب", kind: "person" },
    { term: "العفاريت", kind: "idea" },
    { term: "النساء عائدات بالجرار", kind: "person" },
    { term: "القناة", kind: "place" },
  ],
  ch2: [
    { term: "القناة", kind: "place" },
    { term: "التماسيح والمسحورون", kind: "idea" },
    { term: "كلبا العدويين", kind: "idea" },
    { term: "سعيد الأعرابي", kind: "person" },
    { term: "«كوابس»", kind: "person" },
    { term: "حديقة المعلم", kind: "place" },
  ],
  ch3: [
    { term: "سابع ثلاثة عشر", kind: "idea" },
    { term: "أمي", kind: "person" },
    { term: "أبي", kind: "person" },
    { term: "إخوتي", kind: "person" },
  ],
  ch4: [
    { term: "«شيخًا»", kind: "idea" },
    { term: "سيدنا", kind: "person" },
    { term: "أبواي", kind: "person" },
    { term: "«طسم»", kind: "idea" },
    { term: "سورة الشعراء", kind: "idea" },
    { term: "النمل", kind: "idea" },
    { term: "القصص", kind: "idea" },
  ],
  ch5: [
    { term: "سيدنا", kind: "person" },
    { term: "الجبة", kind: "idea" },
    { term: "عهد الوفاء", kind: "idea" },
    { term: "لحيته", kind: "idea" },
  ],
  ch6: [
    { term: "الكتّاب", kind: "place" },
    { term: "فقيه آخر", kind: "person" },
    { term: "سيدنا", kind: "person" },
    { term: "العريف", kind: "person" },
    { term: "الأزهر", kind: "place" },
    { term: "الصبيان", kind: "person" },
  ],
  ch7: [
    { term: "أخي الأزهري", kind: "person" },
    { term: "ألفية ابن مالك", kind: "idea" },
    { term: "الجوهرة والخريدة والسراجية والرحبية", kind: "idea" },
    { term: "لامية الأفعال", kind: "idea" },
    { term: "يوم المولد", kind: "place" },
    { term: "خطبة الجمعة", kind: "idea" },
  ],
  ch8: [
    { term: "القرى والأقاليم", kind: "place" },
    { term: "العاصمة", kind: "place" },
    { term: "أبي حنيفة", kind: "person" },
    { term: "الفتى الأزهري", kind: "person" },
    { term: "المنبر", kind: "place" },
    { term: "شيخًا تقيًّا", kind: "person" },
    { term: "شيخًا مالكيًّا متواضعًا", kind: "person" },
  ],
  ch9: [
    { term: "قريتي", kind: "place" },
    { term: "القاهرة", kind: "place" },
    { term: "الأزهر", kind: "place" },
    { term: "مجالس العلم", kind: "idea" },
    { term: "غرفة", kind: "place" },
    { term: "مرارة الوحدة", kind: "idea" },
  ],
  ch10: [
    { term: "الإمام محمد عبده", kind: "person" },
    { term: "تفسير القرآن", kind: "idea" },
    { term: "المتون والشروح", kind: "idea" },
    { term: "فهمٌ ونقد", kind: "idea" },
  ],
  ch11: [
    { term: "دواوين الشعر القديم", kind: "idea" },
    { term: "المقامات", kind: "idea" },
    { term: "كتب التراث", kind: "idea" },
    { term: "«الصبي»", kind: "person" },
    { term: "التقليد", kind: "idea" },
  ],
};
