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
