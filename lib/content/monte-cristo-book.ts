// The Count of Monte Cristo — rebuilt on the official Ministry of Education student book (Secondary 3, 2026/2027).
// English text: verbatim from the book (chapters 1-6 Term 1, chapters 7-12 Term 2). Arabic summaries, puzzles and
// notes are written from that text only. Source PDF:
// https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf

export interface MCBookPuzzle { q: string; options: string[]; correct: number; why: string }
export interface MCBookChapter { id: string; n: number; title: string; titleAr: string; term: 1 | 2; en: string[]; summaryAr: string; vocab: { w: string; m: string }[]; puzzles: MCBookPuzzle[] }

export const MC_BOOK_CHAPTERS: MCBookChapter[] = [
 {
  "id": "c1",
  "n": 1,
  "title": "The Arrival at Marseilles",
  "titleAr": "الوصول إلى مرسيليا",
  "term": 1,
  "en": [
   "##A Young Sailor’s Fortune",
   "Edmond Dantès stood proudly at the front of the ship Pharaon as it entered the port of Marseille. The wind pushed the sails, the sea sparkled in the sunlight, and sailors hurried across the deck. For Edmond, this was not just another journey; it was the beginning of a new life. He was only nineteen years old, but already the first mate of one of the finest ships of his company. His heart was full of hope and dreams, for he carried good news for both his employer and his family.",
   "The Pharaon had sailed from Smyrna, then stopped in Naples, and was finally returning to Marseille. On the voyage, the ship’s captain had fallen gravely ill. Edmond, young and ambitious, had taken command. He navigated storms, negotiated with traders, and brought the ship safely home with its cargo untouched. His skill and bravery impressed everyone on board. Even the old sailors, who at first had doubted him, now spoke of him with respect.",
   "As the ship neared the dock, a small crowd gathered to welcome it. Merchants, port workers, and families waited impatiently.",
   "Edmond felt his heart beat faster, for among the crowd stood the two people he loved most: his father, an old man who had given everything for his son, and Mercédès, the beautiful young woman who was promised to him.",
   "The ship anchored, and Edmond gave sharp, confident orders.",
   "“Lower the sails! Prepare the ropes! Secure the cargo!” His voice carried across the deck, and the sailors obeyed with speed. When the gangplank was lowered, Edmond ran down, eager to embrace his father and Mercédès. His father held him tightly, tears in his eyes. Mercédès smiled, her dark hair shining in the sunlight, her eyes full of love.",
   "“Edmond,” she whispered, “you are safe. I prayed for you every day.”",
   "“I am safe, and more than that,” Edmond replied. “I bring good news. The captain has died, but the owner, Monsieur Morrel, has promised to make me captain of the Pharaon. At nineteen, I shall have my own command!”",
   "His father’s hands trembled as he held him. “Captain! My son, you make me proud. Your mother would have been proud too.”",
   "Mercédès lowered her eyes modestly, though joy filled her heart. To be the wife of a captain meant security and honor. She dreamed of a small home near the sea, children playing by the shore, and a future bright with happiness.",
   "Monsieur Morrel soon appeared, a wealthy merchant with a kind smile. He greeted Edmond warmly and confirmed the promise. “You have shown courage and wisdom beyond your years. The Pharaon is yours to command, Edmond. Serve me faithfully, and you shall rise even higher.”",
   "The crowd cheered, and Edmond felt as if the whole world celebrated with him. Yet, while most smiled, not every face was full of joy. Hidden among the crowd was Fernand Mondego, a fisherman from Catalonia. He stood silently, his fists clenched, his eyes burning with jealousy. For Fernand loved Mercédès too, and he had long dreamed of marrying her. But she had chosen Edmond, and Fernand’s heart was filled with anger and envy.",
   "Another man, Danglars, the ship’s purser, also looked at Edmond with bitterness. During the voyage, Edmond had been promoted above him, and Danglars could not forgive this humiliation. To see a nineteen-year-old boy given the command of the Pharaon was, for him, an insult. His lips curled into a thin smile as he muttered to himself, “Captain Dantès… we shall see how long that lasts.”",
   "Unaware of the hatred growing around him, Edmond walked proudly through the streets of Marseille with his father and Mercédès at his side. They visited his father’s small home, where Edmond discovered a painful truth: his father had lived in poverty while he was away. Out of duty, the old man had repaid a debt of money that Edmond owed to a neighbor, leaving himself almost nothing to eat. Edmond was heartbroken, but he quickly gave his father all the wages he had earned. “From now on, you will want for nothing,” he promised.",
   "The evening brought more joy. Edmond and Mercédès walked along the shore, speaking of their future. The sea breeze touched their faces, and the horizon seemed to promise endless possibilities. They planned to marry as soon as possible. Mercédès leaned on Edmond’s arm and whispered, “I wish this happiness could last forever.”",
   "“It will,” Edmond answered confidently. “Nothing can take it from us.”",
   "But fate had other plans.",
   "##The Seeds of Betrayal",
   "While Edmond celebrated, Danglars and Fernand met secretly in a dark tavern. They spoke in low voices, their words heavy with malice.",
   "“Edmond has everything,” Fernand hissed. “Mercédès, success, the captaincy. While I—who has loved her since childhood—am left with nothing.”",
   "“And I,” said Danglars, “should be purser, second only to the captain. Instead, this boy takes the command, and I am forced to serve under him. His good fortune is insufferable.”",
   "The two men drank coffee, their eyes filled with hatred. It was then that Danglars suggested a plan. “What if Edmond were accused of being a traitor? What if someone wrote a letter to the authorities, claiming he carries messages from Napoleon’s supporters?”",
   "Fernand’s eyes lit with cruel hope. “If he is arrested, he will lose Mercédès. She will be mine.”",
   "“Exactly,” Danglars agreed. “And I shall have my revenge. He will never be captain if he is in prison.”",
   "That night, with careful handwriting, Danglars composed a letter. It accused Edmond Dantès of carrying a secret letter from Napoleon Bonaparte to his followers in Paris. The accusation was false, but it was dangerous. The government feared Napoleon, who had been exiled but still had many loyal supporters. To be suspected of helping him was enough to destroy a man’s life.",
   "When the letter was finished, Fernand delivered it to the local prosecutor. With that single act, Edmond’s future was poisoned.",
   "##Celebration and Shadows",
   "The next day, Edmond’s friends gathered for his betrothal feast. Laughter filled the air, music played, and tables were heavy with food and drinks. Mercédès wore a simple white dress, her face glowing with happiness.",
   "Cheers answered him, and for a moment, all seemed perfect.",
   "But outside, in the shadows, soldiers approached. At the height of the celebration, the door opened, and an officer entered with cold authority.",
   "“Edmond Dantès?” he asked.",
   "“Yes,” Edmond replied, surprised.",
   "“You are under arrest by order of the king’s prosecutor.”",
   "The room fell silent. Mercédès gasped, Edmond’s father trembled, and Edmond himself stood frozen with shock. He had done nothing wrong, yet strong hands seized him and led him away. The feast ended in confusion and sorrow. Mercédès cried out, “There must be a mistake! Edmond is innocent!” But her words were useless. The trap had closed, and Edmond’s bright future was already slipping into darkness."
  ],
  "summaryAr": "يصل إدموند دانتيس، ابن التاسعة عشرة، بالسفينة «فرعون» إلى ميناء مرسيليا بعد أن تولى القيادة إثر مرض القبطان ثم وفاته، ويعده السيد موريل بأن يجعله قبطانًا. يلتقي بأبيه وبخطيبته مرسيدس، لكن فرناند (صياد يحب مرسيدس) ودانجلار (أمين مشتريات السفينة Purser) يحسدانه. يتآمر الاثنان ويكتب دانجلار خطابًا كاذبًا يتهمه بحمل رسالة من أنصار نابليون، ويسلمه فرناند للمدعي العام. وفي يوم حفل الخطوبة يدخل الجنود ويقبضون عليه.",
  "vocab": [
   {
    "w": "helm",
    "m": "the wheel or position used to steer a ship"
   },
   {
    "w": "cargo",
    "m": "goods carried by a ship"
   },
   {
    "w": "loyal",
    "m": "faithful and true in friendship or duty"
   },
   {
    "w": "burden",
    "m": "something difficult that causes worry"
   },
   {
    "w": "shore",
    "m": "land at the edge of the sea"
   }
  ],
  "puzzles": [
   {
    "q": "Why did Edmond take command of the Pharaon during the voyage?",
    "options": [
     "The ship's captain had fallen gravely ill",
     "The owner ordered him to",
     "The crew voted for him",
     "The captain had retired"
    ],
    "correct": 0,
    "why": "النص: On the voyage, the ship's captain had fallen gravely ill. Edmond ... had taken command."
   },
   {
    "q": "What did Danglars suggest as a plan against Edmond?",
    "options": [
     "Writing a letter to the authorities accusing him of being a traitor",
     "Stealing the cargo",
     "Burning the ship",
     "Telling Morrel the truth"
    ],
    "correct": 0,
    "why": "Danglars suggested: What if someone wrote a letter to the authorities, claiming he carries messages from Napoleon's supporters?"
   }
  ]
 },
 {
  "id": "c2",
  "n": 2,
  "title": "A Treacherous Plot",
  "titleAr": "مؤامرة غادرة",
  "term": 1,
  "en": [
   "The celebration of Edmond Dantès’s betrothal had ended in shock and silence. The music had stopped, the sweets had turned bitter in the mouths of the guests, and Mercédès’s white dress, once a symbol of joy, now seemed like a garment of mourning. Edmond had been taken away by soldiers, accused of crimes he did not even understand.",
   "Mercédès clung to Edmond’s father, her face pale and wet with tears. “They cannot keep him,” she whispered. “Edmond is innocent. Everyone knows it.”",
   "The old man nodded, though his hands trembled. “Yes, child, but envy is a cruel enemy. I fear something dark has been planned.” Indeed, outside the walls of their humble home, two men congratulated themselves in secret: Danglars and Fernand. They had succeeded in their scheme, and now they waited for the storm to destroy their rival.",
   "##The Letter of Betrayal",
   "The false letter, written by Danglars and delivered by Fernand, had been placed into the hands of Gérard de Villefort, the deputy prosecutor of Marseille. Villefort was a young man of ambition, eager to rise in government. He read the accusation carefully: Edmond Dantès, sailor of the ship Pharaon, carries a letter from Napoleon Bonaparte to his supporters in Paris.",
   "At once, Villefort’s face darkened. Though many such letters had been rumored, this one carried danger. The country was ruled by King Louis XVIII, restored to the throne after Napoleon’s defeat. Any hint of Bonapartist activity was treated as treason. To protect the king, men had been executed for far less.",
   "“Bring this Edmond Dantès before me,” Villefort ordered. “We shall see what truth lies behind his smile.”",
   "##Interrogation",
   "Edmond was taken into a cold, stone room. His hands were bound, but his spirit was unbroken. He stood tall before the deputy prosecutor, confused but not afraid.",
   "“Monsieur Dantès,” Villefort began, “you are accused of carrying a letter from the exiled Emperor Napoleon to his supporters in Paris. What say you?”",
   "Edmond’s eyes widened with astonishment. “A letter? Yes, I was given a letter on the island of Elba by the dying captain of my ship. He begged me to deliver it, and I promised. I did not even read it. It was an act of duty, nothing more.”",
   "Villefort leaned forward, his eyes sharp. “Do you know to whom this letter was addressed?”",
   "“No, monsieur,” Edmond said honestly. “I only know it was to be delivered in Paris. I wished only to keep my word to my captain. I am a sailor, not a politician.”",
   "The sincerity in Edmond’s voice would have touched any fairhearted judge. But Villefort’s ambition clouded his sense of justice. For when he broke the seal and read the letter, he discovered a terrible truth: it was addressed to a Bonapartist leader—his own father. If the letter became public, Villefort’s family name would be ruined, and his career destroyed.",
   "His heart pounded as he faced the young sailor. Here was a man innocent of plotting, yet carrying evidence that could bring shame upon him.",
   "“You admit to carrying this letter?” Villefort demanded.",
   "“Yes,” Edmond replied. “But I swear to you, I had no idea of its contents. I would gladly burn it if it causes harm.”",
   "Villefort studied Edmond for a long moment. He saw the honesty, the innocence, the youth. Part of him longed to release the boy and clear his name, but his ambition refused.",
   "Villefort’s voice grew cold. “Edmond Dantès, you have confessed to carrying a letter from the enemy of the king. For this, you are guilty of treason. Guards, take him to the Château d’If.”",
   "“No!” Edmond cried. “I am innocent! Please, listen to me—”",
   "But his words were drowned by the clanging of the prison doors.",
   "##Reactions in Marseille",
   "When the news spread that Edmond had been imprisoned, shock and disbelief filled Marseille. Mercédès refused to believe it. She went from door to door, pleading with officials, crying out that Edmond was no traitor. “He knows only ships, sails, and the sea.” she said desperately.",
   "But her cries fell on deaf ears. The government was afraid of Napoleon’s return, and any man accused of serving him was guilty in their eyes.",
   "Edmond’s father grew weaker with grief. He had only his son in the world, and now even that comfort had been torn from him. He sat for hours by the window, staring at the sea, whispering Edmond’s name.",
   "Meanwhile, Danglars and Fernand celebrated quietly. Danglars smiled to himself, imagining the Pharaon under his influence now that Edmond was gone. Fernand, though, cared only for Mercédès. He visited her daily, pretending to comfort her, but secretly hoping her despair would push her into his arms. Yet each time, Mercédès turned away, her loyalty to Edmond unshaken.",
   "“I will wait for him,” she said firmly. “If he is in prison for a hundred years, still I will wait.”",
   "Her words cut Fernand’s heart like a knife.",
   "Villefort’s Secret Late at night, Villefort sat in his study, the letter spread before him. His hands shook as he read his father’s name once again. If the king discovered that Gérard de Villefort’s father was a traitor, all his dreams of power would collapse.",
   "His fiancée’s family was royalist, his own career depended on loyalty to the crown. Everything he had worked for could vanish in an instant.",
   "“I must destroy this letter,” Villefort muttered. With cold determination, he threw the letter into the fire. The flames consumed the paper, turning it into ash.",
   "Then he whispered, “Farewell, Edmond Dantès. You are sacrificed for my future.”",
   "The Journey to the Château d’If At dawn, soldiers dragged Edmond from his cell. Shackled and pale, he was pushed into a small boat that carried him across the waters of Marseille. He looked desperately at the city—the port where he had dreamed of being captain, the house where his father waited, the streets where he had walked with Mercédès. Every sight pierced his heart like a blade.",
   "“Where are you taking me?” he cried.",
   "“To the Château d’If,” one guard replied grimly.",
   "Edmond’s blood turned cold. The Château d’If was a fortressprison built on a rocky island, infamous for housing traitors and prisoners. Few who entered its gates ever returned.",
   "As the boat approached the dark stone walls rising from the sea, Edmond’s spirit sank. He stretched out his hands toward the city, shouting, “Mercédès! Father! Help me!” But no voice answered, only the crash of the waves against the rocks.",
   "As the iron doors shut, he felt the world of freedom and love slip away, leaving only hollow pain within him.”",
   "##The Plot Completed",
   "Back in Marseille, Fernand and Danglars exchanged satisfied glances.",
   "“Dantès is gone,” Danglars said quietly. “The sea has swallowed him, though he lives still.”",
   "Fernand nodded, his eyes fixed on Mercédès from a distance.",
   "“Yes, gone. And now she will be mine.”",
   "But deep in his heart, he knew the truth: though Edmond was imprisoned, his spirit lived on in the heart of Mercédès, and no chains could break that bond."
  ],
  "summaryAr": "يقع الخطاب الكاذب في يد جيرار دي فيلفورت، نائب المدعي العام الطموح. يستجوب إدموند الذي يقول إنه حمل الخطاب من جزيرة إلبا بوصية القبطان المحتضر دون أن يقرأه. حين يفتح فيلفورت الخطاب يكتشف أنه موجه إلى أبيه (زعيم بونابرتي)، فيحرقه حمايةً لمستقبله ويأمر بسجن إدموند في قلعة إف بتهمة الخيانة. مرسيدس تنتظره وتقول إنها ستنتظره حتى لو مائة عام، وفرناند ودانجلار يحتفلان.",
  "vocab": [
   {
    "w": "affection",
    "m": "great liking or love for someone"
   },
   {
    "w": "envy",
    "m": "feeling of jealousy about someone else's success"
   },
   {
    "w": "betrayal",
    "m": "breaking trust by being disloyal"
   },
   {
    "w": "destiny",
    "m": "what is meant to happen in the future"
   },
   {
    "w": "fiancé(e)",
    "m": "the person engaged to be married"
   },
   {
    "w": "ceremony",
    "m": "a formal public event"
   }
  ],
  "puzzles": [
   {
    "q": "Why did Villefort burn the letter?",
    "options": [
     "It was addressed to his own father, and it could ruin his career",
     "It was a forgery he recognised",
     "It contained a secret code",
     "Edmond asked him to"
    ],
    "correct": 0,
    "why": "الخطاب موجه إلى والده، وكشفه كان سيدمر اسم العائلة ومستقبله."
   },
   {
    "q": "Where did Edmond say he got the letter?",
    "options": [
     "On the island of Elba, from the dying captain of his ship",
     "In Naples from a merchant",
     "From Danglars",
     "In Paris"
    ],
    "correct": 0,
    "why": "Edmond: I was given a letter on the island of Elba by the dying captain of my ship."
   }
  ]
 },
 {
  "id": "c3",
  "n": 3,
  "title": "Betrayal and Arrest",
  "titleAr": "الخيانة والاعتقال",
  "term": 1,
  "en": [
   "The night of Edmond Dantès’s arrest remained etched in the memory of all who had gathered to celebrate his betrothal. What should have been the happiest evening of his young life had become a nightmare. The music had stopped, the laughter had died, and soldiers had led him away as though he were a criminal. The faces of his father and Mercédès, full of terror and disbelief, haunted him as he sat alone in his cold prison cell.",
   "##Shadows of Conspiracy",
   "Long before the soldiers had arrived, betrayal had already taken root. Danglars, the purser of the Pharaon, and Fernand, the jealous fisherman who desired Mercédès, had finished their treacherous letter of denunciation. Together they accused Edmond of being a traitor, secretly plotting against the country.",
   "They had written with clever words, just enough truth to make the lie seem real. Edmond had indeed received a letter on the island of Elba, and he had promised his dying captain to deliver it. That innocent act of loyalty became twisted into proof of treason.",
   "When the soldiers entered the feast, Edmond had no idea of the invisible web already closing around him.",
   "##The Interrogation",
   "In the office of Gérard de Villefort, deputy prosecutor of Marseille, Edmond tried to explain himself. His voice was steady at first, confident in his innocence.",
   "“I am loyal to the king,” he said. “I have never spoken with enemies”. I am a sailor, monsieur, nothing more. I only carried out the final wish of my captain.”",
   "Villefort, however, was torn between duty and ambition. In his hand lay the very letter that condemned not only Edmond but also Villefort’s own father. If the letter were revealed, his career would collapse, his future destroyed.",
   "“You admit to carrying this letter?” Villefort pressed.",
   "“Yes,” Edmond answered honestly, “but I did not know what it contained. I swear it, monsieur.”",
   "Villefort burned the letter in secret, protecting himself, but condemned Edmond aloud. “By your own confession, you carried a message from the enemy of the king. That is treason.”",
   "Edmond’s heart froze. “But I am innocent!” he cried.",
   "“Perhaps,” Villefort replied coldly. “But the law does not ask for innocence. It asks for proof. And the proof condemns you.”",
   "##The Arrest Confirmed",
   "Back in Marseille, word spread quickly that Edmond had been taken to the Château d’If. People whispered his name in markets and taverns. Some pitied him, but others shrugged, saying, “Where there is smoke, there is fire.”",
   "Only those who truly loved him—his father, Mercédès, and Monsieur Morrel—refused to believe the accusations.",
   "Mercédès, desperate, went to every official she could reach.",
   "“Edmond is no traitor,” she pleaded. “His only love is the sea.” But her words met closed doors and deaf ears. No one dared question the orders of the prosecutor.",
   "Morrel, Edmond’s employer, went personally to the authorities, offering his word as a man of honor that Edmond was loyal. Yet even his respected voice carried no weight against the written denunciation.",
   "##Enemies in the Shadows",
   "While the innocent fought for Edmond, his enemies quietly rejoiced.",
   "Danglars, relieved to see the young sailor removed from command, already dreamed of power within the company. “With Dantès gone, I can shape the future of the Pharaon as I please,” he thought.",
   "Fernand, meanwhile, turned his eyes to Mercédès. He visited her often, pretending to be her comfort. “I know you suffer,” he told her softly. “But Edmond is gone. They will not free him. You must not waste your youth in waiting.”",
   "But Mercédès shook her head, her eyes filled with fire. “I belong to Edmond. Until the day he returns, I will not listen to another.” Her loyalty stabbed Fernand with pain, but also fed his anger. “Then let him rot in the Château d’If,” he muttered to himself. “One day you will have no choice but to turn to me.”",
   "##Life Behind Bars",
   "In the Château d’If, Edmond experienced the slow death of hope. The prison was a fortress of stone, standing on a lonely island, its windows barred and its corridors damp with sea air.",
   "When Edmond first arrived, he begged for mercy. “There is a mistake,” he cried to the jailer. “I am innocent!”",
   "The jailer laughed cruelly. “All here say the same, young man. Yet they remain.”",
   "Edmond was dragged through a long corridor lit only by torches. The smell of salt and mildew clung to the air. Guards mocked him as they pushed him into a narrow cell with a straw bed, a broken jug for water, and walls damp with cold. “This is your palace, captain,” one guard sneered. Edmond’s heart sank. The word “captain,” once a promise of honor, now sounded like an insult. He collapsed on the straw, covering his face with his hands. In a single day he had lost his freedom, his father, his love, and his future. He cried out to the heavens, “Why am I here? What crime have I committed?” But the stones gave no answer.",
   "Days passed into weeks, weeks into months. Edmond’s youthful energy drained away, replaced by despair. He counted the stones in his cell, traced patterns in the cracks of the wall, and listened endlessly to the sea pounding against the rocks outside.",
   "At times he shouted his innocence into the darkness, but no one listened. His only visitors were the guards who brought him bread and water.",
   "##The Suffering of His Father",
   "Back in Marseille, Edmond’s father grew weaker each day.",
   "Without his son’s support, the old man fell into poverty and despair. He refused food, his only comfort the memory of Edmond’s voice. Morrel, kind-hearted and loyal, tried to help him, but grief was stronger than charity.",
   "“Your son is innocent,” Morrel told him. “I swear to you, I will not abandon him.”",
   "The old man squeezed his hand weakly. “Tell him… tell my Edmond… that I loved him.” Soon after, his frail heart gave out, and he died alone, whispering his son’s name.",
   "##Mercédès’s Despair",
   "For Mercédès, each day without Edmond was torture. She waited at the shore, gazing at the island prison across the water, as if her eyes could pierce the walls and reach him.",
   "She prayed constantly for his return, refusing every suggestion that she should forget him. Her beauty and loyalty only increased Fernand’s obsession. He promised himself that if Edmond never returned, Mercédès would one day be his, no matter the cost.",
   "Villefort’s Ambition Meanwhile, Gérard de Villefort enjoyed the rewards of his betrayal. By sending Edmond to prison and destroying the letter, he had secured his position with the royalists. He was praised for his vigilance, promoted for his loyalty, and prepared for marriage into a powerful family.",
   "Yet sometimes, late at night, he dreamed of Edmond’s face— honest, confused, and pleading."
  ],
  "summaryAr": "يعيد الفصل سرد المؤامرة من جانب دانجلار وفرناند، واستجواب فيلفورت الذي يحرق الخطاب سرًّا ويدين إدموند علنًا: «القانون لا يسأل عن البراءة بل عن الدليل». يرفض أبوه ومرسيدس وموريل تصديق التهمة. في قلعة إف يعيش إدموند في زنزانة رطبة ويفقد الأمل شيئًا فشيئًا، ويموت أبوه فقيرًا حزينًا، وتواصل مرسيدس انتظاره بينما يترقى فيلفورت.",
  "vocab": [
   {
    "w": "accusation",
    "m": "the act of saying someone did something wrong"
   },
   {
    "w": "evidence",
    "m": "information that proves something is true"
   },
   {
    "w": "arrest",
    "m": "the act of taking someone by law or force"
   },
   {
    "w": "deceit",
    "m": "the act of tricking or lying to others"
   },
   {
    "w": "suspicion",
    "m": "feeling that someone may be guilty"
   }
  ],
  "puzzles": [
   {
    "q": "Which three people refused to believe the accusation against Edmond?",
    "options": [
     "His father, Mercédès and Monsieur Morrel",
     "Danglars, Fernand and Villefort",
     "Mercédès, Fernand and Morrel",
     "His father, the jailer and Danglars"
    ],
    "correct": 0,
    "why": "النص: Only those who truly loved him — his father, Mercédès, and Monsieur Morrel — refused to believe the accusations."
   },
   {
    "q": "What happened to Edmond's father?",
    "options": [
     "He grew weaker, fell into poverty and despair, and died",
     "He moved to Paris",
     "He joined Morrel's company",
     "He was arrested too"
    ],
    "correct": 0,
    "why": "Edmond's father grew weaker each day... his frail heart gave out, and he died alone."
   }
  ]
 },
 {
  "id": "c4",
  "n": 4,
  "title": "The Prison of Château d’If",
  "titleAr": "سجن قلعة إف",
  "term": 1,
  "en": [
   "The Château d’If stood like a dark sentinel in the middle of the sea. Its heavy walls rose from the rocks, defying both waves and storms. To sailors it was a dreaded sight, for they knew it as a place of despair, where prisoners disappeared into silence and rarely returned.",
   "For Edmond Dantès, this fortress became his world. The iron gates had swallowed him, and now only damp stone and the sound of the sea surrounded him.",
   "##Days Without Hope",
   "Time lost its meaning inside the prison. Day and night blended together, marked only by the arrival of stale bread and dirty water. Edmond counted the stones in his cell, traced the cracks with his fingers, and tried to measure time by the thin ray of light that slipped through the tiny window high above.",
   "At first, he dreamed of rescue. He imagined that Monsieur Morrel would save him, that Mercédès would plead for him, that Villefort would confess his mistake. But weeks turned into months, and no one came.",
   "The silence of the prison began to crush his spirit. He shouted his innocence until his voice broke, but the guards only laughed. Sometimes they answered with cruel jokes: “Yes, yes, everyone here is innocent!”",
   "Hunger gnawed at him, loneliness consumed him, and despair whispered dark thoughts into his ear. “Perhaps it is better to die,” he told himself. He considered starving himself, ending his pain.",
   "##A Flicker of Life",
   "One evening, as Edmond lay in hopeless silence, he heard it again: a faint, steady scratching sound. It seemed to come from beneath the floor, like claws against stone. At first, he thought it was rats, but the rhythm was too deliberate.",
   "Edmond pressed his ear to the floor. The sound grew clearer.",
   "Someone was digging.",
   "His heart leapt. He tapped lightly on the stone with a piece of broken jug. The scratching stopped, then resumed more quickly, as if in answer. Edmond cried out with joy. He was not alone!",
   "From that moment, hope returned to his soul.",
   "##The Neighbor",
   "Night after night, Edmond listened to the mysterious digging.",
   "Slowly, patiently, he began to loosen the stones in his own cell to help. He tore at the walls with his bare hands, using iron nails from his bed as tools. His fingers bled, but he felt alive again.",
   "After weeks of effort, a small tunnel opened, and through the dust and darkness Edmond saw another human face. It was lined with age and wisdom, the eyes bright with intelligence.",
   "“Who are you?” Edmond whispered.",
   "“I am Abbé Faria,” the man replied in a low voice. “A prisoner, like you.”",
   "The two men reached out their hands and clasped them tightly.",
   "In that moment, Edmond felt reborn.",
   "##Abbé Faria",
   "The old man explained how he had spent years trying to dig an escape tunnel. He had miscalculated and arrived at Edmond’s cell instead of the outer wall. Yet he did not regret it, for now he had a companion.",
   "Abbé Faria had been imprisoned for political reasons. He had served princes, kings, and ministers, but his intelligence made him dangerous to powerful enemies.",
   "Yet instead of losing hope, the priest had turned his prison into a school. He had written books in his memory, solved problems in his head, and taught himself new sciences by sheer thought.",
   "“You see, my son,” he told Edmond, “a man may lose his freedom, but he must never lose his mind. That is the true prison.”",
   "Edmond listened with awe. He had been a sailor, skilled at reading the winds and the waves, but untrained in books. Now, locked in darkness, he found a teacher who could open doors in his mind wider than the ocean itself.",
   "Edmond’s heart filled with gratitude. “I thought I would die alone. You have saved me.”",
   "The abbé smiled kindly. “No, my son. Perhaps it is you who will save me. Together, we may yet find freedom.”",
   "Day after day, the two prisoners widened the passage, crawling through to spend hours together. The guards suspected nothing, for Edmond and the abbé were careful to hide their work.",
   "##Lessons in the Darkness",
   "More than freedom, Abbé Faria gave Edmond something greater: knowledge.",
   "The old man was a priest and a scholar, fluent in languages, skilled in mathematics, history, and philosophy. He had studied politics, science, and human nature. And now, in the silence of the prison, he shared his wisdom with Edmond.",
   "“Since we cannot live free,” the abbé said, “let us at least live usefully. Each day, I will teach, and you will learn.”",
   "So Edmond became his student. He learned Italian, English, and even some Arabic. He studied history and geography, science and strategy. His mind, once simple and youthful, grew sharp and disciplined.",
   "“I entered this prison a sailor,” Edmond thought, “but I will leave it a scholar.”",
   "##The Story of the Treasure",
   "One night, as the two men whispered in the tunnel, the abbé grew serious. “There is something more, Edmond, something I have never told another soul. If fate wills it, this secret may one day save you.”",
   "He leaned close and revealed the story of a vast treasure hidden on the island of Monte Cristo. He told of a map, of riches beyond imagination—gold, jewels, and priceless artifacts, concealed long ago by the Spada family.",
   "At first, Edmond thought it was a dream. “Such a fortune cannot be real.”",
   "The abbé smiled. “I assure you, it is real. And if ever you escape this prison, the treasure shall be yours. Promise me that you will use it wisely, not for greed, but for justice.”",
   "Edmond’s heart burned. For the first time since his arrest, he saw a future—not as a broken prisoner, but as a man with power to change his fate.",
   "##Sickness and Despair",
   "The abbé suffered from terrible seizures, violent fits that shook his body and left him weak for days. He knew his time was short. “My dear Edmond,” he whispered during one of these attacks, “if I die before we escape, the secret of the treasure is yours. Here, I have drawn the map. Take it. Remember Monte Cristo.”",
   "Edmond held his hand firmly. “No, father. You will live. Together we shall escape.”",
   "But in his heart he feared otherwise."
  ],
  "summaryAr": "تقف قلعة إف كحارس مظلم وسط البحر. يفقد إدموند الأمل ويفكر في الموت، حتى يسمع صوت حفر خلف الجدار. يحفر هو أيضًا حتى يلتقي بالأب فاريا، سجين عجوز عالم أخطأ حساب نفقه فوصل إلى زنزانته. يصير فاريا معلمه: يعلمه اللغات والرياضيات والتاريخ، ثم يحكي له سر كنز عائلة سبادا المخبأ في جزيرة مونتي كريستو ويطلب منه استخدامه للعدالة لا للجشع.",
  "vocab": [
   {
    "w": "dungeon",
    "m": "a dark underground prison cell"
   },
   {
    "w": "despair",
    "m": "great sadness and loss of hope"
   },
   {
    "w": "injustice",
    "m": "something unfair or morally wrong"
   },
   {
    "w": "suffer",
    "m": "to experience pain or hardship"
   },
   {
    "w": "prisoner",
    "m": "a person kept in jail"
   },
   {
    "w": "endure",
    "m": "to continue through difficulty without giving up"
   }
  ],
  "puzzles": [
   {
    "q": "Why did Abbé Faria arrive in Edmond's cell?",
    "options": [
     "He had miscalculated his tunnel and reached Edmond's cell instead of the outer wall",
     "The guards moved him",
     "Edmond called him",
     "He was looking for Edmond"
    ],
    "correct": 0,
    "why": "The abbé ... had miscalculated and arrived at Edmond's cell instead of the outer wall."
   },
   {
    "q": "Which family hid the treasure on the island of Monte Cristo?",
    "options": [
     "The Spada family",
     "The Morrel family",
     "The Villefort family",
     "The Faria family"
    ],
    "correct": 0,
    "why": "The abbé revealed ... a vast treasure hidden on the island of Monte Cristo ... concealed long ago by the Spada family."
   }
  ]
 },
 {
  "id": "c5",
  "n": 5,
  "title": "A Ray of Hope",
  "titleAr": "بصيص أمل",
  "term": 1,
  "en": [
   "##Lessons in the Cell",
   "The days passed quickly now. Each time the guards left, Edmond crawled through the hidden tunnel to the abbé’s cell, where the old priest gave him lessons.",
   "They began with languages. The abbé taught him Italian, English, and Spanish. He showed him how to read and write better French, and even taught him Latin. Edmond repeated words until he could speak with fluency.",
   "Then came history and geography. Faria traced maps of Europe on the dusty floor, explaining how nations rose and fell. He spoke of Rome, Greece, and the empires of the past. Edmond’s imagination soared; though his body was trapped, his mind traveled across continents and centuries.",
   "Mathematics followed—numbers, geometry, and astronomy.",
   "Edmond learned how to measure the stars, how to calculate distances, how to reason with logic.",
   "“You see,” said the abbé, “knowledge is power. If you escape this place, you will not be only a free man, but a man armed with wisdom.”",
   "##The Father He Never Had",
   "More than lessons, Abbé Faria gave Edmond something he had lost: a father.",
   "“My poor father died alone while I was imprisoned,” Edmond once said with sorrow.",
   "The abbé placed a hand on his shoulder. “Then let me be your father now. God has sent us to each other in this place. You will be my son, and I will be your teacher.”",
   "From that moment, their bond deepened. Edmond found in the abbé not only knowledge, but love, patience, and guidance.",
   "##The Mystery of His Betrayal",
   "With Faria’s help, Edmond began to examine the events that had led to his imprisonment. The abbé listened carefully as Edmond recounted his arrest, Villefort’s interrogation, and the mysterious letter.",
   "The old priest’s sharp mind connected the pieces.",
   "“Do you not see?” he said.",
   "“It was not chance. It was a plot. Danglars, who envied your promotion to captain, and Fernand, who desired Mercédès, worked together to destroy you.",
   "Villefort, fearing the letter would expose his own father’s politics, silenced you. Each man had something to gain from your ruin.”",
   "Edmond’s eyes widened. Until now, he had thought it was just a mistake. But hearing the priest’s explanation, he understood the truth: he had been betrayed.",
   "His heart burned with anger, but the abbé placed a firm hand on his arm.",
   "“Do not let hatred consume you, my son. Knowledge and patience are stronger than rage. One day, justice will come, but it must be guided by wisdom.”",
   "The abbé smiled. “Because I see in you a good heart. You were betrayed, yet you remain noble. God has chosen you for this destiny.”",
   "##The Priest’s Illness",
   "But even as hope grew, Edmond noticed the abbé’s health fading. Terrible fits seized him, leaving him pale and trembling. His strength weakened, and though he smiled bravely, Edmond saw fear in his eyes.",
   "“Do not be afraid,” Edmond said. “I will care for you as you cared for me.”",
   "The priest shook his head gently. “No, my son. My time will soon end. But your life is just beginning. You must prepare for freedom, and for the treasure.”",
   "He gave Edmond a small piece of parchment, carefully hidden in the lining of his clothes. On it was the secret map of Monte Cristo. Edmond pressed it to his heart.",
   "##The Escape Plan",
   "Together they continued to dig. The tunnel grew longer, reaching toward the sea. They planned to escape side by side, swimming to the shore, then sailing away.",
   "But one night, as they worked, the abbé collapsed, gasping for breath. Edmond lifted him in his arms, but the priest’s face was pale and his voice weak.",
   "“My dear Edmond,” he whispered, “if I die, promise me that you will not give in to despair. Live, escape, and use the treasure for justice, not for vengeance alone.”",
   "Edmond wept, but swore the promise.",
   "##Wisdom That Remains",
   "The abbé knew the end was near. In his final days, he spoke not of riches, but of wisdom.",
   "“Remember, my son,” he said, “true greatness is not in wealth, but in how you use it. The world is full of men who destroy, but few who build. Be among the builders. Forgive when you can, but punish when you must. Above all, never lose your soul in the fire of revenge.”",
   "Edmond listened carefully, memorizing each word as if it were sacred scripture.",
   "##The Final Gift",
   "At last, one quiet evening, Abbé Faria closed his eyes for the last time. His hand rested in Edmond’s, his face peaceful.",
   "Edmond knelt by his side, his heart breaking. “Father, teacher, friend—what will I do without you?”",
   "Yet even in death, the old priest’s presence remained. His lessons, his love, and his secret had transformed Edmond from a simple sailor into a man of learning, purpose, and destiny.",
   "Edmond wiped his tears, clutching the map of Monte Cristo. “I will escape. I will live. And I will honor your name.”"
  ],
  "summaryAr": "يتعلم إدموند من فاريا اللغات (الإيطالية والإنجليزية والإسبانية واللاتينية) والتاريخ والجغرافيا والرياضيات، ويصير فاريا أبًا له. يحلل فاريا القصة ويشرح أن دانجلار حسد ترقيته وفرناند أراد مرسيدس وفيلفورت خاف على أبيه، وينصحه ألا يترك الكراهية تأكله. يمرض فاريا ويعطي إدموند خريطة مونتي كريستو، ويوصيه بالحكمة وعدم ضياع روحه في نار الانتقام، ثم يموت.",
  "vocab": [
   {
    "w": "companion",
    "m": "a close friend who shares time with you"
   },
   {
    "w": "wisdom",
    "m": "knowledge combined with good judgment"
   },
   {
    "w": "treasure",
    "m": "a secret or hidden collection of riches"
   },
   {
    "w": "tunnel",
    "m": "a passage dug underground"
   },
   {
    "w": "escape",
    "m": "the act of getting free from danger or prison"
   },
   {
    "w": "guidance",
    "m": "advice or direction to help someone"
   }
  ],
  "puzzles": [
   {
    "q": "According to Faria, who was behind Edmond's imprisonment?",
    "options": [
     "Danglars (envy), Fernand (desire for Mercédès) and Villefort (fear for his father's politics)",
     "Only Danglars",
     "Morrel and Faria",
     "The king"
    ],
    "correct": 0,
    "why": "Faria: Danglars, who envied your promotion..., Fernand, who desired Mercédès... Villefort, fearing the letter would expose his own father's politics."
   },
   {
    "q": "What did Faria say about greatness?",
    "options": [
     "True greatness is not in wealth, but in how you use it",
     "Greatness is in power",
     "Greatness is in revenge",
     "Greatness is in escape"
    ],
    "correct": 0,
    "why": "Remember, my son, true greatness is not in wealth, but in how you use it."
   }
  ]
 },
 {
  "id": "c6",
  "n": 6,
  "title": "The Secret of the Treasure",
  "titleAr": "سر الكنز",
  "term": 1,
  "en": [
   "Edmond Dantès had lost his only friend. The death of Abbé Faria left him in deep sorrow. The priest had been his teacher, his father, and the light in his long years of darkness. But along with grief, Edmond felt a new power rising in his heart—a sense of duty, hope, and determination. The priest had given him more than knowledge; he had given him a future.",
   "##Alone with a Secret",
   "For several days, Edmond sat in silence in his cell, holding the small parchment the abbé had left him. On it were strange symbols and words, which described the hiding place of a great treasure buried on the island of Monte Cristo.",
   "Each time he read the paper, his mind filled with visions: mountains of gold, bags of silver, boxes of jewels, rare statues, and crowns once worn by princes. The treasure of the Spada family was said to be beyond measure.",
   "At first, Edmond thought it was a dream, too fantastic to be real. But the abbé was never a liar or a fool. If he had spoken of the treasure, then it truly existed. And if it existed, Edmond swore he would find it.",
   "“This treasure,” he whispered to himself in the darkness, “is not for greed. It is the tool given to me by God. With it, I shall reward the good and punish the guilty.”",
   "##The Priest’s Last Lesson",
   "Edmond remembered the old priest’s final words: “Do not let hatred consume you. Use the treasure for justice, not for vengeance alone.” He repeated those words often, as if they were a prayer. Yet in his heart, anger burned like a hidden fire. Danglars, Fernand, Villefort—those names echoed in his mind. Each man had stolen his youth, his love, and his freedom.",
   "But Edmond forced himself to wait. First escape. Then treasure. Then justice.",
   "##The Plan to Escape",
   "The death of Abbé Faria gave Edmond an unexpected opportunity. One morning, as the guards carried food into his cell, he heard them speak in low voices.",
   "“The old priest is dead,” one said. “We’ll sew him into a sack tonight and throw him into the sea.”",
   "Edmond’s heart jumped. If the guards carried away a sack, perhaps he could take the abbé’s place. In the darkness of night, no one would notice until it was too late.",
   "That evening, when the guards left, Edmond acted quickly. He dug into the priest’s cell, found the body, and kissed his forehead one last time. Then, with trembling hands, Edmond laid the body in his own bed and covered it.",
   "Next, he slipped into the sack meant for the dead. He tied the rope from inside as best as he could, holding a sharp piece of iron in his hand to cut it later.",
   "His heart beat wildly. If the plan failed, he would be thrown alive into the sea and drowned. But if it succeeded, freedom awaited.",
   "##The Burial at Sea",
   "Soon, two guards entered. Without checking, they lifted the heavy sack, carried it along the corridors, and climbed to the top of the fortress wall. Edmond felt the cold night air and heard the waves below.",
   "“Ready?” one guard asked.",
   "“Throw him!” said the other.",
   "The sack flew into the air, and Edmond plunged into the icy sea. The shock of water nearly made him scream, but he bit his lips. Weighted down by cannonballs tied to the sack, he began to sink fast. Desperate, he cut through the canvas with his iron piece, tore the rope, and swam upward with all his strength.",
   "At last, his head broke the surface. He filled his lungs with air and looked back. Behind him stood the black shadow of Château d’If, the prison of his nightmares. In front of him stretched the endless sea—his path to freedom.",
   "##A Sailor Once Again",
   "Edmond swam all night, guided by the stars as he had done years before as a sailor. Exhausted, he reached a small deserted island. There he rested, half-dead but alive.",
   "The next morning, he saw a fishing boat passing. Using a piece of wood as a signal, he called out. The fishermen pulled him aboard. “Who are you?” they asked.",
   "“A poor sailor shipwrecked in the storm,” Edmond replied. It was not the full truth, but it saved him.",
   "From that day, Edmond returned to the sea under a false name.",
   "He worked with sailors, hiding his real identity, waiting for the chance to reach the island of Monte Cristo.",
   "##Dreams of Monte Cristo",
   "As the days turned into weeks, Edmond’s mind returned again and again to the treasure. He studied maps whenever he could, searching for the location of the mysterious island. He remembered every detail of the abbé’s story: the rock formations, the hidden cave, the chest buried deep underground.",
   "At night, while the other sailors slept, Edmond whispered to himself: “Monte Cristo… the key to my destiny.”",
   "##A Test of Patience",
   "It was not easy to reach the island. Ships did not often pass there, and Edmond could not openly ask without raising suspicion. So he waited, sailing from port to port, gathering money and supplies. At last, luck came. A smuggler’s boat he had joined decided to land near Monte Cristo to hide goods. Edmond’s heart raced. The time had come.",
   "##The Island of Rocks",
   "Monte Cristo appeared on the horizon like a sharp tooth rising from the sea. Its cliffs were dark and steep, and no one lived there. To the sailors, it was a lonely, useless rock. To Edmond, it was paradise.",
   "When the others were busy unloading goods, Edmond pretended to hunt for rabbits. Carrying a pickaxe and supplies, he climbed the rocks to the secret spot described in the abbé’s papers.",
   "He searched for hours, comparing the signs: a hollow rock shaped like a cross, a small stream that ran dry in summer, a fig tree growing from stone. At last, he found the place.",
   "##The Hidden Chamber",
   "Edmond’s hands trembled as he dug. The ground was hard, but his strength was fueled by hope. Soon, his pickaxe struck something solid. A wooden chest, bound with iron.",
   "With a cry, Edmond pulled it free. He broke the lock, lifted the lid—and gasped.",
   "Inside lay mountains of gold coins, silver bars, diamonds that sparkled like stars, rubies red as fire, emeralds green as the sea. Statues carved in marble, crowns decorated with jewels, and weapons made of shining steel filled the chest.",
   "It was more than treasure. It was a kingdom in a box.",
   "##A New Man Is Born",
   "For a long time, Edmond could only stare, blinded by the brightness of his fortune. Then he knelt and whispered: “Abbé Faria, your secret lives. I am free, and I will use this gift.” At that moment, Edmond Dantès the poor sailor died, and a new man was born—the Count of Monte Cristo.",
   "With this treasure, he would build a new identity, powerful and untouchable. He would reward those who had been kind, such as his faithful friend Morrel. And he would punish those who had destroyed his life.",
   "The sea had carried him from prison to freedom. The treasure of Monte Cristo would carry him from despair to destiny."
  ],
  "summaryAr": "بعد موت فاريا يقرر إدموند الهرب: يسمع الحراس يقولون إنهم سيخيطون الجثة في كيس ويلقونها في البحر، فيضع الجثة في سريره ويدخل الكيس بنفسه. يُلقى في البحر، يقطع الكيس بقطعة حديد ويسبح طوال الليل ثم تنقذه سفينة صيد ويقول إنه بحار غرقت سفينته. يعمل مع المهربين حتى يصل إلى مونتي كريستو، يجد العلامات وصندوق الكنز، ويولد «كونت مونتي كريستو».",
  "vocab": [
   {
    "w": "inheritance",
    "m": "property or money received after someone's death"
   },
   {
    "w": "fortune",
    "m": "money, wealth, or valuable possessions"
   },
   {
    "w": "secret",
    "m": "something kept hidden from others"
   },
   {
    "w": "reveal",
    "m": "to make something known"
   },
   {
    "w": "destiny",
    "m": "what is meant to happen in the future"
   },
   {
    "w": "educate",
    "m": "to teach or train someone"
   }
  ],
  "puzzles": [
   {
    "q": "How did Edmond escape from the Château d'If?",
    "options": [
     "He hid in the sack meant for Faria's body and was thrown into the sea",
     "He dug a tunnel to the shore",
     "He bribed the guards",
     "He stole a boat"
    ],
    "correct": 0,
    "why": "النص: he slipped into the sack meant for the dead... The sack flew into the air, and Edmond plunged into the icy sea."
   },
   {
    "q": "Which signs helped him find the treasure on Monte Cristo?",
    "options": [
     "A hollow rock shaped like a cross, a stream that runs dry in summer, a fig tree growing from stone",
     "A red flag and a lighthouse",
     "A ship's anchor and a cave",
     "A river and a bridge"
    ],
    "correct": 0,
    "why": "He searched ... comparing the signs: a hollow rock shaped like a cross, a small stream that ran dry in summer, a fig tree growing from stone."
   }
  ]
 },
 {
  "id": "c7",
  "n": 7,
  "title": "Escape to Freedom",
  "titleAr": "الهروب إلى الحرية",
  "term": 2,
  "en": [
   "The sea was now his road. Edmond Dantès had left behind the terrible walls of Château d’If and stood reborn as a free man. His heart still carried scars from years of suffering, but his spirit was unbroken. Freedom tasted sweet, but he knew it was only the beginning.",
   "##A New Sailor",
   "After escaping, Edmond worked on different ships under false names. He had the strong body of a sailor and the sharp mind of a leader, so no captain refused his help. He learned quickly, stayed quiet, and never spoke of his past.",
   "In those days, he was cautious. He was not yet ready to show himself to the world as Edmond Dantès. If people knew his name, Villefort the prosecutor, Danglars the jealous clerk, and Fernand the false friend might hear of his survival. They would try again to destroy him.",
   "So Edmond waited. He used his time at sea to collect information about ports, routes, and politics. Every new detail was a tool for his future.",
   "##The Smugglers",
   "One evening, Edmond joined a group of smugglers sailing between Italy and Corsica. They carried secret goods and sold them without paying taxes. Life with them was dangerous but useful. He gained experience, courage, and, most importantly, freedom of movement.",
   "It was with these smugglers that he returned to the island of Monte Cristo. The men thought it was only a hiding place for their cargo. Edmond knew it was the key to his destiny.",
   "He pretended to be interested only in hunting on the rocky island. But when left alone, he dug deep and uncovered the treasure of the Spada family.",
   "##The Treasure Transforms Him",
   "Edmond could hardly believe his eyes when he opened the chest full of gold and jewels. The treasure was greater than his wildest dreams. Suddenly, he was no longer a poor sailor or an escaped prisoner.",
   "With such wealth, he could buy ships, houses, clothes, titles—even respect. He could create a new life, powerful and untouchable.",
   "He remembered Abbé Faria’s words: This treasure is yours. Use it wisely. Edmond swore that day to become someone new. Edmond Dantès was the name of a victim. Now, he would choose another name, one that no man could stain with lies. He whispered to himself: “I will be the Count of Monte Cristo.”",
   "##Returning to Marseille",
   "Before beginning his plans, Edmond felt the need to return to his old home in Marseille. He wanted to see with his own eyes what had happened during his years in prison. When he arrived, dressed as a simple sailor, he walked the streets of his youth. But nothing was the same. His father’s small house was closed, empty, and silent. The neighbors told him the truth: his poor father had died of hunger and sadness soon after Edmond’s arrest. Tears filled Edmond’s eyes. His heart burned with both grief and rage. They killed him as surely as if they had struck him with a knife, he thought.",
   "Then he asked about Mercédès, his beloved fiancée. The neighbors told him she had waited for a while, but believing Edmond was guilty or dead, she had married Fernand. Together, they had moved into a fine house. Fernand had become a respected man, even rich. Edmond’s hands clenched. The man who betrayed me now lives happily with the woman I loved. It was more painful than all his years in prison.",
   "##The Friend Who Remained",
   "##Loyal",
   "Not everything was lost. Edmond visited the shipping company of Morrel, the kind shipowner who had always trusted him. He learned that Morrel had fallen into debt and was close to losing his business.",
   "Edmond, still in disguise, secretly used part of his new fortune to save Morrel’s company. He wanted to reward loyalty, just as he planned to punish betrayal.",
   "This small act gave him strength.",
   "He knew now how he would live: as an invisible hand of justice.",
   "##Building His New Identity",
   "To prepare for the future, Edmond traveled widely. He visited Rome, Paris, and the great cities of the Mediterranean. With his treasure, he bought jewels, fine clothes, and even a yacht.",
   "He learned the manners of noblemen, studied languages, and moved among the wealthy without suspicion. Soon, he was no longer a poor sailor in appearance but a gentleman of mystery.",
   "In every port, he used different names. Sometimes he was a rich banker, sometimes a merchant, sometimes a sailor again. Each mask taught him something new about people—their greed, their fears, and their secrets.",
   "But in his heart, he remained the same man: Edmond Dantès, betrayed and wronged, waiting for the right time to strike.",
   "##Preparing for Justice",
   "Edmond’s mind worked like a machine. He made lists of his enemies: • Danglars, the greedy clerk who envied his success.",
   "• Fernand, the false friend who stole his fiancée.",
   "• Villefort, the corrupt prosecutor who condemned him to hide a family scandal. Each man had grown rich and powerful in the years of Edmond’s suffering. But Edmond was patient. He would not attack in anger. He would prepare carefully, so that when the moment came, each enemy would fall by his own weakness.",
   "##A Heart Full of Conflicts",
   "Still, there were moments of doubt. At night, when he was alone, Edmond remembered the words of Abbé Faria: \"Do not let hatred destroy you.\" Sometimes he wondered: \"Was he seeking justice, or revenge? Could he still live as a happy man, or was his soul forever chained to the past?\" He tried to silence these questions. He told himself he was the instrument of justice, chosen to reward the good and punish the guilty. But deep inside, Edmond felt the dangerous fire of revenge growing stronger every day.",
   "##The Mask of the Count",
   "Finally, after years of preparation, Edmond was ready. He no longer looked like a sailor, but like a nobleman of ancient blood. His clothes were rich but elegant, his manners refined, his voice calm and controlled.",
   "He had built an identity that could not be questioned. To the world, he was now The Count of Monte Cristo—a man of great wealth, mysterious origins, and powerful influence. With this mask, he could move freely in high society. He could meet his enemies face to face, and they would not recognize the poor sailor they had betrayed. The hunter was ready, and the prey did not even know danger was near."
  ],
  "summaryAr": "يعمل إدموند على سفن مختلفة بأسماء مستعارة ولا يكشف ماضيه خوفًا من فيلفورت ودانجلار وفرناند. ينضم إلى مهربين بين إيطاليا وكورسيكا، ويعود إلى جزيرة مونتي كريستو ويستخرج كنز عائلة سبادا ويقسم أن يصير «كونت مونتي كريستو». يعود إلى مرسيليا فيعلم أن أباه مات جوعًا وحزنًا، وأن مرسيدس تزوجت فرناند. ينقذ شركة موريل من الإفلاس سرًّا، ويسافر ويتعلم آداب النبلاء ويجهز خطته للعدالة.",
  "vocab": [
   {
    "w": "disguise",
    "m": "change of appearance to hide one's identity"
   },
   {
    "w": "escape",
    "m": "the act of breaking free from prison or danger"
   },
   {
    "w": "scandal",
    "m": "a disgraceful action, rumor, or event that causes public shock"
   },
   {
    "w": "freedom",
    "m": "the state of being free, not controlled by others"
   },
   {
    "w": "smugglers",
    "m": "someone who imports or exports illegally without paying duties"
   }
  ],
  "puzzles": [
   {
    "q": "What did Edmond learn when he returned to Marseille?",
    "options": [
     "His father had died of hunger and sadness, and Mercédès had married Fernand",
     "His father had moved to Paris",
     "Mercédès was waiting for him",
     "Morrel had died"
    ],
    "correct": 0,
    "why": "neighbors told him ... his poor father had died of hunger and sadness ... she had married Fernand."
   },
   {
    "q": "How did Edmond help Morrel?",
    "options": [
     "He secretly used part of his fortune to save Morrel's company",
     "He told Morrel his real name",
     "He gave him a new ship openly",
     "He did nothing"
    ],
    "correct": 0,
    "why": "Edmond, still in disguise, secretly used part of his new fortune to save Morrel's company."
   }
  ]
 },
 {
  "id": "c8",
  "n": 8,
  "title": "The Island of Monte Cristo",
  "titleAr": "جزيرة مونتي كريستو",
  "term": 2,
  "en": [
   "The name Monte Cristo was now more than a legend for Edmond Dantès. It was a symbol of destiny. The treasure of the Spada family had already lifted him from misery to power, but the island itself became his refuge, his secret base, and the birthplace of his new identity.",
   "##A Return with Purpose",
   "After saving Morrel in secret and traveling through Europe, Edmond returned to the rocky island once again.",
   "This time, he did not come as a poor smuggler or a desperate fugitive.",
   "He came as the master of untold riches, ready to transform the barren rocks into a fortress of wealth and mystery.",
   "The smugglers who once brought him here had no idea that their “hunting trip” had changed his life forever.",
   "Now, Edmond returned alone with hired sailors. He ordered them to unload supplies—chests of tools, food, and equipment. The men thought he was simply a rich adventurer who wanted a private place to rest.",
   "None guessed the truth: this was his kingdom.",
   "##The Secret Caverns",
   "Deep inside Monte Cristo lay the hidden caverns where the Spada treasure had rested for centuries. Edmond entered with torches, and the golden light danced across mountains of coins, diamonds, rubies, and pearls.",
   "No matter how many times he looked at it, Edmond could hardly believe it was real. The treasure was not just money—it was power, freedom, and the promise of revenge. He arranged everything carefully. Jewels were sorted, gold weighed, and documents organized. He prepared secret passages to move small amounts without suspicion. For the world, he would always seem rich but never reveal the full size of his fortune. Mystery was part of his weapon.",
   "##Building a Base",
   "On the island, Edmond built hidden storerooms and secret locks. He kept barrels of food, weapons, and clothing. He even created a hidden dock where a small boat could land unseen.",
   "Monte Cristo became more than a hiding place. It became his fortress, a place where he could retreat when needed. Whenever danger grew, he would always have this island as his refuge.",
   "To sailors and traders who passed by, it was just another rocky island in the Mediterranean. To Edmond, it was the foundation of his destiny.",
   "##The Transformation of Edmond",
   "Each day on Monte Cristo, Edmond felt himself changing. He was no longer the simple sailor who dreamed of marrying Mercédès. That young man had been destroyed in the dark prison of Château d’If.",
   "Here, on the island, a new man was born: mysterious, wealthy, untouchable. He chose the title Count of Monte Cristo not only to honor the island but also to hide his past. A count had power, respect, and influence. A count could move freely in Parisian society, where sailors had no place.",
   "He practiced the noble manners he had studied in Italy and France. His speech grew calm and elegant. His movements became controlled, his face unreadable. He was creating a mask that no enemy could see through.",
   "8 Memories of Pain Still, even in this paradise of gold, Edmond could not escape his memories. Sometimes he would walk along the rocky cliffs and stare at the endless sea.",
   "He remembered the nights in Château d’If, when he thought he would die forgotten. He remembered the last look of his father, the sweet smile of Mercédès, the cruel words of Villefort.",
   "The treasure gave him freedom, but not peace. Peace would only come with justice.",
   "##Experiments with Power",
   "Edmond used his wealth to gain more power. Disguised under different names, he lent money to merchants, funded ships, and made investments.",
   "He quickly learned how power worked in the modern world: money opened doors more easily than swords.",
   "In Rome, he played the role of a rich banker and was welcomed in noble houses. In Paris, he appeared as a foreign aristocrat and attracted the attention of politicians. Wherever he went, people respected him, but no one truly knew him. This game of masks delighted him. It showed him how easily society could be deceived. Those who had once destroyed his life had built their fortunes on lies. Now Edmond would use lies of his own to bring them down.",
   "One evening, as the sun set over the sea, Edmond stood on a high rock of Monte Cristo. He held a handful of golden coins and let them fall slowly into the waves. “Gold is nothing without purpose,” he whispered. “I swear to use this treasure to reward the faithful and punish the wicked. Danglars, Fernand, Villefort—you shall see justice. I am no longer Edmond Dantès. I am the Count of Monte Cristo.” The waves carried away the gold, but his words echoed in his heart. The oath gave him strength.",
   "##Preparing the Future",
   "Edmond made careful plans before leaving the island. He divided the treasure into parts and placed them in different banks across Europe. This way, no single government or thief could take everything from him.",
   "He ordered documents proving noble ancestry, created with the help of experts he paid well. Soon, no one would doubt that the Count of Monte Cristo was of ancient and respected blood.",
   "The Count of Monte Cristo was no longer an idea. He was now a living reality, prepared to enter the world stage.",
   "##Shadows of Doubt",
   "Yet, even with all his success, Edmond sometimes felt a shadow in his soul. Abbé Faria’s last words returned to him: “Be careful, Edmond. Do not let hatred eat your heart.” Was he becoming too focused on revenge? Could a man build happiness only on destruction?",
   "He tried to silence these doubts. He told himself he was not seeking personal pleasure but carrying out justice where the law had failed. Still, a part of him feared he was slowly turning into something darker.",
   "##Leaving the Island",
   "When all was ready, Edmond left Monte Cristo with a final look. The island would remain his secret, his fortress, and his name.",
   "As his yacht sailed away, the island stood behind him like a silent guardian. The next part of his journey awaited him in Paris, where his enemies had built their lives of wealth and lies.",
   "Edmond Dantès, once a prisoner without hope, now sailed as the mysterious Count of Monte Cristo. The game of revenge was about to begin.",
   "10"
  ],
  "summaryAr": "يعود إدموند إلى الجزيرة سيدًا للثروة. في الكهوف يرتب الذهب والجواهر ويبني مخازن وأقفالًا سرية وميناءً مخفيًا، فتصير الجزيرة حصنه وملجأه. يختار لقب «كونت مونتي كريستو» ويتدرب على آداب النبلاء، ويقسم أن يكافئ الأوفياء ويعاقب الأشرار. يوزع ثروته على بنوك أوروبا، ويحصل على وثائق نسب نبيل، لكن كلمات فاريا عن الكراهية تعود إليه، ثم يبحر إلى باريس.",
  "vocab": [
   {
    "w": "identity",
    "m": "who or what a person really is"
   },
   {
    "w": "justice",
    "m": "punishment for wrong actions in a fair way"
   },
   {
    "w": "wealth",
    "m": "the state of having a lot of money or valuable things"
   },
   {
    "w": "transformation",
    "m": "the change of something into something else"
   },
   {
    "w": "revenge",
    "m": "actions taken to hurt someone who caused harm"
   }
  ],
  "puzzles": [
   {
    "q": "Why did Edmond choose the title 'Count of Monte Cristo'?",
    "options": [
     "To honour the island and to hide his past",
     "Because the king gave it to him",
     "Because Morrel chose it",
     "To please Mercédès"
    ],
    "correct": 0,
    "why": "He chose the title Count of Monte Cristo not only to honor the island but also to hide his past."
   },
   {
    "q": "Why did he divide the treasure among banks across Europe?",
    "options": [
     "So that no single government or thief could take everything",
     "To hide it from Faria",
     "To pay for the ship",
     "To help Morrel"
    ],
    "correct": 0,
    "why": "He divided the treasure into parts and placed them in different banks across Europe. This way, no single government or thief could take everything."
   }
  ]
 },
 {
  "id": "c9",
  "n": 9,
  "title": "A New Identity",
  "titleAr": "هوية جديدة",
  "term": 2,
  "en": [
   "The world now knew Edmond Dantès only by a different name: the Count of Monte Cristo. The poor sailor had disappeared forever, buried in the darkness of Château d’If. In his place stood a man of elegance, mystery, and unlimited wealth.",
   "##Arrival in Paris",
   "When Edmond’s luxurious carriage rolled through the streets of Paris, people turned their heads. They whispered about the foreign nobleman who had recently arrived from the East, bringing jewels, fine horses, and strange servants.",
   "Paris was a city where appearances mattered. To survive, one needed money, connections, and an old family name. The Count had all three—at least, he made it seem so.",
   "He rented a magnificent house in the Champs-Élysées, filled it with rare paintings, rich carpets, and shining silver. His servants wore elegant uniforms. No one doubted his fortune, but few could discover its true source.",
   "This mystery only increased his fame.",
   "##Masks and Disguises",
   "Edmond understood that to win his secret battle, he needed more than wealth. He needed to play roles, to wear masks.",
   "At times, he appeared as the mysterious Count, charming and untouchable. At other times, he disguised himself as an Italian priest, Abbé Busoni, to gather information. He also used the identity of Lord Wilmore, an English nobleman known for acts of generosity. Each mask gave him access to different worlds: the aristocracy, the business community. His enemies would never suspect that the generous Englishman, and the powerful Count were the same man.",
   "##Meeting Old Names",
   "The Count soon learned what had happened to the men who betrayed him. • \u0007Danglars, once a jealous ship clerk, had become a wealthy banker. He now lived among Paris’s richest, proud of his success.",
   "• \u0007Fernand, who stole Mercédès from him, was now Count de Morcerf, a respected soldier and politician.",
   "• \u0007Villefort, the prosecutor who sent him to prison, had risen high in the legal world, with influence and honor.",
   "• \u0007Caderousse, the neighbor who remained silent during Edmond’s arrest, had fallen into misery, living as a greedy innkeeper and criminal.",
   "Each had built a new life, but Edmond saw them differently. To him, they were thieves of his youth and happiness.",
   "##First Impressions in Society",
   "The Count’s arrival in Parisian society caused a storm of curiosity. At dinner parties and salons, people spoke of his strange knowledge of the East, his endless fortune, and his mysterious character.",
   "Some feared him; others admired him. But all wanted to know him. The Count accepted invitations with polite coldness. He never revealed too much about himself, and this silence made him even more interesting.",
   "Mercédès, now Madame de Morcerf, also heard of the Count’s arrival. When she first saw him from a distance, she felt a strange pain in her heart. The man’s face seemed familiar, but twenty-four years of sorrow and change had hidden the sailor she once loved.",
   "##The Power of Wealth",
   "The Count began using his money to test the weakness of Parisian society.",
   "He lent huge sums to Danglars and watched the banker become greedy and careless. He gave rich gifts to influential families, ensuring they opened their doors to him.",
   "He also rewarded the good. He secretly helped young Maximilien Morrel, son of the man who had once been kind to him. To Maximilien, he became a silent guardian, watching from the shadows.",
   "Edmond had learned that money was not just wealth—it was a weapon sharper than any sword.",
   "##The Visit to Caderousse",
   "Before striking at his greatest enemies, the Count wanted to see what had become of Caderousse. Disguised as Abbé Busoni, he visited the man’s inn.",
   "Edmond’s heart.",
   "Caderousse lived poorly, filled with bitterness and greed. He confessed how he had witnessed Edmond’s arrest years ago and had done nothing to stop it. His words burned in The Count realized that some men destroy themselves without help. He decided Caderousse would not need punishment from him—his own choices would bring his ruin.",
   "##A Cold Heart",
   "The more Edmond played his roles, the more he felt himself changing inside. The warmhearted sailor who once dreamed of a simple life was gone. Now, every meeting, every word, and every smile was part of a plan.",
   "He had friends, but he did not love them. He had admirers, but he did not trust them. His heart was no longer free—it was a prisoner of revenge.",
   "Still, when he saw Mercédès at a social gathering, something old awoke inside him. Her eyes were softer, older, and touched with sadness. For a moment, Edmond felt the pain of his lost love. But he quickly pushed the memory aside. The Count of Monte Cristo could not afford weakness.",
   "##The Count’s Reputation",
   "Soon, the Count’s name spread through every corner of Paris. He was known for his sudden acts of generosity, like saving a poor family from debt, or paying for a young artist’s education. At the same time, he was feared for his cold intelligence and strange power.",
   "No one could resist his influence. Doors opened, secrets were revealed, and his enemies welcomed him into their homes without suspecting who he really was.",
   "##A Silent Oath",
   "Late at night, in his grand house, the Count sometimes stood before a mirror. He saw the elegant nobleman staring back at him, but deep inside he still felt the shadow of Edmond Dantès.",
   "He remembered the prison walls, his father’s lonely death, and his stolen love. These memories reminded him why he wore the mask.",
   "“I will not stop,” he whispered to himself. “Justice will be done. The guilty will fall. And I, the Count of Monte Cristo, will see it happen.”",
   "14"
  ],
  "summaryAr": "يصل الكونت إلى باريس بعربة فاخرة ويسكن بيتًا فخمًا في الشانزليزيه، ويرتدي أقنعة: الكونت، والأب بوسوني الإيطالي، واللورد ويلمور الإنجليزي. يعرف مصير أعدائه: دانجلار صار مصرفيًا غنيًا، وفرناند صار الكونت دي مورسير، وفيلفورت ارتقى في القضاء، وكاديروس سقط في الفقر والجشع. تراه مرسيدس (مدام دي مورسير) ولا تعرفه بعد أربع وعشرين سنة. يزور كاديروس متنكرًا ويقرر أن اختياراته ستدمره.",
  "vocab": [
   {
    "w": "betrayal",
    "m": "the act of being false or unfaithful to a friend or trust"
   },
   {
    "w": "loyalty",
    "m": "being faithful and supportive to someone"
   },
   {
    "w": "charming",
    "m": "extremely pleasing or delightful"
   },
   {
    "w": "bitterness",
    "m": "an unpleasant sharp taste"
   },
   {
    "w": "greed",
    "m": "a selfish and excessive desire for more of something"
   }
  ],
  "puzzles": [
   {
    "q": "Which disguises did the Count use in Paris?",
    "options": [
     "Abbé Busoni (an Italian priest) and Lord Wilmore (an English nobleman)",
     "A sailor and a banker",
     "A judge and a soldier",
     "A doctor and a teacher"
    ],
    "correct": 0,
    "why": "he disguised himself as an Italian priest, Abbé Busoni... He also used the identity of Lord Wilmore, an English nobleman."
   },
   {
    "q": "What had Fernand become?",
    "options": [
     "Count de Morcerf, a respected soldier and politician",
     "A fisherman",
     "A banker",
     "A prosecutor"
    ],
    "correct": 0,
    "why": "Fernand, who stole Mercédès from him, was now Count de Morcerf, a respected soldier and politician."
   }
  ]
 },
 {
  "id": "c10",
  "n": 10,
  "title": "Justice and Revenge",
  "titleAr": "العدالة والانتقام",
  "term": 2,
  "en": [
   "For years, Edmond Dantès had dreamed of this moment. His wealth, his masks, and his patience had brought him into the homes of those who had betrayed him.",
   "Now the time had come. The Count of Monte Cristo would begin to strike.",
   "##The First Blow: Caderousse",
   "The first test was Caderousse, the greedy neighbor who had kept silent during Edmond’s arrest. Though not the mastermind, he had chosen selfishness over justice.",
   "One stormy night, Caderousse attempted to steal a diamond from a jeweler. In the struggle, he killed a man. Later, while trying to escape, he was stabbed by an accomplice. The Count, disguised once again as Abbé Busoni, visited him as he lay dying.",
   "“Your greed destroyed you, Caderousse,”",
   "he said coldly.",
   "Caderousse whispered with his final breath, “You… you are Edmond Dantès!”",
   "Then he died.",
   "The Count left silently. \"Justice had been served.\"",
   "##Danglars the Banker",
   "Next came Danglars, the jealous ship clerk who had accused Edmond of treason. Now a rich banker, Danglars cared only for money.",
   "The Count began to attack not his body, but his fortune. Using his knowledge of finance, he tricked him into lending enormous sums of money and then manipulated the market so that Danglars lost millions.",
   "At dinner parties, the Count praised Danglars’s “wisdom,” while secretly guiding him toward ruin. Soon, the proud banker found himself drowning in debts.",
   "##Villefort the Prosecutor",
   "The cruelest betrayal had come from Villefort, the public prosecutor who had sent Edmond to prison without trial. Villefort had destroyed Edmond’s life to protect his own career.",
   "Now the Count prepared a punishment worse than death; he would destroy Villefort’s family honor.",
   "Through careful investigation, the Count uncovered Villefort’s darkest secrets. Step by step, he revealed his hidden crimes to society. Newspapers whispered about corruption and dishonor in Villefort’s family. Slowly, the prosecutor’s reputation collapsed. In his proud home, Villefort felt his life fall apart. His daughter Valentine was poisoned by his second wife. His wife was caught in lies. Villefort’s mind broke. He wandered his house like a madman, unable to face the justice he had once denied Edmond.",
   "##Fernand the Traitor",
   "The most painful revenge was reserved for Fernand, once Edmond’s best friend and later the thief of Mercédès. He had married her, taken Edmond’s happiness, and risen to power as Count de Morcerf.",
   "The Count attacked him by revealing his secret past. During the war, Fernand had betrayed his commander, Ali Pasha, and sold him to the enemy.",
   "The Count gathered witnesses, letters, and proof. At a government trial, these crimes were read aloud. Paris gasped in horror. Fernand, once a hero, was now branded a traitor. Mercédès stood pale in the courtroom. Their son Albert challenged the Count to a duel, but Mercédès went to beg for mercy.",
   "“Edmond, if you ever loved me, spare my son.”",
   "The Count spared Albert, but Fernand’s life was over. Shamed, abandoned, and dishonored, Fernand shot himself.",
   "##The Weight of Revenge",
   "Each act of justice gave Edmond a strange satisfaction. Yet with each victory, he felt a new emptiness.",
   "Sometimes at night, he asked himself; “Am I the hand of justice, or only another sinner blinded by hatred?”",
   "##A Ray of Light",
   "In the middle of this darkness, one person reminded him of goodness: Maximilien Morrel, the son of the shipowner who had once tried to save Edmond from prison. The Count watched him in secret and saw his honesty, courage, and love for Valentine, Villefort’s daughter.",
   "When Valentine was poisoned, the Count stepped in. He secretly gave her medicine that made her appear dead but kept her alive. He placed her in safety until Maximilien could be reunited with her.",
   "For the first time, Edmond used his power not for revenge but for protection.",
   "##The World Whispers",
   "Paris buzzed with rumors. Some said the Count of Monte Cristo was an angel, others said he was a devil. Wherever he appeared, people felt awe and fear. But only Edmond knew the truth: he was a man who had suffered deeply and who had chosen to punish those who had stolen his life."
  ],
  "summaryAr": "يبدأ الكونت ضرباته: كاديروس يحاول سرقة ماسة، يقتل رجلًا ثم يطعنه شريكه ويموت أمام الأب بوسوني وهو يهمس «أنت إدموند دانتيس». دانجلار يخسر ملايينه بسبب خدع الكونت المالية. فيلفورت تنكشف أسراره وتتسمم ابنته فالنتين على يد زوجة أبيها وينهار عقله. فرناند تُكشف خيانته القديمة لعلي باشا فينتحر، وترجو مرسيدس الكونت أن يعفو عن ابنها ألبير. وينقذ الكونت فالنتين لأجل ماكسيميليان موريل.",
  "vocab": [
   {
    "w": "abandoned",
    "m": "left behind, deserted"
   },
   {
    "w": "satisfaction",
    "m": "a feeling of happiness when needs or wishes are met"
   },
   {
    "w": "prosecutor",
    "m": "a lawyer who argues against someone accused of a crime"
   },
   {
    "w": "sinner",
    "m": "a person who does something wrong or against moral/religious law"
   }
  ],
  "puzzles": [
   {
    "q": "What was Fernand's secret crime?",
    "options": [
     "He had betrayed his commander, Ali Pasha, and sold him to the enemy",
     "He stole Morrel's ship",
     "He killed Caderousse",
     "He wrote to Napoleon"
    ],
    "correct": 0,
    "why": "During the war, Fernand had betrayed his commander, Ali Pasha, and sold him to the enemy."
   },
   {
    "q": "How did the Count punish Danglars in Chapter 10?",
    "options": [
     "He attacked his fortune and made him lose millions",
     "He sent him to Château d'If",
     "He exposed his family",
     "He killed him"
    ],
    "correct": 0,
    "why": "The Count began to attack not his body, but his fortune... Danglars lost millions."
   }
  ]
 },
 {
  "id": "c11",
  "n": 11,
  "title": "The Fall of the Guilty",
  "titleAr": "سقوط المذنبين",
  "term": 2,
  "en": [
   "The storm that Edmond Dantès had carefully prepared for years now swept through Paris. Each of his enemies faced the weight of their own sins.",
   "##Danglars: Prisoner of Greed",
   "Danglars, the banker who had once plotted Edmond’s destruction, had finally reached the bottom of his ruin.",
   "His greed, encouraged by the Count’s tricks, left him surrounded by debts.",
   "In despair, Danglars tried to escape the city with the little gold he still possessed. But his flight ended in Italy, where he fell into the hands of the Count’s allies.",
   "They robbed him of everything. For days he was kept prisoner, starved until his pride broke. When at last the Count himself appeared, Danglars fell to his knees.",
   "“Who are you?” he cried.",
   "“I am Edmond Dantès—the man you sent to die in prison.”",
   "Danglars wept. “Spare me, at least my life!”",
   "“I will not kill you,” Edmond replied.",
   "“Your punishment is to live, empty, dishonored, and alone.”",
   "##Villefort: Madness and Despair",
   "If Danglars was ruined by greed, Villefort was destroyed by ambition.",
   "The Count had revealed every secret of Villefort’s past. The crimes of his second wife, the poisoning in his house—all of it had become public.",
   "The once-proud prosecutor stood in court, pale and broken. The society he once ruled now spit his name in disgust.",
   "When Villefort returned home, he found his worst punishment waiting.",
   "His wife had poisoned herself and their young son. Only Valentine, whom the Count had secretly saved, remained alive.",
   "Madness overcame him. He wandered his ruined house, speaking to ghosts.",
   "His brilliant mind collapsed under the weight of guilt.",
   "##The Ghost of the Past: Mercédès",
   "Mercédès had lost her husband to shame and death. She had seen her son Albert nearly ruined, and in the mysterious Count she had finally recognized her lost fience.",
   "One evening, she visited him in secret.",
   "“Edmond,” she whispered, “have you found peace in your revenge?” The Count’s face hardened. “Peace? No. I have seen justice done.” “Justice without mercy is only another kind of cruelty,” she said. “Do not let hatred destroy what is left of your heart.”",
   "##Maximilien and Valentine: A Different Justice",
   "While his enemies fell, Edmond found hope in the young lovers Maximilien Morrel and Valentine Villefort.",
   "Maximilien, son of the man who had once tried to save Edmond, represented loyalty and honor. Valentine, innocent victim of her stepmother’s poison, represented purity. In grief, Maximilien prepared to kill himself. On the appointed day, Edmond revealed the truth: Valentine lived. He had hidden her until the danger passed. When Maximilien saw her alive, he fell to his knees, overcome with joy. For the first time, Edmond smiled—not the cold smile of revenge, but the warm smile of hope.",
   "##The Last Visit",
   "Before leaving Paris, Edmond returned one last time to Mercédès. She lived now in quiet poverty, her son Albert beside her.",
   "“I cannot give you back the years we lost,” he said softly, “but I can give you the fortune Fernand left behind.”",
   "Mercédès shook her head. “I need no fortune. I only wish you peace, Edmond.” Her forgiveness broke through the walls of anger around his heart."
  ],
  "summaryAr": "يفر دانجلار إلى إيطاليا فيقع في يد حلفاء الكونت الذين يسلبونه ويجوّعونه. عندما يظهر الكونت ويقول «أنا إدموند دانتيس» يتوسل دانجلار فيجيبه: عقابك أن تعيش فارغًا ومهانًا ووحيدًا. فيلفورت يعود إلى بيت دمرته زوجته التي سممت نفسها وابنهما الصغير، ويفقد عقله. تزور مرسيدس الكونت وتقول: «العدالة بلا رحمة قسوة من نوع آخر». ينقذ الكونت فالنتين ويكشف لماكسيميليان أنها حية، ثم يودع مرسيدس.",
  "vocab": [
   {
    "w": "plotted",
    "m": "secretly planned something, usually in detail and often for a bad or tricky purpose"
   },
   {
    "w": "destruction",
    "m": "the act of breaking or damaging something so badly that it no longer exists"
   },
   {
    "w": "debts",
    "m": "amounts of money that someone owes to another person, bank, or company"
   },
   {
    "w": "mercy",
    "m": "forgiveness shown to someone, even when you have the power to punish them"
   }
  ],
  "puzzles": [
   {
    "q": "What was Danglars' punishment, according to the Count?",
    "options": [
     "To live, empty, dishonored, and alone",
     "To die in prison",
     "To lose his name only",
     "To work for Morrel"
    ],
    "correct": 0,
    "why": "I will not kill you... Your punishment is to live, empty, dishonored, and alone."
   },
   {
    "q": "What did Mercédès say about justice without mercy?",
    "options": [
     "It is only another kind of cruelty",
     "It is the best justice",
     "It is impossible",
     "It is a duty"
    ],
    "correct": 0,
    "why": "Justice without mercy is only another kind of cruelty."
   }
  ]
 },
 {
  "id": "c12",
  "n": 12,
  "title": "A New Dawn",
  "titleAr": "فجر جديد",
  "term": 2,
  "en": [
   "The storm had passed. Paris no longer whispered about the mysterious Count of Monte Cristo. His enemies were destroyed, their power and pride reduced to dust.",
   "Yet Edmond Dantès felt no triumph in his heart.",
   "##The Empty Victory",
   "In his luxurious house, Edmond sat alone.",
   "Around him were treasures collected from across the world—gems, gold, works of art.",
   "Yet all seemed lifeless.",
   "He thought of his father, of Mercédès, of the sailor he once was. “Have I killed that man forever?” he whispered to himself.",
   "##A Farewell to Mercédès",
   "One morning, Edmond visited Mercédès one last time. She now lived quietly in a small house by the sea with her son Albert.",
   "“You still carry the man I once loved,” she said, “but he is buried beneath anger.”",
   "He bowed his head. “I have punished those who betrayed me, but I do not feel free.",
   "Instead, I feel more chained than ever.”",
   "“Then let go of hatred,” she urged. “You cannot bring back the past, but you can still choose the future.”",
   "##A Gift of Love",
   "Before leaving, Edmond gave Albert the fortune of his father, Fernand. “Use it to build a new life, a life of honor.”",
   "Albert swore to live with courage and honesty. Mercédès thanked Edmond with silent tears.",
   "##The Lovers’ Reward",
   "Edmond’s last act of kindness was for Maximilien Morrel and Valentine Villefort. He had saved them both— Valentine from poison, Maximilien from despair.",
   "He brought them to his island home, Monte Cristo itself. There, in the gardens filled with sunlight, he revealed the truth.",
   "“You were the light that saved me from darkness,” he said. “Through your love, I have learned that mercy is greater than revenge.”",
   "On the island, Edmond made his final decision. “The fortune of Monte Cristo will be yours. Gold has no meaning without love, and revenge brings no peace. Only freedom remains. Wait and hope.”",
   "##Sailing into the Unknown",
   "Edmond boarded his ship, the Yacht of Monte Cristo. With him was Haydée, the daughter of Ali Pasha, whom he had once saved from slavery. As the sails caught the wind, Edmond turned to her. “Haydée, I have nothing left but you. Will you walk with me into this new life?”",
   "She answered with quiet certainty, “Forever.”",
   "Together they sailed away, leaving behind the prisons of the past, the ruins of Paris, and the ashes of revenge.",
   "The sun rose on the horizon, bright and full of promise. For the first time in decades, Edmond Dantès felt truly free.",
   "22"
  ],
  "summaryAr": "بعد سقوط أعدائه لا يشعر إدموند بالانتصار بل بالفراغ. يزور مرسيدس للمرة الأخيرة وتطلب منه ترك الكراهية، ويعطي ألبير ثروة أبيه فرناند ليبني حياة شريفة. يجمع ماكسيميليان وفالنتين في جزيرة مونتي كريستو ويقول: «الرحمة أعظم من الانتقام»، ويهبهما ثروة الجزيرة ويختم بـ «انتظر وتفاءل». يبحر مع هايديه ابنة علي باشا، ويشعر لأول مرة منذ عقود بأنه حر.",
  "vocab": [
   {
    "w": "triumph",
    "m": "a great victory or achievement"
   },
   {
    "w": "forgiveness",
    "m": "excusing someone for their mistakes or wrongs"
   },
   {
    "w": "peace",
    "m": "freedom from anger, war, or trouble"
   },
   {
    "w": "wisdom",
    "m": "the quality of good judgment based on knowledge and experience"
   },
   {
    "w": "hope",
    "m": "a belief in a better future"
   }
  ],
  "puzzles": [
   {
    "q": "Who sails away with Edmond at the end of the story?",
    "options": [
     "Haydée, the daughter of Ali Pasha",
     "Mercédès",
     "Valentine",
     "Albert"
    ],
    "correct": 0,
    "why": "With him was Haydée, the daughter of Ali Pasha, whom he had once saved from slavery."
   },
   {
    "q": "What did Edmond say mercy is, compared to revenge?",
    "options": [
     "Mercy is greater than revenge",
     "Revenge is greater than mercy",
     "They are equal",
     "Mercy is weakness"
    ],
    "correct": 0,
    "why": "I have learned that mercy is greater than revenge."
   }
  ]
 }
];


