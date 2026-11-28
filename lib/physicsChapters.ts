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
    desc: "فاراداي والفيض، الحث الذاتي والمتبادل، التيارات الدوامية، الدينامو، المحرك الكهربي، المحول",
    labs: ["faraday", "induction", "eddy", "dynamo", "motor", "transformer"],
  },
  {
    id: "ch4",
    title: "الباب الرابع: دوائر التيار المتردد",
    icon: "🔆",
    desc: "دوائر R وL وC وRL وRC، الممانعة وفرق الطور، الأميتر الحراري، تأثير التردد، RLC والرنين",
    labs: ["ac", "rl", "rc", "thermal", "frequency", "rlc"],
  },
  {
    id: "ch5",
    title: "الباب الخامس: الفيزياء الحديثة",
    icon: "⚛️",
    desc: "الظاهرة الكهروضوئية، كومتون، دي برولي، الجسم الأسود، أنبوبة الأشعة المهبطية",
    labs: ["photoelectric", "quantum", "crt"],
  },
  {
    id: "ch6",
    title: "الباب السادس: الطيف الذري وأشعة X",
    icon: "🌈",
    desc: "نموذج بور، مستويات الطاقة والانتقالات، المتسلسلات الطيفية وطيف الهيدروجين، أشعة X وأنبوبة كولدج",
    labs: ["bohr", "xray"],
  },
];

export function getPhysicsChapter(id: string) {
  return PHYSICS_CHAPTERS.find((c) => c.id === id);
}
