// app.js — Lateral Think Game Engine

import PUZZLES from './puzzles.js';
import {
  getText, setLanguage, getScenario, getSolution,
  getHint, getAllHints, isRTL, getLanguageName,
  getAvailableLanguages, updateAllText
} from './i18n.js';

/* =========================================
   State
   ========================================= */
const state = {
  currentPuzzle: 0,
  solved: new Array(PUZZLES.length).fill(false),
  hintsUsed: new Array(PUZZLES.length).fill(0),
  questionLog: [], // [{type, text, answer}]
  gameOver: false,
  gaveUp: false,
  phase: 'welcome', // 'welcome' | 'playing'
};

/* =========================================
   DOM refs (populated on init)
   ========================================= */
let $ = (sel) => document.querySelector(sel);
let $$ = (sel) => document.querySelectorAll(sel);

/* =========================================
   Utility
   ========================================= */
function stripPunct(s) {
  return s.replace(/[^\w\s]|_/g, '').toLowerCase().trim();
}

function extractKeywords(text) {
  const stopWords = new Set([
    'the','a','an','is','was','were','are','be','been','being','have','has','had',
    'do','does','did','will','would','can','could','shall','should','may','might',
    'must','it','its','this','that','these','those','i','he','she','they','we',
    'you','me','him','her','them','us','my','your','his','her','its','our','their',
    'and','or','but','if','because','so','than','as','of','in','on','at','by',
    'for','with','about','to','from','into','through','during','before','after',
    'above','below','between','out','off','over','under','again','further','then',
    'once','here','there','when','where','why','how','all','each','every',
    'both','few','more','most','other','some','such','no','nor','not','only',
    'own','same','so','than','too','very','just','because','also','what','which',
    'who','whom','into','up','down','ago','yet','now','any','thing','one','two',
    'die','kill','dead','death','why','how','what','man','woman','people','person',
    'ask','asking','asked','question','answer','puzzle','scenario','hint','think',
    'walk','walks','walked','walking','live','lives','lived','living','take',
    'takes','took','taking','go','goes','went','gone','going','get','gets','got',
    'getting','say','says','said','saying','make','makes','made','making','come',
    'comes','came','coming','see','sees','saw','seeing','know','knows','knew',
    'knowing','give','gives','gave','giving','find','finds','found','finding',
    'tell','tells','told','telling','use','uses','used','using','call','calls',
    'called','calling','try','tries','tried','trying','need','needs','needed',
    'needing'
  ]);
  return stripPunct(text).split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));
}

function isYesNoQuestion(text) {
  const trimmed = text.trim();
  const starters = [
    /^is /i, /^are /i, /^was /i, /^were /i,
    /^do /i, /^does /i, /^did /i,
    /^has /i, /^have /i, /^had /i,
    /^can /i, /^could /i, /^will /i, /^would /i,
    /^shall /i, /^should /i, /^may /i, /^might /i,
    /^must /i, /^am /i, /^isn't /i, /^aren't /i,
    /^wasn't /i, /^weren't /i, /^don't /i, /^doesn't /i,
    /^didn't /i, /^can't /i, /^couldn't /i,
    /^won't /i, /^wouldn't /i, /^shan't /i, /^shouldn't /i,
    /^mayn't /i, /^mightn't /i, /^mustn't /i,
    /^hasn't /i, /^haven't /i, /^hadn't /i,
    /^am i /i, /^is it /i, /^is there /i, /^are there /i,
    /^was there /i, /^were there /i,
  ];
  return starters.some(r => r.test(trimmed));
}

function getAnswerKeywords(puzzle) {
  // Extract meaningful keywords from English solution for answer relevance
  const sol = puzzle.solutionEn;
  const words = extractKeywords(sol);
  // Heavier weight: longer/more specific words
  return [...new Set(words)].filter(w => w.length > 3);
}

function checkRelevance(question, puzzle) {
  const qWords = extractKeywords(question);
  const aWords = getAnswerKeywords(puzzle);
  if (qWords.length === 0) return false;
  const overlap = qWords.filter(w => aWords.some(aw => aw.includes(w) || w.includes(aw)));
  return overlap.length > 0;
}

function checkWin(guess, puzzle) {
  const sol = puzzle.solutionEn;
  const keyTerms = extractKeywords(sol).filter(w => w.length > 3);
  const guessWords = extractKeywords(guess);
  if (guessWords.length < 2) return false;
  // Count how many key terms appear in the guess
  let matches = 0;
  for (const kw of keyTerms) {
    if (guessWords.some(gw => gw.includes(kw) || kw.includes(gw))) {
      matches++;
    }
  }
  // Require at least 2 key term matches or 40% overlap
  return matches >= Math.min(2, Math.ceil(keyTerms.length * 0.3));
}