export interface MCBookPlace { id: string; name: string; nameEn: string; chapters: string[]; desc: string; x: number; y: number }
// Positions are schematic (a story map), not real geography.
export const MC_BOOK_PLACES: MCBookPlace[] = [
  { id: "marseille", name: "مرسيليا", nameEn: "Marseille", chapters: ["c1", "c2", "c3", "c7"], x: 24, y: 58, desc: "ميناء عودة السفينة «فرعون»: فيها الترقية، والمؤامرة، والقبض على إدموند يوم الخطوبة، وإليها عاد بعد الهروب ليعرف مصير أبيه ومرسيدس." },
  { id: "elba", name: "جزيرة إلبا", nameEn: "The island of Elba", chapters: ["c2"], x: 46, y: 36, desc: "من هناك أخذ إدموند الخطاب من قبطان سفينته المحتضر ووعده أن يسلمه في باريس دون أن يقرأه." },
  { id: "if", name: "قلعة إف", nameEn: "Château d’If", chapters: ["c2", "c3", "c4", "c5", "c6"], x: 38, y: 78, desc: "قلعة سجن على جزيرة صخرية وسط البحر: فيها زنزانة إدموند، ولقاؤه مع الأب فاريا، ومنها هرب في كيس الدفن." },
  { id: "monte", name: "جزيرة مونتي كريستو", nameEn: "The island of Monte Cristo", chapters: ["c4", "c6", "c7", "c8", "c12"], x: 66, y: 62, desc: "جزيرة صخرية مهجورة فيها كنز عائلة سبادا؛ صارت حصن إدموند السري وسبب لقبه «كونت مونتي كريستو»، وإليها أحضر ماكسيميليان وفالنتين في النهاية." },
  { id: "paris", name: "باريس", nameEn: "Paris", chapters: ["c9", "c10", "c11", "c12"], x: 22, y: 20, desc: "مدينة المظاهر والمال: سكن الكونت في الشانزليزيه، وفيها سقط أعداؤه واحدًا بعد الآخر." },
  { id: "italy", name: "إيطاليا", nameEn: "Italy", chapters: ["c7", "c11"], x: 62, y: 26, desc: "بين إيطاليا وكورسيكا عمل إدموند مع المهربين، وإلى إيطاليا هرب دانجلار فوقع في يد حلفاء الكونت." },
];

