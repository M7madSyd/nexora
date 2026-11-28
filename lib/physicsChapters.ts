export type PhysicsChapter = {
  id: string;
  title: string;
  icon: string;
  desc: string;
  labs: string[];
};

export const PHYSICS_CHAPTERS: PhysicsChapter[] = [
  {
    id: "ch1",
    title: "الباب الأول: التيار الكهربي وقوانين كيرشوف",
    icon: "⚡",
    desc: "قانون أوم، المقاومة النوعية، توصيل البطاريات، التوالي والتوازي، الدوائر المركبة، كيرشوف",
    labs: ["ohm", "resistivity", "batteries", "series-parallel", "meters", "kirchhoff"],
  },
  {
    id: "ch2",
    title: "الباب الثاني: المجال المغناطيسي والأجهزة",
    icon: "🧲",
    desc: "مجال السلك والملفات، القوة المغناطيسية، عزم الازدواج، الجلفانومتر وتحويلاته، الأوميتر",
    labs: ["magnetic", "coil", "force", "galvanometer", "torque", "ohmmeter"],
  },
  {
    id: "ch3",
    title: "الباب الثالث: الحث الكهرومغناطيسي",
    icon: "⚡",
    desc: "فاراداي والفيض، الحث الذاتي والمتبادل، الدينامو، المحول الكهربي",
    labs: ["faraday", "induction", "dynamo", "transformer"],
  },
  {
    id: "ch4",
    title: "الباب الرابع: دوائر التيار المتردد",
    icon: "🔆",
    desc: "دوائر R وL وC، الممانعة، فرق الطور، دائرة RLC والرنين",
    labs: ["ac", "rlc"],
  },
  {
    id: "ch5",
    title: "الباب الخامس: الفيزياء الحديثة",
    icon: "⚛️",
    desc: "الظاهرة الكهروضوئية، كومتون، دي برولي، الجسم الأسود، أنبوبة الأشعة المهبطية",
    labs: ["photoelectric", "quantum", "crt"],
  },
];

export function getPhysicsChapter(id: string) {
  return PHYSICS_CHAPTERS.find((c) => c.id === id);
}