/* =========================================
   Rendering
   ========================================= */
function render() {
  if (state.phase === 'welcome') {
    renderWelcome();
  } else {
    renderPuzzle();
  }
  updateProgress();
}

function renderWelcome() {
  const app = $('.app');
  app.innerHTML = `
    <header class="header">
      <span class="header-title" data-i18n="gameTitle">Lateral Think</span>
      <div class="header-controls">
        <button class="icon-btn" data-i18n-aria="language" aria-label="Language" onclick="toggleLangDrawer()" title="Language">🌐</button>
      </div>
    </header>
    <div class="welcome-screen">
      <div class="welcome-icon">🧠</div>
      <h1 class="welcome-title" data-i18n="gameTitle">Lateral Think</h1>
      <p class="welcome-desc" data-i18n="welcomeMessage">Each puzzle presents a strange scenario. Your job: ask yes/no questions to figure out what happened. Think sideways. Nothing is as it seems.</p>
      <button class="btn-primary" onclick="startGame()" data-i18n="startFirstPuzzle">Start First Puzzle</button>
      <div class="welcome-langs" id="welcome-langs"></div>
    </div>
  `;
  renderLangButtons('#welcome-langs');
  updateAllText();
}

function renderPuzzle() {
  const puzzle = PUZZLES[state.currentPuzzle];
  const total = PUZZLES.length;
  const idx = state.currentPuzzle;
  const hintCount = puzzle.hintsEn.length;
  const hintsUsed = state.hintsUsed[idx];

  const scenarioText = getScenario(puzzle);

  const dots = state.solved.map((s, i) =>
    `<span class="progress-dot ${s ? 'solved' : ''} ${i === state.currentPuzzle ? 'active' : ''}"></span>`
  ).join('');

  // Build chat log
  let chatHTML = '';
  if (state.questionLog.length === 0 && !state.gameOver) {
    chatHTML = `
      <div class="chat-empty">
        <div class="chat-empty-icon">💭</div>
        <span data-i18n="typeQuestion">Type your yes/no question...</span>
      </div>`;
  } else {
    for (const entry of state.questionLog) {
      if (entry.type === 'question') {
        chatHTML += `<div class="chat-message question">${escapeHtml(entry.text)}</div>`;
      } else if (entry.type === 'answer') {
        let cls = 'answer';
        if (entry.answer === 'yes') cls += ' yes';
        else if (entry.answer === 'no') cls += ' no';
        else if (entry.answer === 'invalid') cls += ' invalid';
        else if (entry.answer === 'notrelevant') cls += ' notrelevant';
        else if (entry.answer === 'win') cls += ' win';
        else cls += ' notrelevant';
        chatHTML += `<div class="chat-message ${cls}">${escapeHtml(entry.displayText)}</div>`;
      } else if (entry.type === 'hint') {
        chatHTML += `<div class="chat-message hint-reveal">💡 ${escapeHtml(entry.text)}</div>`;
      } else if (entry.type === 'solution') {
        chatHTML += `<div class="chat-message solution-reveal">
          <div class="solution-label" data-i18n="solution">Solution</div>
          <div class="solution-text">${escapeHtml(entry.text)}</div>
        </div>`;
      } else if (entry.type === 'win') {
        chatHTML += `<div class="chat-message answer win">✨ ${escapeHtml(entry.text)}</div>`;
      } else if (entry.type === 'guess-wrong') {
        chatHTML += `<div class="chat-message answer no">${escapeHtml(entry.text)}</div>`;
      } else if (entry.type === 'think') {
        chatHTML += `<div class="chat-message answer notrelevant">${escapeHtml(entry.text)}</div>`;
      }
    }
  }

  const giveUpText = state.gaveUp ? getText('nextPuzzle') : getText('giveUp');
  const giveUpClass = state.gaveUp ? 'nav' : 'give-up';
  const giveUpDisabled = state.gameOver && !state.gaveUp ? 'disabled' : '';

  const app = $('.app');
  app.innerHTML = `
    <header class="header">
      <span class="header-title" data-i18n="gameTitle">Lateral Think</span>
      <div class="header-controls">
        <button class="icon-btn" onclick="openDrawer()" data-i18n-aria="puzzleSelect" aria-label="Puzzle Select" title="Puzzles">☰</button>
      </div>
    </header>
    <div class="puzzle-screen">
      <div class="puzzle-header">
        <span class="puzzle-counter" data-i18n="puzzle">Puzzle</span>
        <span class="puzzle-counter">${idx + 1} ${getText('of')} ${total}</span>
        <div class="puzzle-progress">${dots}</div>
      </div>

      <div class="scenario-card">
        <div class="scenario-label" data-i18n="puzzle">Puzzle</div>
        <div class="scenario-text">${escapeHtml(scenarioText)}</div>
      </div>

      <div class="chat-area" id="chat-area">${chatHTML}</div>

      <div class="input-area">
        <input type="text" id="question-input"
          data-i18n-placeholder="questionPlaceholder"
          placeholder="Ask a yes/no question..."
          ${state.gameOver ? 'disabled' : ''}
          autocomplete="off">
        <button class="btn-ask" id="ask-btn" ${state.gameOver ? 'disabled' : ''}>➤</button>
      </div>

      <div class="action-bar" id="action-bar">
        <button class="btn-secondary" id="hint-btn"
          ${state.gameOver || hintsUsed >= hintCount ? 'disabled' : ''}>
          💡 <span data-i18n="hint">Hint</span>
          ${hintsUsed < hintCount ? `(${hintCount - hintsUsed})` : '—'}
        </button>
        <input type="text" id="guess-input"
          placeholder="Type your answer..."
          ${state.gameOver ? 'disabled' : ''}
          autocomplete="off"
          style="flex:2; min-height:44px; padding:8px 12px; background:var(--bg-surface); border:1px solid var(--border-glow); border-radius:var(--radius-md); color:var(--text-primary); font-family:var(--font-body); font-size:var(--text-sm);">
        <button class="btn-secondary ${giveUpClass}" id="give-up-btn">${giveUpText}</button>
      </div>
    </div>
    <div class="toast" id="toast"></div>
  `;

  // Bind events
  $('#question-input').addEventListener('keydown', onQuestionKeydown);
  $('#ask-btn').addEventListener('click', askQuestion);
  $('#hint-btn').addEventListener('click', useHint);
  $('#give-up-btn').addEventListener('click', giveUp);
  $('#guess-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitGuess();
  });

  // Scroll chat to bottom
  scrollChat();

  updateAllText();
}

