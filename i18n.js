// i18n.js — Internationalization module with RTL support
// Languages: en (default), es, fr, de, ja, zh, ar

const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    name: 'English',
    gameTitle: 'Lateral Think',
    tagline: 'Unravel strange scenarios — one yes/no question at a time.',
    puzzle: 'Puzzle',
    of: 'of',
    hints: 'Hints',
    hint: 'Hint',
    noHintsLeft: 'No more hints.',
    questionPlaceholder: 'Ask a yes/no question...',
    askButton: 'Ask',
    answerYes: 'Yes',
    answerNo: 'No',
    answerInvalid: 'I can only answer yes or no.',
    answerNotRelevant: 'That is not relevant to the puzzle.',
    winMessage: 'Congratulations! You solved the puzzle!',
    revealSolution: 'You gave up. Here\'s the solution:',
    thinkItOver: 'Hmm... think about it differently.',
    giveUp: 'Give Up',
    nextPuzzle: 'Next Puzzle',
    prevPuzzle: 'Previous',
    solved: 'Solved',
    notSolved: 'Unsolved',
    progress: 'Progress',
    restart: 'Restart',
    language: 'Language',
    share: 'Share',
    shareText: '🧠 Can you solve this lateral thinking puzzle?',
    typeQuestion: 'Type your yes/no question...',
    insightBurden: 'The insight burden is on you — you ask, I answer.',
    theme: 'Theme',
    sound: 'Sound',
    on: 'On',
    off: 'Off',
    hintsRemaining: 'hints remaining',
    solution: 'Solution',
    puzzleSelect: 'Puzzle Select',
    close: 'Close',
    welcome: 'Welcome',
    welcomeMessage: 'Each puzzle presents a strange scenario. Your job: ask yes/no questions to figure out what happened. Think sideways. Nothing is as it seems.',
    startFirstPuzzle: 'Start First Puzzle',
  },
  es: {
    dir: 'ltr',
    name: 'Español',
    gameTitle: 'Piensa Lateral',
    tagline: 'Descifra escenarios extraños — una pregunta de sí/no a la vez.',
    puzzle: 'Acertijo',
    of: 'de',
    hints: 'Pistas',
    hint: 'Pista',
    noHintsLeft: 'No hay más pistas.',
    questionPlaceholder: 'Haz una pregunta de sí/no...',
    askButton: 'Preguntar',
    answerYes: 'Sí',
    answerNo: 'No',
    answerInvalid: 'Solo puedo responder sí o no.',
    answerNotRelevant: 'Eso no es relevante para el acertijo.',
    winMessage: '¡Felicidades! ¡Resolviste el acertijo!',
    revealSolution: 'Te rendiste. Aquí está la solución:',
    thinkItOver: 'Hmm... piensa de otra manera.',
    giveUp: 'Rendirse',
    nextPuzzle: 'Siguiente',
    prevPuzzle: 'Anterior',
    solved: 'Resuelto',
    notSolved: 'Sin resolver',
    progress: 'Progreso',
    restart: 'Reiniciar',
    language: 'Idioma',
    share: 'Compartir',
    shareText: '🧠 ¿Puedes resolver este acertijo de pensamiento lateral?',
    typeQuestion: 'Escribe tu pregunta de sí/no...',
    insightBurden: 'La carga está en ti — tú preguntas, yo respondo.',
    theme: 'Tema',
    sound: 'Sonido',
    on: 'Sí',
    off: 'No',
    hintsRemaining: 'pistas restantes',
    solution: 'Solución',
    puzzleSelect: 'Seleccionar Acertijo',
    close: 'Cerrar',
    welcome: 'Bienvenido',
    welcomeMessage: 'Cada acertijo presenta un escenario extraño. Tu tarea: haz preguntas de sí/no para descubrir qué pasó. Piensa lateralmente. Nada es lo que parece.',
    startFirstPuzzle: 'Empezar Primer Acertijo',
  },
  fr: {
    dir: 'ltr',
    name: 'Français',
    gameTitle: 'Pensée Latérale',
    tagline: 'Démêlez des scénarios étranges — une question oui/non à la fois.',
    puzzle: 'Énigme',
    of: 'sur',
    hints: 'Indices',
    hint: 'Indice',
    noHintsLeft: 'Plus d\'indices.',
    questionPlaceholder: 'Posez une question oui/non...',
    askButton: 'Demander',
    answerYes: 'Oui',
    answerNo: 'Non',
    answerInvalid: 'Je ne peux répondre que oui ou non.',
    answerNotRelevant: 'Ce n\'est pas pertinent pour l\'énigme.',
    winMessage: 'Félicitations ! Vous avez résolu l\'énigme !',
    revealSolution: 'Vous avez abandonné. Voici la solution :',
    thinkItOver: 'Hmm... voyez les choses autrement.',
    giveUp: 'Abandonner',
    nextPuzzle: 'Suivante',
    prevPuzzle: 'Précédente',
    solved: 'Résolue',
    notSolved: 'Non résolue',
    progress: 'Progrès',
    restart: 'Recommencer',
    language: 'Langue',
    share: 'Partager',
    shareText: '🧠 Pouvez-vous résoudre cette énigme de pensée latérale ?',
    typeQuestion: 'Écrivez votre question oui/non...',
    insightBurden: 'Le poids de la réflexion est sur vous — vous demandez, je réponds.',
    theme: 'Thème',
    sound: 'Son',
    on: 'Oui',
    off: 'Non',
    hintsRemaining: 'indices restants',
    solution: 'Solution',
    puzzleSelect: 'Choisir l\'Énigme',
    close: 'Fermer',
    welcome: 'Bienvenue',
    welcomeMessage: 'Chaque énigme présente un scénario étrange. Votre mission : posez des questions oui/non pour découvrir ce qui s\'est passé. Pensez latéralement. Rien n\'est ce qu\'il paraît.',
    startFirstPuzzle: 'Commencer la Première Énigme',
  },
  de: {
    dir: 'ltr',
    name: 'Deutsch',
    gameTitle: 'Querdenken',
    tagline: 'Löse seltsame Szenarien — eine Ja/Nein-Frage nach der anderen.',
    puzzle: 'Rätsel',
    of: 'von',
    hints: 'Hinweise',
    hint: 'Hinweis',
    noHintsLeft: 'Keine Hinweise mehr.',
    questionPlaceholder: 'Stelle eine Ja/Nein-Frage...',
    askButton: 'Fragen',
    answerYes: 'Ja',
    answerNo: 'Nein',
    answerInvalid: 'Ich kann nur Ja oder Nein antworten.',
    answerNotRelevant: 'Das ist nicht relevant für das Rätsel.',
    winMessage: 'Glückwunsch! Du hast das Rätsel gelöst!',
    revealSolution: 'Aufgegeben? Hier ist die Lösung:',
    thinkItOver: 'Hmm... denk nochmal anders darüber nach.',
    giveUp: 'Aufgeben',
    nextPuzzle: 'Nächstes',
    prevPuzzle: 'Vorheriges',
    solved: 'Gelöst',
    notSolved: 'Ungelöst',
    progress: 'Fortschritt',
    restart: 'Neustart',
    language: 'Sprache',
    share: 'Teilen',
    shareText: '🧠 Kannst du dieses Querdenken-Rätsel lösen?',
    typeQuestion: 'Gib deine Ja/Nein-Frage ein...',
    insightBurden: 'Die Denkarbeit liegt bei dir — du fragst, ich antworte.',
    theme: 'Thema',
    sound: 'Ton',
    on: 'An',
    off: 'Aus',
    hintsRemaining: 'Hinweise übrig',
    solution: 'Lösung',
    puzzleSelect: 'Rätselauswahl',
    close: 'Schließen',
    welcome: 'Willkommen',
    welcomeMessage: 'Jedes Rätsel zeigt ein seltsames Szenario. Deine Aufgabe: Stelle Ja/Nein-Fragen, um herauszufinden, was passiert ist. Denke quer. Nichts ist, wie es scheint.',
    startFirstPuzzle: 'Erstes Rätsel Starten',
  },
  ja: {
    dir: 'ltr',
    name: '日本語',
    gameTitle: 'ラテラルシンク',
    tagline: '奇妙なシナリオを解き明かせ — イエスかノーの質問で。',
    puzzle: 'パズル',
    of: '/',
    hints: 'ヒント',
    hint: 'ヒント',
    noHintsLeft: 'ヒントはありません。',
    questionPlaceholder: 'はい/いいえで答える質問を...',
    askButton: '質問',
    answerYes: 'はい',
    answerNo: 'いいえ',
    answerInvalid: 'はいかいいえでしか答えられません。',
    answerNotRelevant: 'それはパズルに関係ありません。',
    winMessage: 'おめでとうございます！パズルを解きました！',
    revealSolution: 'ギブアップしました。解答はこちら：',
    thinkItOver: 'うーん…別の角度から考えてみて。',
    giveUp: 'ギブアップ',
    nextPuzzle: '次のパズル',
    prevPuzzle: '前の',
    solved: '解決済み',
    notSolved: '未解決',
    progress: '進捗',
    restart: 'リスタート',
    language: '言語',
    share: 'シェア',
    shareText: '🧠 このラテラルシンキングパズルを解けますか？',
    typeQuestion: 'はい/いいえの質問を入力...',
    insightBurden: '考える責任はあなたにあります — あなたが質問し、私が答えます。',
    theme: 'テーマ',
    sound: 'サウンド',
    on: 'オン',
    off: 'オフ',
    hintsRemaining: 'のヒントが残り',
    solution: '解答',
    puzzleSelect: 'パズル選択',
    close: '閉じる',
    welcome: 'ようこそ',
    welcomeMessage: '各パズルは奇妙なシナリオを提示します。あなたの仕事：イエスかノーで答えられる質問をして、何が起こったのかを解き明かしてください。横向きに考えましょう。見かけ通りではないものです。',
    startFirstPuzzle: '最初のパズルを始める',
  },
  zh: {
    dir: 'ltr',
    name: '中文',
    gameTitle: '横向思维',
    tagline: '解开奇怪的情景之谜 — 每次一个是否问题。',
    puzzle: '谜题',
    of: '/',
    hints: '提示',
    hint: '提示',
    noHintsLeft: '没有更多提示了。',
    questionPlaceholder: '问一个是否问题...',
    askButton: '提问',
    answerYes: '是',
    answerNo: '否',
    answerInvalid: '我只能回答是或否。',
    answerNotRelevant: '这与谜题无关。',
    winMessage: '恭喜！你解开了谜题！',
    revealSolution: '你放弃了。这是答案：',
    thinkItOver: '嗯...换个角度想想。',
    giveUp: '放弃',
    nextPuzzle: '下一题',
    prevPuzzle: '上一题',
    solved: '已解决',
    notSolved: '未解决',
    progress: '进度',
    restart: '重新开始',
    language: '语言',
    share: '分享',
    shareText: '🧠 你能解开这个横向思维谜题吗？',
    typeQuestion: '输入你的是否问题...',
    insightBurden: '思考的重任在你身上 — 你问，我答。',
    theme: '主题',
    sound: '声音',
    on: '开',
    off: '关',
    hintsRemaining: '个提示剩余',
    solution: '答案',
    puzzleSelect: '选择谜题',
    close: '关闭',
    welcome: '欢迎',
    welcomeMessage: '每个谜题呈现一个奇怪的场景。你的任务：问是否问题来弄清楚发生了什么。横向思考。没有什么是表面看起来的样子。',
    startFirstPuzzle: '开始第一个谜题',
  },
  ar: {
    dir: 'rtl',
    name: 'العربية',
    gameTitle: 'تفكير جانبي',
    tagline: 'فك شيفرة سيناريوهات غريبة — سؤال بنعم/لا في كل مرة.',
    puzzle: 'لغز',
    of: 'من',
    hints: 'تلميحات',
    hint: 'تلميح',
    noHintsLeft: 'لا توجد تلميحات أخرى.',
    questionPlaceholder: 'اسأل سؤالاً بنعم/لا...',
    askButton: 'اسأل',
    answerYes: 'نعم',
    answerNo: 'لا',
    answerInvalid: 'يمكنني الإجابة بنعم أو لا فقط.',
    answerNotRelevant: 'هذا ليس له علاقة باللغز.',
    winMessage: 'تهانينا! لقد حللت اللغز!',
    revealSolution: 'لقد استسلمت. إليك الحل:',
    thinkItOver: 'همم... فكر بطريقة مختلفة.',
    giveUp: 'استسلام',
    nextPuzzle: 'اللغز التالي',
    prevPuzzle: 'السابق',
    solved: 'تم الحل',
    notSolved: 'غير محلول',
    progress: 'التقدم',
    restart: 'إعادة',
    language: 'اللغة',
    share: 'مشاركة',
    shareText: '🧠 هل تستطيع حل هذا اللغز الجانبي؟',
    typeQuestion: 'اكتب سؤالك بنعم/لا...',
    insightBurden: 'عبء التفكير عليك — أنت تسأل، أنا أجيب.',
    theme: 'المظهر',
    sound: 'الصوت',
    on: 'تشغيل',
    off: 'إيقاف',
    hintsRemaining: 'تلميحات متبقية',
    solution: 'الحل',
    puzzleSelect: 'اختيار اللغز',
    close: 'إغلاق',
    welcome: 'مرحبًا',
    welcomeMessage: 'كل لغز يقدم سيناريو غريب. مهمتك: اطرح أسئلة بنعم/لا لتعرف ما حدث. فكر جانبيًا. لا شيء كما يبدو.',
    startFirstPuzzle: 'ابدأ اللغز الأول',
  }
};

