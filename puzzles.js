// puzzles.js — All lateral thinking puzzles, organized by ID.
// Each puzzle has a scenario (the setup), a solution (revealed at end),
// and hints the player can unlock.

const PUZZLES = [
  {
    id: 0,
    scenarioEn: "A man walks into a bar and asks the bartender for a glass of water. The bartender points a gun at him. The man says \"thank you\" and walks out.",
    scenarioEs: "Un hombre entra a un bar y le pide al cantinero un vaso de agua. El cantinero le apunta con una pistola. El hombre dice \"gracias\" y se va.",
    scenarioFr: "Un homme entre dans un bar et demande un verre d'eau au barman. Le barman le vise avec un pistolet. L'homme dit \"merci\" et sort.",
    scenarioDe: "Ein Mann betritt eine Bar und bittet den Barkeeper um ein Glas Wasser. Der Barkeeper zielt mit einer Waffe auf ihn. Der Mann sagt \"danke\" und geht.",
    scenarioJa: "男がバーに入り、バーテンダーに水を頼む。バーテンダーは銃を彼に向ける。男は「ありがとう」と言って出ていく。",
    scenarioZh: "一个男人走进酒吧，向酒保要一杯水。酒保用枪指着他。男人说了声"谢谢"就走了出去。",
    scenarioAr: "يدخل رجل إلى حانة ويطلب من النادل كوبًا من الماء. يوجه النادل مسدسًا نحوه. يقول الرجل \"شكرًا\" ويخرج.",
    solutionEn: "The man had hiccups. The bartender scared them away by pointing a gun — the shock cured the hiccups. The man thanked him because it worked.",
    solutionEs: "El hombre tenía hipo. El cantinero lo asustó apuntándole con una pistola — el susto le quitó el hipo. El hombre le agradeció porque funcionó.",
    solutionFr: "L'homme avait le hoquet. Le barman lui a fait peur en pointant un pistolet — le choc a fait passer le hoquet. L'homme l'a remercié parce que ça a marché.",
    solutionDe: "Der Mann hatte Schluckauf. Der Barkeeper erschreckte ihn mit der Waffe — der Schrecken vertrieb den Schluckauf. Der Mann bedankte sich, weil es half.",
    solutionJa: "その男はしゃっくりが出ていた。バーテンダーが銃を向けて驚かせた — その衝撃でしゃっくりが止まった。男は効いたので感謝した。",
    solutionZh: "那个人在打嗝。酒保用枪吓唬他——惊吓治好了他的打嗝。他感谢酒保因为奏效了。",
    solutionAr: "كان الرجل يعاني من الحازوقة. أخافه النادل بالمسدس — فزع الحازوقة. شكره الرجل لأنها نجحت.",
    hintsEn: [
      "Think about a common medical condition.",
      "The gunshot isn't fired — just the threat.",
      "The man's problem was cured by surprise."
    ],
    hintsEs: [
      "Piensa en una condición médica común.",
      "No se dispara el arma — solo la amenaza.",
      "El problema del hombre se curó con la sorpresa."
    ],
    hintsFr: [
      "Pensez à une condition médicale courante.",
      "Le coup n'est pas tiré — juste la menace.",
      "Le problème de l'homme a été guéri par la surprise."
    ],
    hintsDe: [
      "Denk an eine häufige medizinische Beschwerde.",
      "Der Schuss wird nicht abgefeuert — nur die Drohung.",
      "Das Problem des Mannes wurde durch Überraschung geheilt."
    ],
    hintsJa: [
      "よくある医学的症状を考えてみてください。",
      "銃は撃たれていません — 脅かしただけです。",
      "その男の問題は驚きによって治りました。"
    ],
    hintsZh: [
      "想想一种常见的医学症状。",
      "枪并没有开火——只是威胁。",
      "那人的问题被惊吓治好了。"
    ],
    hintsAr: [
      "فكر في حالة طبية شائعة.",
      "لم يتم إطلاق النار — فقط التهديد.",
      "تم علاج مشكلة الرجل بالمفاجأة."
    ]
  },
  {
    id: 1,
    scenarioEn: "A woman has two coins that add up to 30 cents. One of them is not a nickel. How is this possible?",
    scenarioEs: "Una mujer tiene dos monedas que suman 30 centavos. Una de ellas no es de 5 centavos. ¿Cómo es posible?",
    scenarioFr: "Une femme a deux pièces qui font 30 centimes. L'une d'elles n'est pas une pièce de 5 centimes. Comment est-ce possible?",
    scenarioDe: "Eine Frau hat zwei Münzen, die zusammen 30 Cent ergeben. Eine davon ist kein 5-Cent-Stück. Wie ist das möglich?",
    scenarioJa: "女性が2枚の硬貨を持っていて、合計30セントです。そのうちの1枚は5セント硬貨ではありません。どうしてでしょうか？",
    scenarioZh: "一个女人有两枚硬币，加起来30分钱。其中一枚不是五分钱。这怎么可能？",
    scenarioAr: "امرأة لديها عملتان مجموعهما 30 سنتًا. إحداهما ليست عملة نيكل. كيف يكون هذا ممكنًا؟",
    solutionEn: "One coin is a quarter (25¢) and the other is a nickel (5¢). The quarter is not a nickel. The nickel IS a nickel — the statement only says ONE of them is not a nickel.",
    solutionEs: "Una moneda es de 25 centavos y la otra de 5 centavos. La de 25 no es de 5. La de 5 SÍ es de 5 — la afirmación solo dice que UNA de ellas no es de 5.",
    solutionFr: "Une pièce est de 25 centimes et l'autre de 5 centimes. La pièce de 25 n'est pas une pièce de 5. La pièce de 5 EST une pièce de 5 — l'affirmation dit seulement que L'UNE d'elles n'est pas une pièce de 5.",
    solutionDe: "Eine Münze ist ein Quarter (25¢) und die andere ein Nickel (5¢). Der Quarter ist kein Nickel. Der Nickel IST ein Nickel — die Aussage sagt nur, dass EINE davon kein Nickel ist.",
    solutionJa: "1枚はクォーター（25セント）で、もう1枚はニッケル（5セント）です。クォーターはニッケルではありません。ニッケルはニッケルです — 「そのうちの1枚は5セント硬貨ではありません」というのは、その通りです。",
    solutionZh: "一枚是25分硬币，另一枚是5分硬币。25分硬币不是五分钱。5分硬币就是五分钱——那句话只说其中一枚不是五分钱。",
    solutionAr: "إحدى العملات 25 سنتًا والأخرى 5 سنتات. عملة الـ25 ليست نيكل. عملة الـ5 هي نيكل — العبارة تقول فقط أن إحداهما ليست نيكل.",
    hintsEn: [
      "Read the wording very carefully.",
      "One coin is not a nickel. The other coin might be.",
      "Think about US coin denominations."
    ],
    hintsEs: [
      "Lee la redacción con mucho cuidado.",
      "Una moneda no es de 5. La otra podría serlo.",
      "Piensa en las denominaciones de monedas estadounidenses."
    ],
    hintsFr: [
      "Lisez l'énoncé très attentivement.",
      "Une pièce n'est pas de 5 centimes. L'autre pourrait l'être.",
      "Pensez aux pièces de monnaie américaines."
    ],
    hintsDe: [
      "Lies die Formulierung sehr genau.",
      "Eine Münze ist kein Nickel. Die andere könnte einer sein.",
      "Denk an US-Münzwerte."
    ],
    hintsJa: [
      "表現を非常に注意深く読んでください。",
      "1枚はニッケルではありません。もう1枚はニッケルかもしれません。",
      "アメリカの硬貨の種類を考えてみてください。"
    ],
    hintsZh: [
      "非常仔细地阅读措辞。",
      "其中一枚不是五分钱。另一枚可能是。",
      "想想美国的硬币面额。"
    ],
    hintsAr: [
      "اقرأ الصياغة بعناية فائقة.",
      "إحدى العملات ليست نيكل. الأخرى قد تكون.",
      "فكر في فئات العملات الأمريكية."
    ]
  },
  {
    id: 2,
    scenarioEn: "A detective walks into a crime scene. In the room is a chair, a table, a puddle of water, and a broken piece of glass. On the floor lies a dead man. How did he die?",
    scenarioEs: "Un detective entra a una escena del crimen. En la habitación hay una silla, una mesa, un charco de agua y un trozo de vidrio roto. En el piso yace un hombre muerto. ¿Cómo murió?",
    scenarioFr: "Un détective entre sur une scène de crime. Dans la pièce il y a une chaise, une table, une flaque d'eau et un morceau de verre brisé. Au sol gît un homme mort. Comment est-il mort?",
    scenarioDe: "Ein Detektiv betritt einen Tatort. Im Raum stehen ein Stuhl, ein Tisch, eine Wasserpfütze und ein zerbrochenes Glasstück. Auf dem Boden liegt ein toter Mann. Wie starb er?",
    scenarioJa: "探偵が事件現場に入る。部屋には椅子、テーブル、水たまり、割れたガラス片がある。床には男性の死体が横たわっている。彼はどうやって死んだのか？",
    scenarioZh: "一名侦探走进犯罪现场。房间里有一把椅子、一张桌子、一滩水和一块碎玻璃。地板上躺着一个死人。他是怎么死的？",
    scenarioAr: "يدخل محقق إلى مسرح جريمة. في الغرفة كرسي وطاولة وبركة ماء وقطعة زجاج مكسور. على الأرض يرقد رجل ميت. كيف مات؟",
    solutionEn: "It was a fish tank. The goldfish knocked over the glass bowl, which broke. The man died from the shock of his beloved fish dying — or more literally, he was a fish and died from lack of water. (The classic puzzle: the dead man was a goldfish.)",
    solutionEs: "Era una pecera. El pez dorado volteó el tazón de vidrio, que se rompió. El hombre murió del shock de que su amado pez muriera — o más literalmente, era un pez y murió por falta de agua.",
    solutionFr: "C'était un aquarium. Le poisson rouge a renversé le bol en verre, qui s'est brisé. L'homme est mort du choc de voir son poisson bien-aimé mourir — ou plus littéralement, c'était un poisson et il est mort par manque d'eau.",
    solutionDe: "Es war ein Aquarium. Der Goldfisch stieß die Glasschale um, die zerbrach. Der Mann starb vor Schock über den Tod seines geliebten Fisches — oder wörtlicher: Er war ein Fisch und starb an Wassermangel.",
    solutionJa: "それは金魚鉢でした。金魚がガラスの鉢を倒して割ってしまった。男は最愛の魚が死んだショックで死んだ — もっと文字通りには、彼自身が魚で、水がなくなって死んだのです。",
    solutionZh: "那是一个鱼缸。金鱼撞倒了玻璃碗，碗碎了。男人因为心爱的鱼死了而震惊致死——或者更直接地说，他是一条鱼，因缺水而死。",
    solutionAr: "كان حوض سمك. قلب السمك الذهبي الوعاء الزجاجي فانكسر. مات الرجل من صدمة موت سمكته الحبيبة — أو بشكل أكثر حرفية، كان هو سمكة ومات بسبب نقص الماء.",
    hintsEn: [
      "The 'man' might not be human.",
      "What needs water to live?",
      "The broken glass was originally full of water."
    ],
    hintsEs: [
      "El 'hombre' podría no ser humano.",
      "¿Qué necesita agua para vivir?",
      "El vidrio roto estaba originalmente lleno de agua."
    ],
    hintsFr: [
      "L'« homme » pourrait ne pas être humain.",
      "Qu'a besoin d'eau pour vivre?",
      "Le verre brisé était à l'origine rempli d'eau."
    ],
    hintsDe: [
      "Der 'Mann' könnte kein Mensch sein.",
      "Was braucht Wasser zum Leben?",
      "Das zerbrochene Glas war ursprünglich mit Wasser gefüllt."
    ],
    hintsJa: [
      "「男」は人間ではないかもしれません。",
      "生きるのに水が必要なものは？",
      "割れたガラスは元々水で満たされていました。"
    ],
    hintsZh: [
      "那个'男人'可能不是人类。",
      "什么东西需要水才能生存？",
      "碎玻璃原本装满了水。"
    ],
    hintsAr: [
      "قد لا يكون 'الرجل' بشريًا.",
      "ما الذي يحتاج الماء للعيش؟",
      "كان الزجاج المكسور مليئًا بالماء في الأصل."
    ]
  },
  {
    id: 3,
    scenarioEn: "A man is found dead in his study on a Sunday morning. His head is resting on the desk, there's a puddle of water on the floor, and a brick is nearby. How did he die?",
    scenarioEs: "Un hombre es encontrado muerto en su estudio un domingo por la mañana. Su cabeza descansa sobre el escritorio, hay un charco de agua en el piso y un ladrillo cerca. ¿Cómo murió?",
    scenarioFr: "Un homme est retrouvé mort dans son bureau un dimanche matin. Sa tête repose sur le bureau, il y a une flaque d'eau sur le sol et une brique à proximité. Comment est-il mort?",
    scenarioDe: "Ein Mann wird am Sonntagmorgen tot in seinem Arbeitszimmer aufgefunden. Sein Kopf ruht auf dem Schreibtisch, auf dem Boden ist eine Wasserpfütze und ein Ziegelstein liegt in der Nähe. Wie starb er?",
    scenarioJa: "日曜日の朝、男が書斎で死体で発見された。頭は机の上にあり、床には水たまりと近くにレンガがある。彼はどうやって死んだのか？",
    scenarioZh: "周日上午，一名男子被发现死在书房。他的头靠在桌子上，地板上有滩水，旁边有块砖头。他是怎么死的？",
    scenarioAr: "يُعثر على رجل ميتًا في مكتبه صباح يوم الأحد. رأسه مستند على المكتب، هناك بركة ماء على الأرض وطوبة قريبة. كيف مات؟",
    solutionEn: "It was an icicle that melted. The man was killed by an icicle that was used as a weapon. It melted into the puddle of water, leaving only the brick that was used to weigh it down or break a window. (Alternatively: he was a snowman, and the 'brick' was coal.)",
    solutionEs: "Era un carámbano que se derritió. El hombre fue asesinado con un carámbano usado como arma. Se derritió en el charco de agua, dejando solo el ladrillo.",
    solutionFr: "C'était un glaçon qui a fondu. L'homme a été tué par un glaçon utilisé comme arme. Il a fondu en une flaque d'eau, ne laissant que la brique.",
    solutionDe: "Es war ein Eiszapfen, der schmolz. Der Mann wurde mit einem Eiszapfen als Waffe getötet. Er schmolz zu einer Wasserpfütze und hinterließ nur den Ziegelstein.",
    solutionJa: "つららが溶けたのです。男は凶器として使われたつららで殺された。それは水たまりに溶け、レンガだけを残した。",
    solutionZh: "那是一根冰柱，后来融化了。男子是被用作凶器的冰柱杀死的。冰柱化成了那滩水，只留下了砖块。",
    solutionAr: "كانت ندفة ثلجية ذابت. قُتل الرجل بواسطة ندفة ثلجية استُخدمت كسلاح. ذابت في بركة الماء، تاركة فقط الطوبة.",
    hintsEn: [
      "The murder weapon disappeared.",
      "What could start as a solid weapon and leave only water?",
      "Temperature is key here."
    ],
    hintsEs: [
      "El arma homicida desapareció.",
      "¿Qué podría empezar como arma sólida y dejar solo agua?",
      "La temperatura es clave aquí."
    ],
    hintsFr: [
      "L'arme du crime a disparu.",
      "Qu'est-ce qui pourrait être une arme solide et ne laisser que de l'eau?",
      "La température est la clé."
    ],
    hintsDe: [
      "Die Mordwaffe verschwand.",
      "Was könnte als feste Waffe beginnen und nur Wasser hinterlassen?",
      "Die Temperatur ist der Schlüssel."
    ],
    hintsJa: [
      "凶器は消えました。",
      "固体の武器として始まり、水だけを残すものは？",
      "温度が鍵です。"
    ],
    hintsZh: [
      "凶器消失了。",
      "什么东西作为固体武器，最后只留下水？",
      "温度是关键。"
    ],
    hintsAr: [
      "اختفت أداة القتل.",
      "ما الذي يمكن أن يبدأ كسلاح صلب ولا يترك إلا ماء؟",
      "درجة الحرارة هي المفتاح هنا."
    ]
  },
  {
    id: 4,
    scenarioEn: "A woman pushes her car to a hotel and tells the owner she's bankrupt. Why?",
    scenarioEs: "Una mujer empuja su coche hasta un hotel y le dice al dueño que está arruinada. ¿Por qué?",
    scenarioFr: "Une femme pousse sa voiture jusqu'à un hôtel et dit au propriétaire qu'elle est ruinée. Pourquoi?",
    scenarioDe: "Eine Frau schiebt ihr Auto zu einem Hotel und sagt dem Besitzer, sie sei bankrott. Warum?",
    scenarioJa: "女性が車をホテルまで押していき、オーナーに破産したと言う。なぜ？",
    scenarioZh: "一个女人把她的车推到一家旅馆，告诉老板她破产了。为什么？",
    scenarioAr: "امرأة تدفع سيارتها إلى فندق وتخبر المالك أنها مفلسة. لماذا؟",
    solutionEn: "She's playing Monopoly. She landed on a hotel property and went bankrupt, so she pushed her 'car' (the game piece) to the hotel space.",
    solutionEs: "Está jugando Monopoly. Cayó en una propiedad con hotel y se arruinó, así que empujó su 'coche' (la ficha del juego) al espacio del hotel.",
    solutionFr: "Elle joue au Monopoly. Elle est tombée sur une propriété avec un hôtel et a fait faillite, alors elle a poussé sa 'voiture' (le pion) jusqu'à la case de l'hôtel.",
    solutionDe: "Sie spielt Monopoly. Sie landete auf einem Hotelgrundstück und war pleite, also schob sie ihr 'Auto' (die Spielfigur) zum Hotel-Feld.",
    solutionJa: "彼女はモノポリーをしている。ホテル物件に止まって破産したので、自分の「車」（ゲームのコマ）をホテルのマスまで押したのです。",
    solutionZh: "她在玩大富翁。她停在了有旅馆的地产上，破产了，所以她把她的"车"（游戏棋子）推到了旅馆格子上。",
    solutionAr: "إنها تلعب مونوبولي. وصلت إلى عقار بفندق وأفلست، لذا دفعت 'سيارتها' (قطعة اللعب) إلى مربع الفندق.",
    hintsEn: [
      "The 'hotel' and 'car' might not be real.",
      "Think about board games.",
      "The woman isn't really pushing a real car."
    ],
    hintsEs: [
      "El 'hotel' y el 'coche' podrían no ser reales.",
      "Piensa en juegos de mesa.",
      "La mujer no está empujando un coche real."
    ],
    hintsFr: [
      "L'« hôtel » et la « voiture » pourraient ne pas être réels.",
      "Pensez aux jeux de société.",
      "La femme ne pousse pas une vraie voiture."
    ],
    hintsDe: [
      "Das 'Hotel' und das 'Auto' könnten nicht echt sein.",
      "Denk an Brettspiele.",
      "Die Frau schiebt kein echtes Auto."
    ],
    hintsJa: [
      "「ホテル」と「車」は実際のものではないかもしれません。",
      "ボードゲームを考えてみてください。",
      "その女性は実際の車を押しているわけではありません。"
    ],
    hintsZh: [
      "这家'旅馆'和'车'可能不是真的。",
      "想想棋盘游戏。",
      "这个女人推的不是真车。"
    ],
    hintsAr: [
      "قد لا يكون 'الفندق' و'السيارة' حقيقيين.",
      "فكر في ألعاب اللوحة.",
      "المرأة لا تدفع سيارة حقيقية."
    ]
  },
  {
    id: 5,
    scenarioEn: "A man lives on the 10th floor of a building. Every day he takes the elevator to the ground floor to go to work. When he returns in the evening, he takes the elevator to the 7th floor and walks up the remaining 3 flights of stairs. Why?",
    scenarioEs: "Un hombre vive en el piso 10 de un edificio. Cada día toma el ascensor a la planta baja para ir al trabajo. Al regresar por la noche, toma el ascensor al piso 7 y sube caminando los 3 pisos restantes. ¿Por qué?",
    scenarioFr: "Un homme habite au 10e étage d'un immeuble. Chaque jour il prend l'ascenseur jusqu'au rez-de-chaussée pour aller au travail. Quand il rentre le soir, il prend l'ascenseur jusqu'au 7e étage et monte les 3 derniers étages à pied. Pourquoi?",
    scenarioDe: "Ein Mann wohnt im 10. Stock. Jeden Tag fährt er mit dem Aufzug ins Erdgeschoss zur Arbeit. Wenn er abends zurückkommt, fährt er mit dem Aufzug in den 7. Stock und geht die restlichen 3 Stockwerke zu Fuß. Warum?",
    scenarioJa: "男は10階建てのビルの10階に住んでいる。毎日エレベーターで1階まで降りて仕事に行く。夕方帰ってくるときは、エレベーターで7階まで上がり、残りの3階は階段で歩く。なぜ？",
    scenarioZh: "一个男人住在一栋楼的10楼。每天他乘电梯到一楼去上班。晚上回来时，他乘电梯到7楼，然后走楼梯上剩下的3层。为什么？",
    scenarioAr: "رجل يعيش في الطابق العاشر من مبنى. كل يوم يأخذ المصعد إلى الطابق الأرضي للذهاب إلى العمل. عندما يعود في المساء، يأخذ المصعد إلى الطابق السابع ويصعد الدرج الثلاثة طوابق المتبقية. لماذا؟",
    solutionEn: "He is short and can only reach the button for the 7th floor. He can reach the ground floor button because it's at the bottom. He can reach high enough to press 7 but not 10. (He uses his umbrella or keys to press the ground floor button in the morning.)",
    solutionEs: "Es bajo y solo alcanza el botón del piso 7. Alcanza el botón de la planta baja porque está abajo. Alcanza a presionar el 7 pero no el 10.",
    solutionFr: "Il est petit et ne peut atteindre que le bouton du 7e étage. Il peut atteindre le bouton du rez-de-chaussée car il est en bas. Il peut presser le 7 mais pas le 10.",
    solutionDe: "Er ist klein und erreicht nur den Knopf für den 7. Stock. Den Erdgeschoss-Knopf erreicht er, weil er unten ist. Er drückt die 7, aber nicht die 10.",
    solutionJa: "彼は背が低く、7階のボタンにしか手が届かない。1階のボタンは下の方にあるので届く。7は押せても10は押せない。",
    solutionZh: "他很矮，只能够到7楼的按钮。他能按到一楼按钮因为它位置低。他能够到7楼按钮但够不到10楼。",
    solutionAr: "إنه قصير ولا يصل إلا إلى زر الطابق السابع. يمكنه الوصول إلى زر الطابق الأرضي لأنه في الأسفل. يستطيع الضغط على 7 لكن ليس 10.",
    hintsEn: [
      "The man is not disabled or injured.",
      "Think about physical reach.",
      "Why would the 7th floor button be reachable but not the 10th?"
    ],
    hintsEs: [
      "El hombre no está discapacitado ni herido.",
      "Piensa en el alcance físico.",
      "¿Por qué el botón del piso 7 sería alcanzable pero no el del 10?"
    ],
    hintsFr: [
      "L'homme n'est ni handicapé ni blessé.",
      "Pensez à la portée physique.",
      "Pourquoi le bouton du 7e serait-il accessible mais pas celui du 10e?"
    ],
    hintsDe: [
      "Der Mann ist weder behindert noch verletzt.",
      "Denk an die physische Reichweite.",
      "Warum wäre der 7. Stock-Knopf erreichbar, aber nicht der 10.?"
    ],
    hintsJa: [
      "その男は障害があるわけでも怪我をしているわけでもありません。",
      "物理的な届く範囲を考えてみてください。",
      "なぜ7階のボタンは届いて10階のボタンは届かないのでしょうか？"
    ],
    hintsZh: [
      "这个男人没有残疾或受伤。",
      "想想身体能够到的范围。",
      "为什么7楼按钮能够到而10楼够不到？"
    ],
    hintsAr: [
      "الرجل ليس معاقًا ولا مصابًا.",
      "فكر في المدى الجسدي.",
      "لماذا يمكن الوصول إلى زر الطابق السابع وليس العاشر؟"
    ]
  },
  {
    id: 6,
    scenarioEn: "A man is lying dead in a field with a pack on his back. How did he die?",
    scenarioEs: "Un hombre yace muerto en un campo con una mochila en la espalda. ¿Cómo murió?",
    scenarioFr: "Un homme gît mort dans un champ avec un sac sur le dos. Comment est-il mort?",
    scenarioDe: "Ein Mann liegt tot auf einem Feld mit einem Rucksack auf dem Rücken. Wie starb er?",
    scenarioJa: "男が野原にリュックを背負ったまま死んでいる。彼はどうやって死んだのか？",
    scenarioZh: "一个男人背着背包死在一片田野里。他是怎么死的？",
    scenarioAr: "رجل ميت في حقل وعلى ظهره حقيبة. كيف مات؟",
    solutionEn: "His parachute failed to open. The 'pack on his back' was a parachute. He fell from a plane.",
    solutionEs: "Su paracaídas no se abrió. La 'mochila' era un paracaídas. Cayó de un avión.",
    solutionFr: "Son parachute ne s'est pas ouvert. Le 'sac sur son dos' était un parachute. Il est tombé d'un avion.",
    solutionDe: "Sein Fallschirm öffnete sich nicht. Der 'Rucksack' war ein Fallschirm. Er fiel aus einem Flugzeug.",
    solutionJa: "パラシュートが開かなかった。背中の「リュック」はパラシュートだった。彼は飛行機から落ちた。",
    solutionZh: "他的降落伞没打开。他背上的"背包"就是降落伞。他从飞机上掉了下来。",
    solutionAr: "لم تفتح مظلته. 'الحقيبة' على ظهره كانت مظلة. سقط من طائرة.",
    hintsEn: [
      "The 'pack' isn't a backpack.",
      "What kind of pack would someone wear jumping from a plane?",
      "The field is large and open for a reason."
    ],
    hintsEs: [
      "La 'mochila' no es una mochila.",
      "¿Qué tipo de mochila usaría alguien al saltar de un avión?",
      "El campo es grande y abierto por una razón."
    ],
    hintsFr: [
      "Le 'sac' n'est pas un sac à dos.",
      "Quel genre de sac quelqu'un porterait-il en sautant d'un avion?",
      "Le champ est grand et ouvert pour une raison."
    ],
    hintsDe: [
      "Der 'Rucksack' ist kein Rucksack.",
      "Was für einen Pack trägt jemand, der aus einem Flugzeug springt?",
      "Das Feld ist aus gutem Grund groß und offen."
    ],
    hintsJa: [
      "「リュック」はリュックサックではありません。",
      "飛行機から飛び降りるときに背負うものは？",
      "野原が広く開けているのには理由があります。"
    ],
    hintsZh: [
      "这个'包'不是背包。",
      "从飞机上跳下来的人会背什么样的包？",
      "田野又大又开阔是有原因的。"
    ],
    hintsAr: [
      "'الحقيبة' ليست حقيبة ظهر.",
      "أي نوع من الحقائب يرتديها شخص يقفز من طائرة؟",
      "الحقل كبير ومفتوح لسبب."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PUZZLES;
}
