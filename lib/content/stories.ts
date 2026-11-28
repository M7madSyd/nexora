export interface StoryChapter {
  id: string;
  title: string;
  enTitle?: string;
  ar: string[];
  en?: string[];
}

export interface Story {
  id: string;
  icon: string;
  title: string;
  enTitle?: string;
  description: string;
  chapters: StoryChapter[];
}

export const stories: Story[] = [
  {
    id: "al-ayyam",
    icon: "🎙️",
    title: "الأيام — طه حسين يروي حياته",
    description: "عميد الأدب العربي يحكي سيرته الذاتية بنفسه فصلًا فصلًا: من القرية إلى الأزهر",
    chapters: [
      {
        id: "intro",
        title: "مدخل: أنا طه حسين.. اسمعوا حكايتي",
        ar: [
          "أنا طه حسين (1889-1973م)، عميد الأدب العربي. كتابي «الأيام» سيرتي الذاتية: قصة حياتي أرويها بنفسي نثرًا معتمدًا على ذاكرتي — فالسيرة لا تقوم على الخيال وحده كالرواية.",
          "لم أكتبها لأصدرها كتابًا، بل أمليتها لأتخلص من هموم وخواطر حزينة، ثم نُشرت في مجلة «الهلال» وجُمعت في كتاب.",
          "ستلاحظون أني أحكي عن نفسي بضمير الغائب فأسمي نفسي «الصبي» و«صاحبنا»، لأضفي موضوعية على تجربة شخصية جدًّا.",
          "وأرسم عالمي بالأصوات والروائح والحركة لأني فقدت بصري صغيرًا: صوت الشاعر، تجاوب الديكة، أزيز المرجل.. هذا أسلوبي، وبه امتحِّنوا.",
        ],
      },
      {
        id: "ch1",
        title: "الفصل 1: خيالات الطفولة",
        ar: [
          "أحكي لكم: أول ذكرياتي باهتة.. يوم لا أعرف له اسمًا ولا وقتًا، لكن أوضح ما أذكره سياج القصب أمام الدار، وكم كنت أحسد الأرانب التي تمر من ثناياه!",
          "وأذكر صوت الشاعر ينشد أخبار أبي زيد وخليفة ودياب — أخبار العرب التي ملأت خيالي.",
          "وفي الليل كنت أخاف العفاريت أتخيلها تصعد من تحت الأرض، فلا أنام مكشوف الوجه، ولا يطمئن قلبي إلا بأصوات النساء عائدات بالجرار من القناة — حينها أعرف أن الفجر طلع.",
        ],
      },
      {
        id: "ch2",
        title: "الفصل 2: ذاكرة صبي",
        ar: [
          "كنت أظن أن الدنيا تنتهي عند القناة القريبة، وأن ما وراءها عالم آخر تسكنه التماسيح والمسحورون!",
          "ويحيط بعالمي الصغير خطران لا ينقطعان: كلبا العدويين بنباحهما، وسعيد الأعرابي وامرأته «كوابس» ذات الحلقة الذهبية في أنفها.",
          "ثم عبرت القناة يومًا وأكلت التوت والتفاح في حديقة المعلم.. ولا أذكر كيف تغيرت الصورة بعدها — هكذا تخدعنا ذاكرة الطفولة.",
        ],
      },
      {
        id: "ch3",
        title: "الفصل 3: أسرتي",
        ar: [
          "أنا سابع ثلاثة عشر من أبناء أبي، وخامس أحد عشر من إخوتي — أسرة كبيرة، وكان لي بينهم مكان خاص.",
          "أحس من أمي رحمة وأحيانًا إهمالًا، ومن أبي لينًا وأحيانًا ازورارًا، ومن إخوتي احتياطًا يؤلمني لما فيه من إشفاق.",
          "وسرعان ما أدركت السبب: أن لغيري عليّ فضلًا، وأني لا أستطيع ما يستطيعون.. كلمة قاسية على قلب طفل.",
        ],
      },
      {
        id: "ch4",
        title: "الفصل 4: مرارة الفشل",
        ar: [
          "صرت «شيخًا» وأنا دون التاسعة لأني حفظت القرآن، وناداني أبواي وسيدنا: شيخًا!",
          "لكن أبي امتحنني يومًا بحضور سيدنا، فنسيت ما بعد «طسم» وظللت أكررها في سورة الشعراء ثم النمل ثم القصص..",
          "فقال أبي بهدوء: «قم، فقد كنت أحسب أنك حفظت القرآن». خرجت أتصبب عرقًا لا أدري: أألوم نفسي أم سيدنا أم أبي؟",
        ],
      },
      {
        id: "ch5",
        title: "الفصل 5: الشيخ الصغير",
        ar: [
          "جاءني سيدنا مسرورًا: أبي رضي عني بعد امتحان آخر وأعطاه الجبة، وقال إني رفعت رأسه وشرّفت لحيته.",
          "وأخذ عليّ عهد الوفاء: وضعت يدي على لحيته وأقسم لي ألا أهينها.",
          "وأعفاني من القراءة ذلك اليوم، وأخذتني كلمته بين الزهو والسخرية معًا.",
        ],
      },
      {
        id: "ch6",
        title: "الفصل 6: سعادة لا تدوم",
        ar: [
          "انقطعت عن الكتّاب وأتاني فقيه آخر إلى البيت، فظننت أني تخلصت من سيدنا والعريف إلى الأبد، وأطلقت لساني فيهما وأنا أنتظر السفر إلى الأزهر..",
          "ثم عدت إلى الكتّاب! فتعلمت الاحتياط في اللفظ، وأن الوعيد والعهود قد لا تُصدَّق.",
          "وتحملت سخرية الصبيان والأهل بصبر — درس ما زلت أذكره.",
        ],
      },
      {
        id: "ch7",
        title: "الفصل 7: الاستعداد للأزهر",
        ar: [
          "تأجل سفري سنة لصغر سني، وأشار أخي الأزهري أن أستعد بحفظ ألفية ابن مالك ثم من مجموع المتون: الجوهرة والخريدة والسراجية والرحبية ولامية الأفعال.",
          "أسماء كانت تقع من نفسي موقع الإعجاب وأنا لا أفهم منها شيئًا!",
          "وفي هذا الفصل يوم المولد، وما لقيه أخي الأزهري من إكرام وهو يتهيأ لإلقاء خطبة الجمعة.",
        ],
      },
      {
        id: "ch8",
        title: "الفصل 8: العلم بين مكانتين",
        ar: [
          "للعلم في القرى والأقاليم جلال ليس له مثله في العاصمة — قانون العرض والطلب! فكنت أكبّر العلماء كما يكبّرهم أهل الريف.",
          "وأصف لكم ثلاثة علماء في المدينة: شيخًا متعصبًا لفقه أبي حنيفة يغار من الفتى الأزهري فيحول بينه وبين المنبر.",
          "وشيخًا تقيًّا يتبرك به الناس، وشيخًا مالكيًّا متواضعًا يعمل بالأرض ويقرأ الحديث.",
        ],
      },
      {
        id: "ch9",
        title: "الفصل 9: من القرية إلى الأزهر",
        ar: [
          "خرجتُ من قريتي إلى القاهرة فتىً صغيرًا، حاملًا حلم أبي أن أصبح من علماء الأزهر، وكان أشد ما أدهشني فيها ضجيجها وزحامها بعد هدوء الريف.",
          "أحببتُ الأزهر في أول عهدي به: مجالس العلم في أروقته، وشيوخه الجالسون بأعمدته، وطلابه القادمون من كل بقعة.",
          "لكنني سكنتُ وحدي في غرفة بعيدًا عن رفاقي، فعرفتُ مرارة الوحدة وقسوتها، وكانت الليالي الطويلة أثقل ما مرّ عليّ.",
        ],
      },
      {
        id: "ch10",
        title: "الفصل 10: الإمام محمد عبده وسر التحول",
        ar: [
          "حضرتُ دروس الإمام محمد عبده في تفسير القرآن، فسمعتُ شرحًا يوقظ العقل لا حفظًا أعمى، وكان يشرح المعنى ويحلله ويربطه بالحياة.",
          "تعلمتُ منه أن العلم فهمٌ ونقد، لا تلقين وترديد، وظل أثره في نفسي نورًا لا ينطفئ.",
          "ثم بدأتُ أتمرد على الجمود: دروسٌ تُلقى بلا روح، وحفظٌ للمتون والشروح بلا فهم، فانصرفتُ شيئًا فشيئًا إلى قراءة ما أحب.",
        ],
      },
      {
        id: "ch11",
        title: "الفصل 11: إقبالي على الأدب",
        ar: [
          "أقبلتُ على الأدب إقبال العطشان على الماء: دواوين الشعر القديم، والمقامات، وكتب التراث، أقرأ لنفسي بلا معلم.",
          "وهكذا تغيرت حياتي: من شيخ صغير يحفظ، إلى أديب يقرأ ويفكر ويشك ويسأل — وهذه بذرة صراعي الطويل مع التقليد.",
          "تذكّروا معي: أنا طه حسين أروي قصتي بلسان «الصبي» وكأنني أتحدث عن شخص آخر — هذا سر من أسرار أسلوب الأيام.",
        ],
      },
    ],
  },
  {
    id: "monte-cristo",
    icon: "🏴‍☠️",
    title: "مونت كريستو — الكونت يروي قصته",
    enTitle: "The Count of Monte Cristo narrates his own story",
    description: "إدموند دانتيس يحكي قصة الظلم والهروب والعدالة بنفسه — كل فصل بالعربي ثم بالإنجليزي",
    chapters: [
      {
        id: "intro",
        title: "مدخل: أنا الكونت دي مونتي كريستو",
        enTitle: "Introduction: I am the Count of Monte Cristo",
        ar: [
          "أنا إدموند دانتيس.. أو كما يعرفني العالم الآن: الكونت دي مونتي كريستو. سأحكي لكم قصتي بنفسي: قصة بحّار ظُلم فغاب في السجن أربعة عشر عامًا، ثم عاد من العدم ليكافئ ويقتص.",
          "تعالوا أعرّفكم بأهل الحكاية: أنا إدموند دانتيس البحّار الأمين، وحبيبتي مرسيدس أجمل فتيات مرسيليا، وصديقي الوفي السيد موريل صاحب السفينة.",
          "والخصوم: دانجلار محاسب السفينة الحاسد، وفرناند الصياد الذي كان يحب مرسيدس، وكاديروس جاري الجشع، وفيلفورت وكيل النيابة الطموح.. وبطل آخر لن أنساه ما حييت: الأب فاريا صديقي ومعلمي في السجن.",
        ],
        en: [
          "I am Edmond Dantès, or as the world knows me now: the Count of Monte Cristo. I will tell you my story myself: the story of a sailor who was wronged, lost fourteen years in prison, then came back from nothing to reward and to punish.",
          "Meet the people of my tale: I am Edmond Dantès, the honest sailor; Mercédès, my beautiful fiancée; and M. Morrel, my loyal friend and the owner of the ship.",
          "And the enemies: Danglars, the jealous accountant; Fernand, the fisherman who loved Mercédès; Caderousse, my greedy neighbour; and Villefort, the ambitious prosecutor. And one hero I will never forget: Abbé Faria, my friend and teacher in prison.",
        ],
      },
      {
        id: "ch1-3",
        title: "الفصول 1-3: الوصول والمؤامرة والاعتقال",
        enTitle: "Chapters 1-3: The Return, the Plot and the Arrest",
        ar: [
          "عدت بسفينة فرعون إلى مرسيليا بعد أن مات قائدها الكابتن لوكلير أثناء الرحلة، وقدتُ السفينة بكفاءة حتى رشحني السيد موريل قائدًا جديدًا وأنا في التاسعة عشرة.",
          "كنت أسعد إنسان في مرسيليا: ترقية قريبة، وخطوبة من مرسيدس حبيبتي. لكن سعادتي أيقظت الأفاعي: دانجلار كان يحسدني على الترقية، وفرناند كان يغار مني على مرسيدس.",
          "كتب الاثنان خطابًا مجهولًا يتهمني بحمل رسالة لصالح نابليون — تهمة خيانة سياسية قاتلة — وكان جاري كاديروس جالسًا يشهد المؤامرة ولم يمنعها.",
          "وفي يوم حفل خطوبتي دخل الجنود واعتقلوني أمام الجميع. حقق معي فيلفورت، واكتشف أن الرسالة موجهة إلى أبيه نورتييه، فمزّقها وأمر بسجني في قلعة إف بلا محاكمة، ليحمي اسمه ومنصبه.",
        ],
        en: [
          "I returned to Marseilles with the ship Pharaon. Our captain, Leclère, had died during the voyage, and I led the ship home so well that M. Morrel chose me as the new captain. I was only nineteen.",
          "I was the happiest man in Marseilles: a new position and a wedding with my love Mercédès. But my happiness woke the snakes: Danglars envied my promotion, and Fernand was jealous because he loved Mercédès.",
          "The two men wrote an anonymous letter accusing me of carrying a message for Napoleon, a deadly political charge. My neighbour Caderousse sat there and watched the plot, and he did nothing.",
          "On my wedding day, soldiers came and arrested me in front of everyone. The prosecutor Villefort discovered the letter was addressed to his own father, Noirtier. He tore it up and sent me to the Château d'If with no trial, to protect his name and his career.",
        ],
      },
      {
        id: "ch4-6",
        title: "الفصول 4-6: السجن والأمل وسر الكنز",
        enTitle: "Chapters 4-6: Prison, Hope and the Secret of the Treasure",
        ar: [
          "ألقوا بي في قلعة إف: سجن جزيرة منيع وسط البحر لا يهرب منه أحد. صرت مجرد رقم: السجين رقم 34، وضاعت سنواتي بين الجدران حتى كدت أفقد عقلي من اليأس.",
          "ذات يوم سمعت حفرًا خلف الجدار: كان الأب فاريا، قسًا عجوزًا عالمًا، يحفر نفقًا للهرب. صار أبي الثاني ومعلمي: علّمني اللغات والعلوم والتاريخ، وحللنا معًا مؤامرة اعتقالي حتى عرفت أعدائي واحدًا واحدًا.",
          "وقبل أن يموت، أفضى إليّ فاريا بسرّه: كنز ضخم من الذهب والجواهر مخبأ في كهف بجزيرة مونتي كريستو. ثم مات بين ذراعيّ، وبقي السر معي وحدي.",
        ],
        en: [
          "They threw me into the Château d'If, a fortress prison on an island in the middle of the sea. I became just a number: prisoner 34. The years passed between the walls, and despair almost killed my mind.",
          "One day I heard digging behind the wall. It was Abbé Faria, an old and learned priest, digging a tunnel to escape. He became my second father and my teacher: he taught me languages, science and history, and together we analysed the plot against me until I knew my enemies one by one.",
          "Before he died, Faria told me his secret: a huge treasure of gold and jewels hidden in a cave on the island of Monte Cristo. Then he died in my arms, and the secret stayed with me alone.",
        ],
      },
      {
        id: "ch7-8",
        title: "الفصول 7-8: الهروب العبقري والكنز",
        enTitle: "Chapters 7-8: The Great Escape and the Treasure",
        ar: [
          "جاءتني الفكرة التي غيرت كل شيء: عندما حملوا جثة فاريا للدفن، اختبأت في كيس الدفن مكانه. ألقاني الحراس في البحر وأنا في الكيس، فخرجت وسبحت في العاصفة حتى أنقذتني سفينة مهربين.",
          "عملت مع المهربين شهورًا أستعيد قوتي، حتى جاءت الفرصة وركبت إلى جزيرة مونتي كريستو. حفرت في الكهف الذي وصفه فاريا.. ووجدته: ذهبًا وجواهر لا تُحصى، تمامًا كما قال.",
          "في لحظة واحدة تحولت من سجين يائس إلى واحد من أغنى رجال أوروبا. لكني لم أشترِ السعادة بالذهب.. اشتريت به العدالة.",
        ],
        en: [
          "Then came the idea that changed everything. When the guards carried Faria's body for burial, I hid inside the burial sack in his place. They threw the sack into the sea, and I got out and swam through the storm until a smugglers' ship saved me.",
          "I worked with the smugglers for months to get my strength back. When the chance came, I sailed to the island of Monte Cristo and dug in the cave Faria had described. And I found it: gold and jewels without end, exactly as he had said.",
          "In one moment I changed from a hopeless prisoner into one of the richest men in Europe. But I did not buy happiness with the gold. I bought justice.",
        ],
      },
      {
        id: "ch9-10",
        title: "الفصول 9-10: العودة بهوية جديدة ومكافأة الوفيين",
        enTitle: "Chapters 9-10: A New Identity and a Reward for the Loyal",
        ar: [
          "عدت إلى فرنسا رجلًا آخر: «الكونت دي مونتي كريستو» الغامض صاحب الثروة الخرافية. نظر أعدائي في وجهي ولم يعرفوني — أربعة عشر عامًا غيّرت ملامحي تمامًا.",
          "سألت عن أحبتي فوجدت المأساة: أبي مات جوعًا وأنا في السجن، ومرسيدس انتظرتني ثم تزوجت فرناند الذي صار نبيلًا باسم «الكونت دي مورسير»، وأعدائي الأربعة في قمة المجتمع والثراء.",
          "أول حساباتي كان مع الوفاء لا مع الانتقام: علمت أن السيد موريل على حافة الإفلاس وهمّ بالانتحار، فأرسلت له سفينة جديدة كاملة وثروة أنقذته في اللحظة الأخيرة. الوفي يستاهل.",
        ],
        en: [
          "I returned to France as another man: the mysterious Count of Monte Cristo, with unbelievable wealth. My enemies looked at my face and did not know me; fourteen years had changed me completely.",
          "I asked about my loved ones and found tragedy: my father had died of hunger while I was in prison, and Mercédès had waited for me and then married Fernand, who had become a nobleman called the Count de Morcerf. My four enemies were at the top of society.",
          "My first account was with loyalty, not revenge. I learned that M. Morrel was close to bankruptcy and was thinking of killing himself. I sent him a brand-new ship and a fortune that saved him at the last moment. The loyal man deserved it.",
        ],
      },
      {
        id: "ch11-12",
        title: "الفصول 11-12: سقوط المذنبين ورسالة النهاية",
        enTitle: "Chapters 11-12: The Fall of the Guilty and the Final Message",
        ar: [
          "بدأت العدالة بصبر الصياد: كشفت خيانة فرناند القديمة فهجرته مرسيدس وابنه، وأفلست دانجلار وراء صفقة مالية رتبتها بذكاء، وطاردت ضمير فيلفورت حتى فقد عقله بعد مأساة أسرته، ولقي كاديروس نهايته وهو يحاول استغلال الآخرين.",
          "وفي ذروة انتصاري سألت نفسي: هل تجاوزت حد العدالة؟ تعلمت أن الرحمة أعظم من القسوة، وأن الانتقام لا يعيد الماضي.",
          "رحلت أخيرًا مع هايديه التي علمتني الحب من جديد، وتركت للعالم رسالتي الخالدة: «Wait and hope — انتظر وتفاءل». فكل ما في هذه الحياة قابل للتحقيق لمن صبر ورجا.",
        ],
        en: [
          "Justice began with a hunter's patience: I exposed Fernand's old betrayal, and Mercédès and his son left him. I ruined Danglars through a clever financial plan. I haunted Villefort's conscience until he lost his mind after his family's tragedy. And Caderousse met his end while trying to exploit others.",
          "At the height of my victory I asked myself: did I go beyond justice? I learned that mercy is greater than cruelty, and that revenge cannot bring back the past.",
          "At last I sailed away with Haydée, who taught me to love again, and I left the world my timeless message: \"Wait and hope.\" Everything in this life is possible for those who wait and hope.",
        ],
      },
    ],
  },
];

export function getStory(id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}

export function getChapter(story: Story, chapterId: string): StoryChapter | undefined {
  return story.chapters.find((c) => c.id === chapterId);
}
