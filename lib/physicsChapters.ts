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
    desc: "فاراداي والفيض، قاعدة لنز واتجاه التيار المستحث، الحث الذاتي والمتبادل، التيارات الدوامية، الدينامو، المحرك، المحول",
    labs: ["faraday", "induction", "lenz", "eddy", "dynamo", "motor", "transformer"],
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
  {
    id: "ch7",
    title: "الباب السابع: الليزر",
    icon: "🔦",
    desc: "الانبعاث التلقائي والمستحث، الانعكاس السكاني، مكونات الليزر وأنواعه وتطبيقاته",
    labs: ["laser"],
  },
  {
    id: "ch8",
    title: "الباب الثامن: أشباه الموصلات والإلكترونيات الرقمية",
    icon: "💠",
    desc: "التطعيم P وN، الوصلة الثنائية والانحياز، منحنى الدايود، الترانزستور، النظام الثنائي والبوابات المنطقية",
    labs: ["semiconductor", "gates"],
  },
];

export function getPhysicsChapter(id: string) {
  return PHYSICS_CHAPTERS.find((c) => c.id === id);
}