export interface MCBookChar { name: string; nameEn: string; side: "hero" | "friend" | "enemy"; role: string; chapters: string[] }
// Roles follow the book's own "Main Characters" list and chapter text.
export const MC_BOOK_CHARS: MCBookChar[] = [
  { name: "إدموند دانتيس / كونت مونتي كريستو", nameEn: "Edmond Dantès / The Count of Monte Cristo", side: "hero", role: "بحّار شاب خانه أصدقاؤه وسُجن ظلمًا، ثم صار كونتًا قويًا يسعى للعدالة والانتقام.", chapters: ["c1", "c6", "c12"] },
  { name: "مرسيدس", nameEn: "Mercédès", side: "friend", role: "حب إدموند الحقيقي؛ تتزوج فرناند بعد سجنه، وتطلب منه في النهاية أن يترك الكراهية.", chapters: ["c1", "c9", "c11"] },
  { name: "فرناند موندييغو", nameEn: "Fernand Mondego", side: "enemy", role: "غريمه الذي يخونه ويتزوج مرسيدس؛ يصير ثريًا (الكونت دي مورسير) لكن بلا شرف.", chapters: ["c1", "c9", "c10"] },
  { name: "دانجلار", nameEn: "Danglars", side: "enemy", role: "أمين مشتريات السفينة الجشع الذي يتآمر ضد إدموند؛ يصير مصرفيًا ثم يخسر ثروته.", chapters: ["c1", "c10", "c11"] },
  { name: "فيلفورت", nameEn: "Villefort", side: "enemy", role: "المدعي العام الطموح الذي يرسل إدموند إلى السجن ليحمي مستقبله.", chapters: ["c2", "c3", "c10", "c11"] },
  { name: "كاديروس", nameEn: "Caderousse", side: "enemy", role: "جار وصديق زائف، مذنب بالجبن والخيانة (يسكت أثناء القبض عليه).", chapters: ["c9", "c10"] },
  { name: "الأب فاريا", nameEn: "Abbé Faria", side: "friend", role: "سجين عجوز عالم يعلّم إدموند ويخبره بسر كنز عائلة سبادا ويصير له أبًا.", chapters: ["c4", "c5", "c6"] },
  { name: "السيد موريل", nameEn: "Monsieur Morrel", side: "friend", role: "صاحب السفينة، وعد إدموند بأن يصبح قبطانًا، ويحاول مساعدته؛ ينقذه إدموند لاحقًا من الإفلاس.", chapters: ["c1", "c3", "c7"] },
  { name: "ماكسيميليان موريل", nameEn: "Maximilien Morrel", side: "friend", role: "ابن صاحب العمل القديم الوفي، يمثل الأمل والشرف.", chapters: ["c9", "c10", "c11", "c12"] },
  { name: "فالنتين فيلفورت", nameEn: "Valentine Villefort", side: "friend", role: "ابنة فيلفورت البريئة، ضحية مؤامرات السم، وحب ماكسيميليان.", chapters: ["c10", "c11", "c12"] },
  { name: "هايديه", nameEn: "Haydée", side: "friend", role: "ابنة علي باشا التي أنقذها إدموند، وترافقه في النهاية.", chapters: ["c12"] },
];