// RTL-specific layout adjustments
const RTL_LANGUAGES = new Set(['ar']);

let currentLang = 'en';

function getText(key) {
  const langData = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return langData[key] || TRANSLATIONS.en[key] || key;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  const dir = TRANSLATIONS[lang].dir || 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.documentElement.setAttribute('data-lang', lang);
  updateAllText();
}

function updateAllText() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = getText(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = getText(key);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    el.title = getText(key);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    el.setAttribute('aria-label', getText(key));
  });
}

function getPuzzleText(puzzle, field) {
  const key = field + currentLang.charAt(0).toUpperCase() + currentLang.slice(1);
  if (puzzle[key]) return puzzle[key];
  // Fallback to English
  const enKey = field + 'En';
  return puzzle[enKey] || '';
}

function getHint(puzzle, index) {
  const key = 'hints' + currentLang.charAt(0).toUpperCase() + currentLang.slice(1);
  if (puzzle[key] && puzzle[key][index]) return puzzle[key][index];
  const enKey = 'hintsEn';
  return (puzzle[enKey] && puzzle[enKey][index]) || '';
}

function getSolution(puzzle) {
  return getPuzzleText(puzzle, 'solution');
}

function getScenario(puzzle) {
  return getPuzzleText(puzzle, 'scenario');
}

function getAllHints(puzzle) {
  const key = 'hints' + currentLang.charAt(0).toUpperCase() + currentLang.slice(1);
  if (puzzle[key]) return puzzle[key];
  return puzzle.hintsEn || [];
}

function isRTL() {
  return RTL_LANGUAGES.has(currentLang);
}

function getLanguageName(lang) {
  return TRANSLATIONS[lang]?.name || lang;
}

function getAvailableLanguages() {
  return Object.keys(TRANSLATIONS);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getText, setLanguage, getPuzzleText, getHint, getSolution,
    getScenario, getAllHints, isRTL, getLanguageName, getAvailableLanguages,
    updateAllText, currentLang,
  };
}