function scrollChat() {
  requestAnimationFrame(() => {
    const chat = $('#chat-area');
    if (chat) chat.scrollTop = chat.scrollHeight;
  });
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* =========================================
   Progress
   ========================================= */
function updateProgress() {
  // Update if progress dots exist
}

/* =========================================
   Game Actions
   ========================================= */
function askQuestion() {
  if (state.gameOver) return;
  const input = $('#question-input');
  const text = input.value.trim();
  if (!text) return;

  const puzzle = PUZZLES[state.currentPuzzle];
  let response;

  if (!isYesNoQuestion(text)) {
    response = { type: 'answer', answer: 'invalid', displayText: getText('answerInvalid') };
  } else if (!checkRelevance(text, puzzle)) {
    // Don't always say not relevant — add some randomness for fun
    if (Math.random() < 0.25) {
      response = { type: 'answer', answer: Math.random() < 0.5 ? 'yes' : 'no', displayText: Math.random() < 0.5 ? getText('answerYes') : getText('answerNo') };
    } else {
      response = { type: 'answer', answer: 'notrelevant', displayText: getText('answerNotRelevant') };
    }
  } else {
    response = { type: 'answer', answer: Math.random() < 0.5 ? 'yes' : 'no', displayText: Math.random() < 0.5 ? getText('answerYes') : getText('answerNo') };
  }

  state.questionLog.push({ type: 'question', text });
  state.questionLog.push(response);
  input.value = '';
  renderPuzzle();
}

function onQuestionKeydown(e) {
  if (e.key === 'Enter') askQuestion();
}

function useHint() {
  if (state.gameOver) return;
  const idx = state.currentPuzzle;
  const puzzle = PUZZLES[idx];
  const hints = getAllHints(puzzle);
  const used = state.hintsUsed[idx];
  if (used >= hints.length) return;

  const hintText = hints[used];
  state.hintsUsed[idx] = used + 1;
  state.questionLog.push({ type: 'hint', text: hintText });
  renderPuzzle();
}

function submitGuess() {
  if (state.gameOver) return;
  const input = $('#guess-input');
  const text = input.value.trim();
  if (!text) return;

  const puzzle = PUZZLES[state.currentPuzzle];
  if (checkWin(text, puzzle)) {
    state.solved[state.currentPuzzle] = true;
    state.gameOver = true;
    state.questionLog.push({ type: 'win', text: getText('winMessage') });
    state.questionLog.push({ type: 'solution', text: getSolution(puzzle) });
    saveState();
    renderPuzzle();
    showToast('🎉 ' + getText('winMessage'));
  } else {
    state.questionLog.push({ type: 'guess-wrong', text: getText('thinkItOver') });
    input.value = '';
    renderPuzzle();
  }
}

function giveUp() {
  const puzzle = PUZZLES[state.currentPuzzle];
  if (state.gaveUp) {
    // Move to next puzzle
    nextPuzzle();
    return;
  }
  state.gameOver = true;
  state.gaveUp = true;
  state.questionLog.push({ type: 'solution', text: getSolution(puzzle) });
  saveState();
  renderPuzzle();
}

function nextPuzzle() {
  if (state.currentPuzzle < PUZZLES.length - 1) {
    state.currentPuzzle++;
    state.gameOver = false;
    state.gaveUp = false;
    state.questionLog = [];
    saveState();
    renderPuzzle();
  } else {
    // Finished all puzzles — show completion
    showAllComplete();
  }
}

function prevPuzzle() {
  if (state.currentPuzzle > 0) {
    state.currentPuzzle--;
    state.gameOver = state.solved[state.currentPuzzle];
    state.gaveUp = false;
    state.questionLog = [];
    saveState();
    renderPuzzle();
  }
}

function selectPuzzle(idx) {
  if (idx < 0 || idx >= PUZZLES.length) return;
  state.currentPuzzle = idx;
  state.gameOver = state.solved[idx];
  state.gaveUp = false;
  state.questionLog = [];
  closeDrawer();
  saveState();
  renderPuzzle();
}

function showAllComplete() {
  const app = $('.app');
  app.innerHTML = `
    <header class="header">
      <span class="header-title" data-i18n="gameTitle">Lateral Think</span>
      <div class="header-controls">
        <button class="icon-btn" onclick="startGame()" title="Play again">🔄</button>
      </div>
    </header>
    <div class="welcome-screen">
      <div class="welcome-icon">🏆</div>
      <h1 class="welcome-title">All Puzzles Solved!</h1>
      <p class="welcome-desc">You've completed every puzzle. Your lateral thinking is truly formidable.</p>
      <button class="btn-primary" onclick="resetAll()">Play Again</button>
    </div>
  `;
  updateAllText();
}

function resetAll() {
  state.solved = new Array(PUZZLES.length).fill(false);
  state.hintsUsed = new Array(PUZZLES.length).fill(0);
  state.currentPuzzle = 0;
  state.gameOver = false;
  state.gaveUp = false;
  state.questionLog = [];
  saveState();
  renderPuzzle();
}

/* =========================================
   Drawer (Puzzle Selector)
   ========================================= */
function openDrawer() {
  const existing = $('.drawer-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';
  overlay.onclick = closeDrawer;

  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  const solvedCount = state.solved.filter(Boolean).length;
  const total = PUZZLES.length;

  let bodyHTML = `<div class="drawer-header">
    <span class="drawer-title" data-i18n="puzzleSelect">Puzzle Select</span>
    <span style="font-size:var(--text-sm);color:var(--text-muted)">${solvedCount}/${total}</span>
    <button class="drawer-close" onclick="closeDrawer()">✕</button>
  </div>
  <div class="drawer-body">`;

  for (let i = 0; i < PUZZLES.length; i++) {
    const p = PUZZLES[i];
    const scenario = escapeHtml(getScenario(p)).substring(0, 60) + '…';
    const status = state.solved[i] ? 'solved' : 'unsolved';
    const active = i === state.currentPuzzle ? 'active' : '';
    bodyHTML += `
      <div class="puzzle-list-item ${active}" onclick="selectPuzzle(${i})">
        <div class="puzzle-list-status ${status}">${state.solved[i] ? '✓' : (i + 1)}</div>
        <div class="puzzle-list-text">${scenario}</div>
      </div>`;
  }

  bodyHTML += '</div>';
  drawer.innerHTML = bodyHTML;

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  requestAnimationFrame(() => {
    overlay.classList.add('open');
    drawer.classList.add('open');
  });

  updateAllText();
}

function closeDrawer() {
  const overlay = $('.drawer-overlay');
  const drawer = $('.drawer');
  if (overlay) {
    overlay.classList.remove('open');
    setTimeout(() => overlay.remove(), 350);
  }
  if (drawer) {
    drawer.classList.remove('open');
    setTimeout(() => drawer.remove(), 350);
  }
}

/* =========================================
   Language
   ========================================= */
function toggleLangDrawer() {
  const existing = $('.drawer-overlay');
  if (existing) { closeDrawer(); return; }

  const overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';
  overlay.onclick = closeDrawer;

  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  drawer.innerHTML = `
    <div class="drawer-header">
      <span class="drawer-title" data-i18n="language">Language</span>
      <button class="drawer-close" onclick="closeDrawer()">✕</button>
    </div>
    <div class="drawer-body" id="lang-drawer-body"></div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  requestAnimationFrame(() => {
    overlay.classList.add('open');
    drawer.classList.add('open');
  });

  renderLangButtons('#lang-drawer-body', true);
  updateAllText();
}

function renderLangButtons(containerSelector, asList = false) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const langs = getAvailableLanguages();
  const current = document.documentElement.getAttribute('data-lang') || 'en';
  let html = '';

  if (asList) {
    for (const lang of langs) {
      const active = lang === current ? 'active' : '';
      html += `<div class="puzzle-list-item ${active}" onclick="switchLanguage('${lang}'); closeDrawer();">
        <div class="puzzle-list-text">${getLanguageName(lang)}${lang === 'en' ? ' (English)' : ''}</div>
        <span style="font-size:var(--text-sm);color:var(--text-muted)">${lang.toUpperCase()}</span>
      </div>`;
    }
  } else {
    for (const lang of langs) {
      const active = lang === current ? 'active' : '';
      html += `<button class="lang-btn ${active}" onclick="switchLanguage('${lang}')">${getLanguageName(lang)}</button>`;
    }
  }
  container.innerHTML = html;
}

function switchLanguage(lang) {
  setLanguage(lang);
  document.documentElement.setAttribute('data-lang', lang);
  if (isRTL()) {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  saveState();
  render();
}

/* =========================================
   Toast
   ========================================= */
function showToast(msg, duration = 3000) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._hide);
  toast._hide = setTimeout(() => toast.classList.remove('show'), duration);
}

/* =========================================
   Persistence
   ========================================= */
function saveState() {
  try {
    const data = {
      solved: state.solved,
      hintsUsed: state.hintsUsed,
      currentPuzzle: state.currentPuzzle,
      lang: document.documentElement.getAttribute('data-lang') || 'en',
    };
    localStorage.setItem('lateral-think-save', JSON.stringify(data));
  } catch (e) { /* ignore */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem('lateral-think-save');
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.solved) state.solved = data.solved;
    if (data.hintsUsed) state.hintsUsed = data.hintsUsed;
    if (data.currentPuzzle != null) state.currentPuzzle = data.currentPuzzle;
    if (data.lang) {
      setLanguage(data.lang);
      document.documentElement.setAttribute('data-lang', data.lang);
    }
  } catch (e) { /* ignore */ }
}

/* =========================================
   Share
   ========================================= */
function sharePuzzle() {
  const puzzle = PUZZLES[state.currentPuzzle];
  const scenario = getScenario(puzzle);
  const text = getText('shareText') + '\n\n"' + scenario + '"\n\n🔗 lateral-think.app';
  if (navigator.share) {
    navigator.share({ title: getText('gameTitle'), text }).catch(() => {});
  } else {
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 Copied!');
    }).catch(() => {});
  }
}

/* =========================================
   Startup
   ========================================= */
function startGame() {
  state.phase = 'playing';
  state.currentPuzzle = 0;
  state.questionLog = [];
  state.gameOver = state.solved[0];
  state.gaveUp = false;
  saveState();
  renderPuzzle();
}

// Expose to global scope for inline onclick
window.startGame = startGame;
window.askQuestion = askQuestion;
window.useHint = useHint;
window.giveUp = giveUp;
window.submitGuess = submitGuess;
window.nextPuzzle = nextPuzzle;
window.prevPuzzle = prevPuzzle;
window.selectPuzzle = selectPuzzle;
window.openDrawer = openDrawer;
window.closeDrawer = closeDrawer;
window.toggleLangDrawer = toggleLangDrawer;
window.switchLanguage = switchLanguage;
window.sharePuzzle = sharePuzzle;
window.resetAll = resetAll;

// Init
loadState();
render();
