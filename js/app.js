const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

const I18N = {
  en: {
    pageTitle: "Final Review Semester 2026.1",
    headerTitle: "Final Review Semester 2026.1",
    subtitle: (name, total, flagged) => `${name} — ${total} unique verified questions (${flagged} flagged corrections/notes)`,
    subjectAria: "Subject switcher",
    langAria: "Language switcher",
    qCount: n => `${n} Qs`,
    all: n => `All (${n})`,
    flagged: n => `★ Corrections & Notes (${n})`,
    bookmarked: n => `⚑ Bookmarked (${n})`,
    modePractice: "Practice (instant check)",
    modeExam: "Exam (grade at end)",
    shuffleQ: "Shuffle questions",
    shuffleOpt: "Shuffle options",
    kbdOpts: "Keyboard A–D / 1–4",
    sheetBtn: "Formula Sheet",
    mockBtn: "Timed Mock",
    reset: "Reset",
    finish: "Finish & Grade",
    statProg: "Progress",
    statOk: "Correct",
    statBad: "Incorrect",
    statAcc: "Accuracy",
    navTitle: "Click any question number to jump",
    noMatch: "No questions match this filter.",
    qOf: (cur, total) => `Question ${cur} of ${total}`,
    single: "Single Choice",
    multi: "Multiple Select",
    flagCorrected: "Corrected vs PDF",
    flagTypo: "Exam Note / Typo",
    hintBtn: "Hint",
    hintTitle: "Quick Formula Hint (no spoilers)",
    bookmarkBtn: "Bookmark",
    bookmarkedBtn: "Bookmarked",
    reviewFlagBtn: "Flag for Review",
    reviewFlaggedBtn: "Flagged",
    correctTitle: "✓ Correct!",
    wrongTitle: "✗ Incorrect",
    answerLabel: "Answer",
    expRuleLabel: "Solution & Rule",
    expWrongLabel: "Why other options fail",
    expNoteLabel: "Exam / PDF Note",
    prev: "← Previous",
    next: "Next →",
    checkAnswer: "Check Answer",
    nextQuestion: "Next Question →",
    quizComplete: "Quiz Complete",
    mockComplete: "Mock Exam Complete",
    summarySub: (ok, total) => `You answered <b>${ok}</b> out of <b>${total}</b> questions correctly.`,
    summaryTime: elapsed => `Time elapsed: <b>${elapsed}</b>`,
    reviewAll: "Review Answers",
    retryMissed: n => `Retry Missed (${n})`,
    restartSet: "Restart Set",
    nextMockBtn: "Start Next Mock (No Repeats)",
    mockSetupTitle: "Timed Mock Exam (Non-Repeating)",
    mockPoolInfo: (rem, total) => `Unseen pool: ${rem} / ${total} remaining`,
    mockCustomQ: "Qs",
    mockCustomM: "Min",
    mockResetPool: "Reset Used Pool",
    mockCancel: "Cancel",
    mockStart: "Start Mock Exam",
    mockBarTitle: "⏱ Mock Exam",
    mockMeta: (ans, total, flg) => `${ans} / ${total} answered · ${flg} flagged`,
    mockExit: "Exit Mock",
    mockSubmit: "Submit Mock",
    mockRolloverNotice: "Remaining unseen pool exhausted — started a new cycle without repeating any question from the previous mock test.",
    mockEmptyPoolNotice: "Mock pool reset to full question bank.",
    csTitle: "Formula Cheat Sheet",
    csSub: "IT4593E Lecture Notes (Ch 1–11)",
    csSearchPlaceholder: "Search formulas (Nyquist, Voronoi, RRC...)",
    csLockedTitle: "Cheat Sheet Locked",
    csLockedMsg: "Answer & check this question to auto-jump to its related lecture formulas — or type in the search box above anytime.",
    csCnNotice: "Lecture-note formula cards currently cover ICE (IT4593E Ch 1–11). You can still search ICE formulas above.",
    csRelatedBadge: "Related",
    csNoResults: "No matching formulas found.",
    sourceApi: "SQLite API",
    sourceStatic: "Static Bundle",
    footer: srcBadge => `Shortcuts: <b>A–D / 1–4</b> Select &middot; <b>← / →</b> Nav &middot; <b>Enter</b> Check &middot; <b>H</b> Hint &middot; <b>R</b> Bookmark/Flag &middot; <b>M</b> Sheet &middot; <b>/</b> Search &middot; <b>T</b> Dark mode ${srcBadge}`
  },
  vi: {
    pageTitle: "Ôn tập cuối kỳ Học kỳ 2026.1",
    headerTitle: "Ôn tập cuối kỳ Học kỳ 2026.1",
    subtitle: (name, total, flagged) => `${name} — ${total} câu hỏi đã xác minh (${flagged} câu có đính chính/ghi chú)`,
    subjectAria: "Chọn môn học",
    langAria: "Chuyển đổi ngôn ngữ",
    qCount: n => `${n} câu`,
    all: n => `Tất cả (${n})`,
    flagged: n => `★ Đính chính & Ghi chú (${n})`,
    bookmarked: n => `⚑ Đã đánh dấu (${n})`,
    modePractice: "Luyện tập (kiểm tra ngay)",
    modeExam: "Thi thử (chấm cuối bài)",
    shuffleQ: "Xáo trộn câu hỏi",
    shuffleOpt: "Xáo trộn đáp án",
    kbdOpts: "Phím tắt A–D / 1–4",
    sheetBtn: "Bảng công thức",
    mockBtn: "Thi bấm giờ",
    reset: "Làm lại",
    finish: "Hoàn thành & Chấm điểm",
    statProg: "Tiến độ",
    statOk: "Đúng",
    statBad: "Sai",
    statAcc: "Độ chính xác",
    navTitle: "Nhấn vào số câu để chuyển nhanh",
    noMatch: "Không có câu hỏi nào khớp với bộ lọc này.",
    qOf: (cur, total) => `Câu ${cur} / ${total}`,
    single: "Chọn 1 đáp án",
    multi: "Chọn nhiều đáp án",
    flagCorrected: "Đính chính so với PDF",
    flagTypo: "Ghi chú đề / Lỗi đánh máy",
    hintBtn: "Gợi ý",
    hintTitle: "Gợi ý công thức nhanh (không lộ đáp án)",
    bookmarkBtn: "Đánh dấu",
    bookmarkedBtn: "Đã đánh dấu",
    reviewFlagBtn: "Cờ xem lại",
    reviewFlaggedBtn: "Đã gắn cờ",
    correctTitle: "✓ Chính xác!",
    wrongTitle: "✗ Chưa đúng",
    answerLabel: "Đáp án",
    expRuleLabel: "Giải thích & Quy tắc",
    expWrongLabel: "Vì sao các đáp án khác sai",
    expNoteLabel: "Ghi chú đề thi / PDF",
    prev: "← Câu trước",
    next: "Câu sau →",
    checkAnswer: "Kiểm tra đáp án",
    nextQuestion: "Câu tiếp theo →",
    quizComplete: "Hoàn thành bài làm",
    mockComplete: "Hoàn thành bài thi thử",
    summarySub: (ok, total) => `Bạn đã trả lời đúng <b>${ok}</b> trên <b>${total}</b> câu hỏi.`,
    summaryTime: elapsed => `Thời gian làm bài: <b>${elapsed}</b>`,
    reviewAll: "Xem lại đáp án",
    retryMissed: n => `Làm lại câu sai (${n})`,
    restartSet: "Bắt đầu lại bộ đề",
    nextMockBtn: "Làm đề mới (không trùng)",
    mockSetupTitle: "Thi thử bấm giờ (không lặp lại câu cũ)",
    mockPoolInfo: (rem, total) => `Câu chưa thi: ${rem} / ${total}`,
    mockCustomQ: "Số câu",
    mockCustomM: "Phút",
    mockResetPool: "Đặt lại kho câu",
    mockCancel: "Hủy",
    mockStart: "Bắt đầu thi thử",
    mockBarTitle: "⏱ Thi thử",
    mockMeta: (ans, total, flg) => `${ans} / ${total} đã chọn · ${flg} gắn cờ`,
    mockExit: "Thoát thi thử",
    mockSubmit: "Nộp bài",
    mockRolloverNotice: "Kho câu chưa thi đã hết — đã bắt đầu chu kỳ mới và đảm bảo không lặp lại bất kỳ câu nào của đề thi trước.",
    mockEmptyPoolNotice: "Đã đặt lại kho câu thi thử về toàn bộ ngân hàng câu hỏi.",
    csTitle: "Bảng công thức bài giảng",
    csSub: "Bài giảng IT4593E (Chương 1–11)",
    csSearchPlaceholder: "Tìm công thức (Nyquist, Voronoi, RRC...)",
    csLockedTitle: "Bảng công thức đang ẩn",
    csLockedMsg: "Hãy trả lời & kiểm tra câu này để tự nhảy tới công thức liên quan — hoặc gõ vào ô tìm kiếm phía trên bất cứ lúc nào.",
    csCnNotice: "Thẻ công thức bài giảng hiện dành cho ICE (IT4593E Chương 1–11). Bạn vẫn có thể tìm công thức ICE ở ô trên.",
    csRelatedBadge: "Liên quan",
    csNoResults: "Không tìm thấy công thức phù hợp.",
    sourceApi: "SQLite API",
    sourceStatic: "Gói dữ liệu tĩnh",
    footer: srcBadge => `Phím tắt: <b>A–D / 1–4</b> Chọn &middot; <b>← / →</b> Chuyển &middot; <b>Enter</b> Kiểm tra &middot; <b>H</b> Gợi ý &middot; <b>R</b> Đánh dấu/Cờ &middot; <b>M</b> Công thức &middot; <b>/</b> Tìm &middot; <b>T</b> Nền tối ${srcBadge}`
  }
};

const PROGRESS_STORAGE_KEY = "tel_quiz_progress_v1";
const BOOKMARKS_STORAGE_KEY = "tel_quiz_bookmarks_v1";
const MOCK_POOL_STORAGE_KEY = "tel_quiz_mock_pool_v1";
const THEME_STORAGE_KEY = "tel_quiz_theme";
const SHEET_STORAGE_KEY = "tel_quiz_sheet_open";
const KBD_OPTS_STORAGE_KEY = "tel_quiz_kbd_opts";

function loadBool(key, defaultVal) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? defaultVal : v === "1";
  } catch {
    return defaultVal;
  }
}

function loadSavedLang() {
  try {
    return localStorage.getItem("tel_quiz_lang") === "vi" ? "vi" : "en";
  } catch {
    return "en";
  }
}

function loadSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function loadSavedBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter(x => typeof x === "string")) : new Set();
  } catch {
    return new Set();
  }
}

function loadMockPool() {
  try {
    const raw = localStorage.getItem(MOCK_POOL_STORAGE_KEY);
    if (!raw) return { used: {}, last: {} };
    const p = JSON.parse(raw);
    return {
      used: p && typeof p.used === "object" ? p.used : {},
      last: p && typeof p.last === "object" ? p.last : {}
    };
  } catch {
    return { used: {}, last: {} };
  }
}

function loadSavedProgress() {
  const empty = { picks: {}, checked: {}, positions: {}, lastFilter: {} };
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return empty;
    const picks = {};
    if (parsed.picks && typeof parsed.picks === "object") {
      for (const [k, arr] of Object.entries(parsed.picks)) {
        if (Array.isArray(arr) && arr.length) {
          const valid = arr.filter(n => typeof n === "number" && Number.isInteger(n) && n >= 0);
          if (valid.length) picks[k] = new Set(valid);
        }
      }
    }
    const checked = {};
    if (parsed.checked && typeof parsed.checked === "object") {
      for (const [k, v] of Object.entries(parsed.checked)) {
        if (v) checked[k] = true;
      }
    }
    const positions = {};
    if (parsed.positions && typeof parsed.positions === "object") {
      for (const [k, v] of Object.entries(parsed.positions)) {
        if (typeof v === "number" && Number.isInteger(v) && v >= 0) positions[k] = v;
      }
    }
    const lastFilter = {};
    if (parsed.lastFilter && typeof parsed.lastFilter === "object") {
      for (const [k, v] of Object.entries(parsed.lastFilter)) {
        if (v === "all" || v === "flagged" || v === "bookmarked" || (typeof v === "number" && Number.isInteger(v))) {
          lastFilter[k] = v;
        }
      }
    }
    return { picks, checked, positions, lastFilter };
  } catch {
    return empty;
  }
}

const savedProgress = loadSavedProgress();

let SUBJECTS = [];

const state = {
  lang: loadSavedLang(),
  theme: loadSavedTheme(),
  kbdOpts: loadBool(KBD_OPTS_STORAGE_KEY, true),
  sheetOpen: loadBool(SHEET_STORAGE_KEY, false),
  csQuery: "",
  showHint: false,
  dataSource: "static",
  subject: "ice",
  filter: "all",        // "all" | "flagged" | "bookmarked" | ch id
  mode: "practice",     // "practice" | "exam"
  shuffleQ: false,
  shuffleOpt: false,
  deck: [],             // array of { qIdx, optOrder }
  cur: 0,
  picks: savedProgress.picks,
  checked: savedProgress.checked,
  positions: savedProgress.positions,
  lastFilter: savedProgress.lastFilter,
  bookmarks: loadSavedBookmarks(),
  mockPool: loadMockPool(),
  isCustomDeck: false,
  finished: false,
  mock: {
    active: false,
    submitted: false,
    qCount: 30,
    durationSec: 35 * 60,
    remainingSec: 35 * 60,
    elapsedSec: 0,
    timerId: null,
    flags: new Set(),
    savedPractice: null
  }
};

// DOM refs
const elSubjectBar = document.getElementById("subjectBar");
const elSubtitle = document.getElementById("headerSubtitle");
const elPills = document.getElementById("chapterPills");
const elCard = document.getElementById("quizCard");
const elSummary = document.getElementById("summaryCard");
const elNav = document.getElementById("navGrid");
const elControls = document.getElementById("controlsSection");
const elMockBar = document.getElementById("mockBar");
const elMockNotice = document.getElementById("mockNotice");
const elMockSetup = document.getElementById("mockSetupPanel");
const elSheet = document.getElementById("cheatsheetPanel");
const elSheetBody = document.getElementById("csBody");
const elCsSearch = document.getElementById("csSearch");
const elCsClear = document.getElementById("csClear");
const elBackdrop = document.getElementById("sheetBackdrop");

function t() {
  return I18N[state.lang] || I18N.en;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMath(el) {
  if (!el || typeof renderMathInElement !== "function") return;
  renderMathInElement(el, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false,
    strict: false
  });
}

function resolveOptTokens(str, optOrder) {
  if (!str || !str.includes("{{OPT:")) return str;
  const origToDisp = {};
  optOrder.forEach((origIdx, dispIdx) => {
    origToDisp[origIdx] = LETTERS[dispIdx];
  });
  return str.replace(/\{\{OPT:(\d+)\}\}/g, (_, idx) => {
    const n = Number(idx);
    return origToDisp[n] || LETTERS[n] || "?";
  });
}

function locText(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] || obj.en || obj.vi || "";
}

function activeSubject() {
  return SUBJECTS.find(s => s.id === state.subject) || SUBJECTS[0];
}

function activeQuestions() {
  const s = activeSubject();
  return s ? s.questions : [];
}

function activeChapters() {
  const s = activeSubject();
  return s ? s.chapters : [];
}

function keyOf(item) {
  const q = activeQuestions()[item.qIdx];
  return `${state.subject}-${q.ch}-${q.n}`;
}

function qKey(q) {
  return `${state.subject}-${q.ch}-${q.n}`;
}

function viewKey() {
  return `${state.subject}:${state.filter}`;
}

function saveProgress() {
  if (state.mock.active) return; // Never overwrite Practice progress during Mock Exam
  try {
    const picksOut = {};
    for (const [k, set] of Object.entries(state.picks)) {
      if (set && set.size > 0) picksOut[k] = Array.from(set);
    }
    const checkedOut = {};
    for (const [k, v] of Object.entries(state.checked)) {
      if (v) checkedOut[k] = true;
    }
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
      picks: picksOut,
      checked: checkedOut,
      positions: state.positions,
      lastFilter: state.lastFilter
    }));
  } catch {
    // Ignore storage errors
  }
}

function saveBookmarks() {
  try {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(Array.from(state.bookmarks)));
  } catch {
    // Ignore storage errors
  }
}

function saveMockPool() {
  try {
    localStorage.setItem(MOCK_POOL_STORAGE_KEY, JSON.stringify(state.mockPool));
  } catch {
    // Ignore storage errors
  }
}

function setCur(nextCur) {
  const max = Math.max(0, state.deck.length - 1);
  state.cur = Math.min(Math.max(0, nextCur), max);
  state.showHint = false;
  if (!state.isCustomDeck && !state.mock.active) {
    state.positions[viewKey()] = state.cur;
  }
  saveProgress();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_STORAGE_KEY, state.theme); } catch {}
  applyTheme();
}

function applySheetState() {
  document.body.classList.toggle("sheet-open", state.sheetOpen);
  elSheet.classList.toggle("hidden", !state.sheetOpen);
  elBackdrop.classList.toggle("hidden", !state.sheetOpen);
  const btn = document.getElementById("btnToggleSheet");
  if (btn) btn.classList.toggle("btn-sheet-active", state.sheetOpen);
}

function setSheetOpen(open) {
  state.sheetOpen = Boolean(open);
  try { localStorage.setItem(SHEET_STORAGE_KEY, state.sheetOpen ? "1" : "0"); } catch {}
  applySheetState();
  if (state.sheetOpen) renderCheatSheet(true);
}

function showNotice(msg) {
  if (!msg) {
    elMockNotice.classList.add("hidden");
    elMockNotice.textContent = "";
    return;
  }
  elMockNotice.textContent = msg;
  elMockNotice.classList.remove("hidden");
}

function applyStaticI18n() {
  const tr = t();
  document.documentElement.lang = state.lang;
  document.title = tr.pageTitle;
  document.getElementById("headerTitle").textContent = tr.headerTitle;
  elSubjectBar.setAttribute("aria-label", tr.subjectAria);
  document.getElementById("langSwitch").setAttribute("aria-label", tr.langAria);
  document.getElementById("lblModePractice").textContent = tr.modePractice;
  document.getElementById("lblModeExam").textContent = tr.modeExam;
  document.getElementById("lblShuffleQ").textContent = tr.shuffleQ;
  document.getElementById("lblShuffleOpt").textContent = tr.shuffleOpt;
  document.getElementById("lblKbdOpts").textContent = tr.kbdOpts;
  document.getElementById("kbdOpts").checked = state.kbdOpts;
  document.getElementById("lblSheetBtn").textContent = tr.sheetBtn;
  document.getElementById("lblMockBtn").textContent = tr.mockBtn;
  document.getElementById("btnReset").textContent = tr.reset;
  document.getElementById("btnFinish").textContent = tr.finish;
  document.getElementById("lblStatProg").textContent = tr.statProg;
  document.getElementById("lblStatOk").textContent = tr.statOk;
  document.getElementById("lblStatBad").textContent = tr.statBad;
  document.getElementById("lblStatAcc").textContent = tr.statAcc;
  document.getElementById("lblMockSetupTitle").textContent = tr.mockSetupTitle;
  document.getElementById("lblMockCustomQ").textContent = tr.mockCustomQ;
  document.getElementById("lblMockCustomM").textContent = tr.mockCustomM;
  document.getElementById("btnResetMockPool").textContent = tr.mockResetPool;
  document.getElementById("btnMockCancel").textContent = tr.mockCancel;
  document.getElementById("btnStartMock").textContent = tr.mockStart;
  document.getElementById("mockBarTitle").textContent = tr.mockBarTitle;
  document.getElementById("btnMockExit").textContent = tr.mockExit;
  document.getElementById("btnMockSubmit").textContent = tr.mockSubmit;
  document.getElementById("csTitle").textContent = tr.csTitle;
  document.getElementById("csSub").textContent = tr.csSub;
  elCsSearch.placeholder = tr.csSearchPlaceholder;
  elNav.title = tr.navTitle;
  const srcLabel = state.dataSource === "api" ? tr.sourceApi : tr.sourceStatic;
  const srcBadge = `<span class="data-source-pill ${state.dataSource === "api" ? "api" : ""}">${escapeHtml(srcLabel)}</span>`;
  document.getElementById("footerText").innerHTML = tr.footer(srcBadge);
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  updateMockPoolInfo();
}

function setLanguage(lang) {
  const next = lang === "vi" ? "vi" : "en";
  if (state.lang === next) return;
  state.lang = next;
  try { localStorage.setItem("tel_quiz_lang", next); } catch {}
  applyStaticI18n();
  buildSubjectBar();
  buildPills();
  render();
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((v, i) => v === sb[i]);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSubjectBar() {
  const tr = t();
  elSubjectBar.innerHTML = "";
  SUBJECTS.forEach(subj => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `subject-btn ${state.subject === subj.id ? "active" : ""}`;
    b.disabled = state.mock.active;
    b.innerHTML = `
      <div>
        <div>${escapeHtml(locText(subj.name))}</div>
        <div class="subject-meta">${escapeHtml(locText(subj.meta))}</div>
      </div>
      <span class="subject-count">${escapeHtml(tr.qCount(subj.questions.length))}</span>
    `;
    b.onclick = () => {
      if (state.mock.active || state.subject === subj.id) return;
      if (!state.isCustomDeck) state.positions[viewKey()] = state.cur;
      state.subject = subj.id;
      const saved = state.lastFilter[subj.id];
      const validFilter = saved === "all" || saved === "flagged" || saved === "bookmarked" || subj.chapters.some(c => c.id === saved);
      state.filter = validFilter ? saved : "all";
      state.showHint = false;
      buildSubjectBar();
      buildPills();
      buildDeck(null, { preserveCur: true });
      updateMockPoolInfo();
      saveProgress();
      render();
    };
    elSubjectBar.appendChild(b);
  });
  const cur = activeSubject();
  if (cur) {
    const flagged = cur.questions.filter(q => q.flag).length;
    elSubtitle.textContent = tr.subtitle(locText(cur.name), cur.questions.length, flagged);
  }
}

function buildPills() {
  const tr = t();
  const qs = activeQuestions();
  const chs = activeChapters();
  const flaggedCount = qs.filter(q => q.flag).length;
  const bmCount = qs.filter(q => state.bookmarks.has(qKey(q))).length;
  const items = [
    { id: "all", label: tr.all(qs.length) },
    { id: "flagged", label: tr.flagged(flaggedCount), cls: "flag-pill" },
    { id: "bookmarked", label: tr.bookmarked(bmCount), cls: "bm-pill" },
    ...chs.map(c => ({ id: c.id, label: `${locText(c.title)} (${c.count})` }))
  ];
  elPills.innerHTML = "";
  items.forEach(it => {
    const b = document.createElement("button");
    b.className = `pill ${it.cls || ""} ${state.filter === it.id ? "active" : ""}`;
    b.textContent = it.label;
    b.onclick = () => {
      if (state.filter === it.id && !state.finished && !state.isCustomDeck) return;
      if (!state.isCustomDeck) state.positions[viewKey()] = state.cur;
      state.filter = it.id;
      state.lastFilter[state.subject] = it.id;
      state.showHint = false;
      buildDeck(null, { preserveCur: true });
      saveProgress();
      buildPills();
      render();
    };
    elPills.appendChild(b);
  });
}

function optionPinTier(opt) {
  const en = (opt && opt.en ? opt.en : "").trim().toLowerCase();
  const vi = (opt && opt.vi ? opt.vi : "").trim().toLowerCase();
  if (/^both of the above\b/.test(en) || /^both\s+\{\{opt:\d+\}\}\s+and\s+\{\{opt:\d+\}\}/.test(en) || /^cả hai (?:đáp|phương) án trên/.test(vi)) {
    return 1;
  }
  if (/^all of the above\b/.test(en) || /^tất cả các (?:đáp|phương) án trên/.test(vi)) {
    return 2;
  }
  if (/^none of the above\b/.test(en) || /^không có (?:đáp|phương) án nào/.test(vi)) {
    return 3;
  }
  return 0;
}

function shuffleOptionOrder(q) {
  const tiers = [[], [], [], []];
  q.opts.forEach((opt, i) => {
    tiers[optionPinTier(opt)].push(i);
  });
  return [...shuffle(tiers[0]), ...tiers[1], ...tiers[2], ...tiers[3]];
}

function buildDeck(customIndices = null, { resetProgress = false, preserveCur = false } = {}) {
  const qs = activeQuestions();
  let idxs;
  if (customIndices) {
    idxs = customIndices;
  } else {
    idxs = qs.map((q, i) => ({ q, i }))
      .filter(({ q }) => {
        if (state.filter === "all") return true;
        if (state.filter === "flagged") return Boolean(q.flag);
        if (state.filter === "bookmarked") return state.bookmarks.has(qKey(q));
        return q.ch === state.filter;
      })
      .map(({ i }) => i);
  }
  state.isCustomDeck = Boolean(customIndices);
  if (state.shuffleQ) idxs = shuffle(idxs);
  state.deck = idxs.map(qIdx => {
    const base = qs[qIdx].opts.map((_, i) => i);
    return { qIdx, optOrder: state.shuffleOpt ? shuffleOptionOrder(qs[qIdx]) : base };
  });
  state.showHint = false;
  if (resetProgress) {
    state.deck.forEach(item => {
      const k = keyOf(item);
      delete state.picks[k];
      delete state.checked[k];
    });
    state.cur = 0;
    if (!customIndices && !state.mock.active) state.positions[viewKey()] = 0;
    saveProgress();
  } else if (preserveCur && !customIndices) {
    const savedCur = state.positions[viewKey()] || 0;
    state.cur = state.deck.length ? Math.min(savedCur, state.deck.length - 1) : 0;
  } else {
    state.cur = 0;
  }
  state.finished = false;
}

function isCorrectKey(k, q) {
  const chosen = Array.from(state.picks[k] || []);
  return arraysEqual(chosen, q.ans);
}

function recordAttempt(q, selectedSet, isCorrect, mode) {
  if (state.dataSource !== "api") return;
  fetch("/api/attempts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      subjectId: state.subject,
      ch: q.ch,
      n: q.n,
      selected: Array.from(selectedSet || []).sort((a, b) => a - b),
      isCorrect: Boolean(isCorrect),
      mode
    })
  }).catch(() => {});
}

// ================= MOCK EXAM (NON-REPEATING POOL) =================
function getUnseenIndices(subjId) {
  const subj = SUBJECTS.find(s => s.id === subjId);
  if (!subj) return { unseen: [], total: 0 };
  const usedSet = new Set(state.mockPool.used[subjId] || []);
  const unseen = [];
  subj.questions.forEach((q, idx) => {
    const k = `${subjId}-${q.ch}-${q.n}`;
    if (!usedSet.has(k)) unseen.push(idx);
  });
  return { unseen, total: subj.questions.length };
}

function updateMockPoolInfo() {
  const el = document.getElementById("mockPoolInfo");
  if (!el) return;
  const { unseen, total } = getUnseenIndices(state.subject);
  el.textContent = t().mockPoolInfo(unseen.length, total);
}

function stratifiedPick(indices, count, qs) {
  if (indices.length <= count) return shuffle(indices);
  const byCh = {};
  indices.forEach(idx => {
    const ch = qs[idx].ch;
    if (!byCh[ch]) byCh[ch] = [];
    byCh[ch].push(idx);
  });
  Object.values(byCh).forEach(arr => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  });
  const totalAvail = indices.length;
  const chs = Object.keys(byCh);
  const picked = [];
  const quotas = chs.map(ch => {
    const exact = (byCh[ch].length / totalAvail) * count;
    const base = Math.floor(exact);
    return { ch, take: base, rem: exact - base };
  });
  let sumTake = quotas.reduce((a, b) => a + b.take, 0);
  quotas.sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < quotas.length && sumTake < count; i++) {
    if (quotas[i].take < byCh[quotas[i].ch].length) {
      quotas[i].take++;
      sumTake++;
    }
  }
  const leftovers = [];
  quotas.forEach(qt => {
    const arr = byCh[qt.ch];
    picked.push(...arr.slice(0, qt.take));
    leftovers.push(...arr.slice(qt.take));
  });
  if (picked.length < count) {
    picked.push(...shuffle(leftovers).slice(0, count - picked.length));
  }
  return shuffle(picked.slice(0, count));
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function stopMockTimer() {
  if (state.mock.timerId) {
    clearInterval(state.mock.timerId);
    state.mock.timerId = null;
  }
}

function updateMockBar() {
  if (!state.mock.active) {
    elMockBar.classList.add("hidden");
    return;
  }
  elMockBar.classList.remove("hidden");
  const timerEl = document.getElementById("mockTimer");
  timerEl.textContent = formatTime(state.mock.remainingSec);
  timerEl.classList.toggle("warn", state.mock.remainingSec <= 300 && state.mock.remainingSec > 60);
  timerEl.classList.toggle("danger", state.mock.remainingSec <= 60);
  const ans = state.deck.filter(item => {
    const k = keyOf(item);
    return state.picks[k] && state.picks[k].size > 0;
  }).length;
  document.getElementById("mockMeta").textContent = t().mockMeta(ans, state.deck.length, state.mock.flags.size);
  document.getElementById("btnMockSubmit").disabled = state.mock.submitted;
}

function startMockExam(qCount, minutes) {
  const qs = activeQuestions();
  if (!qs.length) return;
  const targetN = Math.min(Math.max(1, Number(qCount) || 30), qs.length);
  const durSec = Math.max(60, Math.round((Number(minutes) || 35) * 60));
  const subjId = state.subject;

  // Save current Practice state once if not already in a mock session
  if (!state.mock.active) {
    state.mock.savedPractice = {
      filter: state.filter,
      mode: state.mode,
      deck: state.deck,
      cur: state.cur,
      picks: state.picks,
      checked: state.checked,
      isCustomDeck: state.isCustomDeck,
      finished: state.finished
    };
  }
  stopMockTimer();

  const usedSet = new Set(state.mockPool.used[subjId] || []);
  const lastSet = new Set(state.mockPool.last[subjId] || []);
  const unseenIdxs = [];
  qs.forEach((q, i) => {
    if (!usedSet.has(`${subjId}-${q.ch}-${q.n}`)) unseenIdxs.push(i);
  });

  let selectedIdxs = [];
  let rolledOver = false;
  if (unseenIdxs.length >= targetN) {
    selectedIdxs = stratifiedPick(unseenIdxs, targetN, qs);
    const chosenKeys = selectedIdxs.map(i => `${subjId}-${qs[i].ch}-${qs[i].n}`);
    state.mockPool.used[subjId] = [...usedSet, ...chosenKeys];
    state.mockPool.last[subjId] = chosenKeys;
  } else {
    // Exhausted unseen pool: take all remaining unseen, reset cycle, top up excluding previous mock
    rolledOver = true;
    selectedIdxs = [...unseenIdxs];
    const pickedSet = new Set(selectedIdxs);
    const eligible = [];
    qs.forEach((q, i) => {
      const k = `${subjId}-${q.ch}-${q.n}`;
      if (!pickedSet.has(i) && !lastSet.has(k)) eligible.push(i);
    });
    const need = targetN - selectedIdxs.length;
    const topUp = stratifiedPick(eligible, Math.min(need, eligible.length), qs);
    selectedIdxs = shuffle([...selectedIdxs, ...topUp]);
    const chosenKeys = selectedIdxs.map(i => `${subjId}-${qs[i].ch}-${qs[i].n}`);
    state.mockPool.used[subjId] = chosenKeys;
    state.mockPool.last[subjId] = chosenKeys;
  }
  saveMockPool();

  state.mock.active = true;
  state.mock.submitted = false;
  state.mock.qCount = selectedIdxs.length;
  state.mock.durationSec = durSec;
  state.mock.remainingSec = durSec;
  state.mock.elapsedSec = 0;
  state.mock.flags = new Set();

  state.mode = "exam";
  state.picks = {};
  state.checked = {};
  state.finished = false;
  state.isCustomDeck = true;
  state.cur = 0;
  state.showHint = false;
  state.deck = selectedIdxs.map(qIdx => {
    const base = qs[qIdx].opts.map((_, i) => i);
    return { qIdx, optOrder: state.shuffleOpt ? shuffleOptionOrder(qs[qIdx]) : base };
  });

  elMockSetup.classList.add("hidden");
  elControls.classList.add("hidden");
  showNotice(rolledOver ? t().mockRolloverNotice : "");
  buildSubjectBar();
  updateMockPoolInfo();

  state.mock.timerId = setInterval(() => {
    if (!state.mock.active || state.mock.submitted) {
      stopMockTimer();
      return;
    }
    state.mock.remainingSec = Math.max(0, state.mock.remainingSec - 1);
    state.mock.elapsedSec++;
    updateMockBar();
    if (state.mock.remainingSec === 0) {
      submitMockExam();
    }
  }, 1000);

  render();
}

function submitMockExam() {
  if (!state.mock.active) return;
  stopMockTimer();
  state.mock.submitted = true;
  const qs = activeQuestions();
  state.deck.forEach(item => {
    const k = keyOf(item);
    state.checked[k] = true;
    const q = qs[item.qIdx];
    recordAttempt(q, state.picks[k], isCorrectKey(k, q), "exam");
  });
  state.finished = true;
  render();
}

function exitMockExam() {
  stopMockTimer();
  const saved = state.mock.savedPractice;
  state.mock.active = false;
  state.mock.submitted = false;
  state.mock.flags = new Set();
  state.mock.savedPractice = null;
  if (saved) {
    state.filter = saved.filter;
    state.mode = saved.mode;
    state.deck = saved.deck;
    state.cur = saved.cur;
    state.picks = saved.picks;
    state.checked = saved.checked;
    state.isCustomDeck = saved.isCustomDeck;
    state.finished = saved.finished;
    const modeRadio = document.querySelector(`input[name="mode"][value="${state.mode}"]`);
    if (modeRadio) modeRadio.checked = true;
  }
  elControls.classList.remove("hidden");
  elMockBar.classList.add("hidden");
  showNotice("");
  buildSubjectBar();
  buildPills();
  updateMockPoolInfo();
  render();
}

// ================= STATS & NAV =================
function updateStats() {
  const total = state.deck.length;
  let answered = 0, ok = 0, bad = 0;
  const qs = activeQuestions();
  state.deck.forEach(item => {
    const k = keyOf(item);
    const q = qs[item.qIdx];
    const hasPick = state.picks[k] && state.picks[k].size > 0;
    if (hasPick) answered++;
    if (state.checked[k]) {
      if (isCorrectKey(k, q)) ok++; else bad++;
    }
  });
  document.getElementById("statProg").textContent = `${answered} / ${total}`;
  document.getElementById("statOk").textContent = ok;
  document.getElementById("statBad").textContent = bad;
  document.getElementById("statAcc").textContent = (ok + bad) > 0 ? `${Math.round(ok * 100 / (ok + bad))}%` : "–";
  const pct = total ? (answered * 100 / total) : 0;
  document.getElementById("progressFill").style.width = `${pct}%`;
  if (state.mock.active) updateMockBar();
}

function renderNav() {
  const qs = activeQuestions();
  const unit = locText(activeSubject()?.unit || "Ch");
  elNav.innerHTML = "";
  state.deck.forEach((item, i) => {
    const k = keyOf(item);
    const q = qs[item.qIdx];
    const b = document.createElement("button");
    b.className = "nav-dot";
    if (i === state.cur && !state.finished) b.classList.add("current");
    if (state.checked[k]) {
      b.classList.add(isCorrectKey(k, q) ? "ok" : "bad");
    } else if (state.picks[k] && state.picks[k].size > 0) {
      b.classList.add("answered");
    }
    if (state.mock.active ? state.mock.flags.has(k) : state.bookmarks.has(k)) {
      b.classList.add("flagged-dot");
    }
    b.textContent = i + 1;
    b.title = `${unit} ${q.ch} Q${q.n}`;
    b.onclick = () => { state.finished = false; setCur(i); render(); };
    elNav.appendChild(b);
  });
}

// ================= CHEAT SHEET (STRICT UNANSWERED LOCK) =================
function renderCheatSheet(autoScroll = false) {
  if (!state.sheetOpen) return;
  const tr = t();
  const cards = Array.isArray(window.CHEATSHEET_ICE) ? window.CHEATSHEET_ICE : [];
  const query = state.csQuery.trim().toLowerCase();
  elCsClear.classList.toggle("hidden", !query);

  const hasDeck = !state.finished && state.deck.length > 0;
  const curItem = hasDeck ? state.deck[state.cur] : null;
  const curQ = curItem ? activeQuestions()[curItem.qIdx] : null;
  const curKey = curItem ? keyOf(curItem) : null;
  const isLocked = curKey ? Boolean(state.checked[curKey]) : state.finished;

  // Manual search is always allowed (per user choice A3)
  if (query) {
    const hits = cards.filter(c => {
      const hay = [
        c.section,
        c.title.en,
        c.title.vi,
        c.memoryHook.en,
        c.memoryHook.vi,
        ...(c.keywords || [])
      ].join(" ").toLowerCase();
      return hay.includes(query);
    });
    if (!hits.length) {
      elSheetBody.innerHTML = `<div class="cs-empty">${escapeHtml(tr.csNoResults)}</div>`;
      return;
    }
    elSheetBody.innerHTML = hits.map(c => cheatCardHtml(c, false, tr)).join("");
    renderMath(elSheetBody);
    return;
  }

  // Empty search on an unanswered question -> keep cheat sheet hidden/locked!
  if (!isLocked) {
    elSheetBody.innerHTML = `
      <div class="cs-locked">
        <div class="cs-locked-icon">🔒</div>
        <div style="font-weight:700; color:var(--text); margin-bottom:6px;">${escapeHtml(tr.csLockedTitle)}</div>
        <div>${escapeHtml(tr.csLockedMsg)}</div>
      </div>`;
    return;
  }

  if (state.subject !== "ice") {
    elSheetBody.innerHTML = `<div class="cs-empty">${escapeHtml(tr.csCnNotice)}</div>`;
    return;
  }

  const relatedIds = curQ && typeof window.getRelatedFormulas === "function"
    ? window.getRelatedFormulas(state.subject, curQ)
    : [];
  const relSet = new Set(relatedIds);

  elSheetBody.innerHTML = cards.map(c => cheatCardHtml(c, relSet.has(c.id), tr)).join("");
  renderMath(elSheetBody);

  if (autoScroll && relatedIds.length) {
    const first = elSheetBody.querySelector(`.cs-card[data-cs-id="${relatedIds[0]}"]`);
    if (first) {
      requestAnimationFrame(() => {
        first.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }
}

function cheatCardHtml(c, isRelated, tr) {
  return `
    <div class="cs-card ${isRelated ? "related" : ""}" data-cs-id="${escapeHtml(c.id)}">
      <div class="cs-card-head">
        <span class="cs-sec">${escapeHtml(c.section)}</span>
        ${isRelated ? `<span class="cs-rel-badge">${escapeHtml(tr.csRelatedBadge)}</span>` : ""}
      </div>
      <div class="cs-card-title">${escapeHtml(locText(c.title))}</div>
      <div class="cs-formula">${escapeHtml(c.formula)}</div>
      <div class="cs-hook">${escapeHtml(locText(c.memoryHook))}</div>
    </div>`;
}

// ================= QUESTION RENDER =================
function renderExplanationHtml(q, right, ansLetters, optOrder, tr) {
  const rule = q.exp && q.exp.rule ? resolveOptTokens(locText(q.exp.rule), optOrder) : "";
  const wrong = q.exp && q.exp.wrong ? resolveOptTokens(locText(q.exp.wrong), optOrder) : "";
  const note = q.exp && q.exp.note ? resolveOptTokens(locText(q.exp.note), optOrder) : "";
  const hasMultipleSections = [rule, wrong, note].filter(Boolean).length > 1;

  const sections = [];
  if (rule) {
    sections.push(`
      <div class="exp-section">
        ${hasMultipleSections ? `<div class="exp-label">${escapeHtml(tr.expRuleLabel)}</div>` : ""}
        <div class="exp-body">${escapeHtml(rule)}</div>
      </div>`);
  }
  if (wrong) {
    sections.push(`
      <div class="exp-section exp-wrong">
        <div class="exp-label">${escapeHtml(tr.expWrongLabel)}</div>
        <div class="exp-body">${escapeHtml(wrong)}</div>
      </div>`);
  }
  if (note) {
    sections.push(`
      <div class="exp-section exp-note">
        <div class="exp-label">${escapeHtml(tr.expNoteLabel)}</div>
        <div class="exp-body">${escapeHtml(note)}</div>
      </div>`);
  }

  return `
    <div class="exp-box ${right ? "ok" : "bad"}">
      <div class="exp-title">${right ? tr.correctTitle : tr.wrongTitle} &nbsp;·&nbsp; ${escapeHtml(tr.answerLabel)}: ${ansLetters}</div>
      ${sections.join("")}
    </div>`;
}

function getHintForQuestion(q) {
  if (state.subject !== "ice" || typeof window.getRelatedFormulas !== "function" || !Array.isArray(window.CHEATSHEET_ICE)) {
    return null;
  }
  const ids = window.getRelatedFormulas(state.subject, q);
  if (!ids.length) return null;
  return window.CHEATSHEET_ICE.find(c => c.id === ids[0]) || null;
}

function toggleBookmarkOrFlag() {
  if (state.finished || !state.deck.length) return;
  const k = keyOf(state.deck[state.cur]);
  if (state.mock.active) {
    if (state.mock.flags.has(k)) state.mock.flags.delete(k);
    else state.mock.flags.add(k);
    updateMockBar();
  } else {
    if (state.bookmarks.has(k)) state.bookmarks.delete(k);
    else state.bookmarks.add(k);
    saveBookmarks();
    buildPills();
  }
  renderQuestion();
  renderNav();
}

function renderQuestion() {
  const tr = t();
  if (!state.deck.length) {
    elCard.innerHTML = `<p>${escapeHtml(tr.noMatch)}</p>`;
    return;
  }
  const item = state.deck[state.cur];
  const q = activeQuestions()[item.qIdx];
  const unit = locText(activeSubject().unit);
  const k = keyOf(item);
  if (!state.picks[k]) state.picks[k] = new Set();
  const picked = state.picks[k];
  const locked = Boolean(state.checked[k]);
  const isSingle = q.type === "single";
  const isMarked = state.mock.active ? state.mock.flags.has(k) : state.bookmarks.has(k);
  const hintCard = !state.mock.active && !locked ? getHintForQuestion(q) : null;

  const flagBadge = q.flag === "corrected"
    ? `<span class="badge badge-corrected">${escapeHtml(tr.flagCorrected)}</span>`
    : q.flag === "typo"
      ? `<span class="badge badge-typo">${escapeHtml(tr.flagTypo)}</span>`
      : "";

  const hintHtml = state.showHint && hintCard
    ? `<div class="hint-box">
         <div class="hint-label">💡 ${escapeHtml(tr.hintTitle)} — ${escapeHtml(hintCard.section)}</div>
         <div><strong>${escapeHtml(locText(hintCard.title))}:</strong> ${escapeHtml(locText(hintCard.memoryHook))}</div>
       </div>`
    : "";

  const optsHtml = item.optOrder.map((origIdx, dispIdx) => {
    const isSel = picked.has(origIdx);
    const isAns = q.ans.includes(origIdx);
    let cls = `opt ${isSingle ? "single" : "multi"}`;
    if (locked) {
      cls += " locked";
      if (isSel && isAns) cls += " correct";
      else if (isSel && !isAns) cls += " wrong";
      else if (!isSel && isAns) cls += " missed";
    } else if (isSel) {
      cls += " selected";
    }
    return `
      <button type="button" class="${cls}" data-orig="${origIdx}" ${locked ? "disabled" : ""}>
        <span class="opt-marker">${LETTERS[dispIdx]}</span>
        <span class="opt-text">${escapeHtml(resolveOptTokens(locText(q.opts[origIdx]), item.optOrder))}</span>
      </button>`;
  }).join("");

  let expHtml = "";
  if (locked) {
    const right = isCorrectKey(k, q);
    const ansLetters = item.optOrder
      .map((orig, disp) => q.ans.includes(orig) ? LETTERS[disp] : null)
      .filter(Boolean).join(", ");
    expHtml = renderExplanationHtml(q, right, ansLetters, item.optOrder, tr);
  }

  const canCheck = !locked && picked.size > 0 && state.mode === "practice" && !state.mock.active;
  const markLabel = state.mock.active
    ? (isMarked ? tr.reviewFlaggedBtn : tr.reviewFlagBtn)
    : (isMarked ? tr.bookmarkedBtn : tr.bookmarkBtn);

  elCard.innerHTML = `
    <div class="q-meta">
      <div class="q-meta-left">
        <span class="q-num">${escapeHtml(tr.qOf(state.cur + 1, state.deck.length))}</span>
        <span class="badge badge-info">${escapeHtml(unit)} ${q.ch} · Q${q.n}</span>
        <span class="badge ${isSingle ? "badge-info" : "badge-multi"}">${escapeHtml(isSingle ? tr.single : tr.multi)}</span>
        ${flagBadge}
      </div>
      <div class="q-meta-right">
        ${hintCard ? `<button type="button" class="btn btn-icon ${state.showHint ? "active" : ""}" id="btnHint" title="H">💡 ${escapeHtml(tr.hintBtn)}</button>` : ""}
        <button type="button" class="btn btn-icon ${isMarked ? (state.mock.active ? "active" : "bookmarked") : ""}" id="btnMark" title="R">⚑ ${escapeHtml(markLabel)}</button>
      </div>
    </div>
    <h2 class="q-text">${escapeHtml(locText(q.q))}</h2>
    ${hintHtml}
    <div class="options">${optsHtml}</div>
    ${expHtml}
    <div class="actions">
      <div class="actions-group">
        <button class="btn" id="btnPrev" ${state.cur === 0 ? "disabled" : ""}>${escapeHtml(tr.prev)}</button>
        <button class="btn" id="btnNext" ${state.cur === state.deck.length - 1 ? "disabled" : ""}>${escapeHtml(tr.next)}</button>
      </div>
      <div class="actions-group">
        ${state.mode === "practice" && !state.mock.active && !locked
          ? `<button class="btn btn-primary" id="btnCheck" ${canCheck ? "" : "disabled"}>${escapeHtml(tr.checkAnswer)}</button>`
          : ""}
        ${locked && state.mode === "practice" && !state.mock.active && state.cur < state.deck.length - 1
          ? `<button class="btn btn-primary" id="btnNextGo">${escapeHtml(tr.nextQuestion)}</button>`
          : ""}
      </div>
    </div>
  `;
  renderMath(elCard);

  const btnHint = document.getElementById("btnHint");
  if (btnHint) {
    btnHint.onclick = () => {
      state.showHint = !state.showHint;
      renderQuestion();
    };
  }
  const btnMark = document.getElementById("btnMark");
  if (btnMark) btnMark.onclick = () => toggleBookmarkOrFlag();

  elCard.querySelectorAll(".opt").forEach(btn => {
    btn.onclick = () => {
      if (locked) return;
      const orig = Number(btn.dataset.orig);
      if (isSingle) {
        picked.clear();
        picked.add(orig);
      } else {
        if (picked.has(orig)) picked.delete(orig);
        else picked.add(orig);
      }
      saveProgress();
      renderQuestion();
      updateStats();
      renderNav();
    };
  });

  const prev = document.getElementById("btnPrev");
  const next = document.getElementById("btnNext");
  const check = document.getElementById("btnCheck");
  const nextGo = document.getElementById("btnNextGo");
  if (prev) prev.onclick = () => { setCur(state.cur - 1); render(); };
  if (next) next.onclick = () => { setCur(state.cur + 1); render(); };
  if (nextGo) nextGo.onclick = () => { setCur(state.cur + 1); render(); };
  if (check) {
    check.onclick = () => {
      state.checked[k] = true;
      state.showHint = false;
      saveProgress();
      recordAttempt(q, state.picks[k], isCorrectKey(k, q), "practice");
      render();
    };
  }
}

function renderSummary() {
  const tr = t();
  let ok = 0;
  const missedIdxs = [];
  const byCh = {};
  const qs = activeQuestions();
  const chs = activeChapters();
  const unit = locText(activeSubject().unit);
  state.deck.forEach(item => {
    const q = qs[item.qIdx];
    const k = keyOf(item);
    state.checked[k] = true;
    if (!byCh[q.ch]) byCh[q.ch] = { ok: 0, total: 0 };
    byCh[q.ch].total++;
    if (isCorrectKey(k, q)) {
      ok++;
      byCh[q.ch].ok++;
    } else {
      missedIdxs.push(item.qIdx);
    }
  });
  const total = state.deck.length;
  const pct = total ? Math.round(ok * 100 / total) : 0;
  const chRows = Object.keys(byCh).sort((a, b) => Number(a) - Number(b)).map(ch => {
    const c = chs.find(x => x.id === Number(ch));
    const d = byCh[ch];
    return `<div class="ch-row"><span>${escapeHtml(c ? locText(c.title) : unit + " " + ch)}</span><b>${d.ok} / ${d.total}</b></div>`;
  }).join("");

  const isMock = state.mock.active;
  const timeHtml = isMock
    ? `<div class="summary-sub" style="margin-top:-12px;">${tr.summaryTime(formatTime(state.mock.elapsedSec))}</div>`
    : "";

  elSummary.innerHTML = `
    <div class="stat-label">${escapeHtml(isMock ? tr.mockComplete : tr.quizComplete)}</div>
    <div class="summary-score">${pct}%</div>
    <div class="summary-sub">${tr.summarySub(ok, total)}</div>
    ${timeHtml}
    <div class="actions-group" style="justify-content:center;">
      <button class="btn" id="btnReviewAll">${escapeHtml(tr.reviewAll)}</button>
      ${missedIdxs.length ? `<button class="btn btn-primary" id="btnRetryMissed">${escapeHtml(tr.retryMissed(missedIdxs.length))}</button>` : ""}
      ${isMock
        ? `<button class="btn btn-primary" id="btnNextMock">${escapeHtml(tr.nextMockBtn)}</button>
           <button class="btn" id="btnExitMockSum">${escapeHtml(tr.mockExit)}</button>`
        : `<button class="btn" id="btnRestart">${escapeHtml(tr.restartSet)}</button>`}
    </div>
    <div class="chapter-breakdown">${chRows}</div>
  `;
  document.getElementById("btnReviewAll").onclick = () => { state.finished = false; setCur(0); render(); };
  const retry = document.getElementById("btnRetryMissed");
  if (retry) {
    retry.onclick = () => {
      if (isMock) exitMockExam();
      buildDeck(missedIdxs, { resetProgress: true });
      render();
    };
  }
  const restart = document.getElementById("btnRestart");
  if (restart) restart.onclick = () => { buildDeck(null, { resetProgress: true }); render(); };
  const nextMock = document.getElementById("btnNextMock");
  if (nextMock) nextMock.onclick = () => startMockExam(state.mock.qCount, Math.round(state.mock.durationSec / 60));
  const exitSum = document.getElementById("btnExitMockSum");
  if (exitSum) exitSum.onclick = () => exitMockExam();
}

function render() {
  updateStats();
  renderNav();
  if (state.finished) {
    elCard.classList.add("hidden");
    elSummary.classList.remove("hidden");
    renderSummary();
  } else {
    elSummary.classList.add("hidden");
    elCard.classList.remove("hidden");
    renderQuestion();
  }
  if (state.sheetOpen) renderCheatSheet(true);
}

async function initData() {
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 800);
      const health = await fetch("/api/health", { signal: controller.signal });
      clearTimeout(timer);
      if (health.ok) {
        const sRes = await fetch("/api/subjects");
        if (sRes.ok) {
          const { subjects } = await sRes.json();
          const loaded = [];
          for (const s of subjects) {
            const qRes = await fetch(`/api/subjects/${encodeURIComponent(s.id)}/questions`);
            if (!qRes.ok) throw new Error(`Failed to fetch questions for ${s.id}`);
            const { questions } = await qRes.json();
            loaded.push({ ...s, questions });
          }
          SUBJECTS = loaded;
          state.dataSource = "api";
          return;
        }
      }
    } catch {
      // Static fallback
    }
  }
  if (window.QUIZ_DATA && Array.isArray(window.QUIZ_DATA.subjects)) {
    SUBJECTS = window.QUIZ_DATA.subjects;
    state.dataSource = "static";
  } else {
    throw new Error("No quiz data available (neither SQLite API nor data/qbank.bundle.js).");
  }
}

function selectOptionByDisplayIdx(dispIdx) {
  if (state.finished || !state.deck.length) return;
  const item = state.deck[state.cur];
  const k = keyOf(item);
  if (state.checked[k]) return;
  if (dispIdx < 0 || dispIdx >= item.optOrder.length) return;
  const q = activeQuestions()[item.qIdx];
  if (!state.picks[k]) state.picks[k] = new Set();
  const picked = state.picks[k];
  const origIdx = item.optOrder[dispIdx];
  if (q.type === "single") {
    picked.clear();
    picked.add(origIdx);
  } else {
    if (picked.has(origIdx)) picked.delete(origIdx);
    else picked.add(origIdx);
  }
  saveProgress();
  renderQuestion();
  updateStats();
  renderNav();
}

function bindControls() {
  document.getElementById("themeToggle").onclick = () => toggleTheme();

  document.querySelectorAll('input[name="mode"]').forEach(r => {
    r.onchange = () => { state.mode = r.value; r.blur(); render(); };
  });
  document.getElementById("shuffleQ").onchange = e => {
    state.shuffleQ = e.target.checked;
    e.target.blur();
    buildDeck(null, { preserveCur: false });
    render();
  };
  document.getElementById("shuffleOpt").onchange = e => {
    state.shuffleOpt = e.target.checked;
    e.target.blur();
    const qs = activeQuestions();
    state.deck = state.deck.map(item => {
      const base = qs[item.qIdx].opts.map((_, i) => i);
      return { qIdx: item.qIdx, optOrder: state.shuffleOpt ? shuffleOptionOrder(qs[item.qIdx]) : base };
    });
    render();
  };
  document.getElementById("kbdOpts").onchange = e => {
    state.kbdOpts = e.target.checked;
    e.target.blur();
    try { localStorage.setItem(KBD_OPTS_STORAGE_KEY, state.kbdOpts ? "1" : "0"); } catch {}
  };
  document.getElementById("btnReset").onclick = () => { buildDeck(null, { resetProgress: true }); render(); };
  document.getElementById("btnFinish").onclick = () => {
    state.deck.forEach(item => { state.checked[keyOf(item)] = true; });
    saveProgress();
    state.finished = true;
    render();
  };
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.onclick = () => setLanguage(btn.dataset.lang);
  });

  // Cheat sheet controls
  document.getElementById("btnToggleSheet").onclick = () => setSheetOpen(!state.sheetOpen);
  document.getElementById("btnCloseSheet").onclick = () => setSheetOpen(false);
  elBackdrop.onclick = () => setSheetOpen(false);
  elCsSearch.oninput = () => {
    state.csQuery = elCsSearch.value;
    renderCheatSheet(false);
  };
  elCsClear.onclick = () => {
    state.csQuery = "";
    elCsSearch.value = "";
    renderCheatSheet(true);
    elCsSearch.focus();
  };

  // Mock Exam setup controls
  document.getElementById("btnMockSetup").onclick = () => {
    updateMockPoolInfo();
    elMockSetup.classList.toggle("hidden");
  };
  document.getElementById("btnMockCancel").onclick = () => elMockSetup.classList.add("hidden");
  document.querySelectorAll("#mockPresets .pill").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll("#mockPresets .pill").forEach(x => x.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("mockCustomQ").value = btn.dataset.q;
      document.getElementById("mockCustomM").value = btn.dataset.m;
    };
  });
  document.getElementById("btnResetMockPool").onclick = () => {
    state.mockPool.used[state.subject] = [];
    state.mockPool.last[state.subject] = [];
    saveMockPool();
    updateMockPoolInfo();
    showNotice(t().mockEmptyPoolNotice);
  };
  document.getElementById("btnStartMock").onclick = () => {
    const qN = Number(document.getElementById("mockCustomQ").value) || 30;
    const mins = Number(document.getElementById("mockCustomM").value) || 35;
    startMockExam(qN, mins);
  };
  document.getElementById("btnMockSubmit").onclick = () => submitMockExam();
  document.getElementById("btnMockExit").onclick = () => exitMockExam();

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    // Ctrl+K opens Cheat Sheet & focuses Search
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setSheetOpen(true);
      requestAnimationFrame(() => elCsSearch.focus());
      return;
    }

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const inTextField = tag === "textarea" || tag === "select" ||
      (tag === "input" && e.target.type !== "radio" && e.target.type !== "checkbox") ||
      (e.target && e.target.isContentEditable);

    if (e.key === "Escape") {
      if (inTextField) { e.target.blur(); return; }
      if (state.sheetOpen) { setSheetOpen(false); return; }
    }
    if (inTextField || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "/") {
      e.preventDefault();
      setSheetOpen(true);
      requestAnimationFrame(() => elCsSearch.focus());
      return;
    }
    if (e.key.length === 1) {
      const low = e.key.toLowerCase();
      if (low === "t") { e.preventDefault(); toggleTheme(); return; }
      if (low === "m") { e.preventDefault(); setSheetOpen(!state.sheetOpen); return; }
    }

    if (state.finished || !state.deck.length) return;

    if (e.key === "ArrowLeft" && state.cur > 0) {
      e.preventDefault();
      setCur(state.cur - 1); render();
      return;
    }
    if (e.key === "ArrowRight" && state.cur < state.deck.length - 1) {
      e.preventDefault();
      setCur(state.cur + 1); render();
      return;
    }
    if (e.key === "Enter" && state.mode === "practice" && !state.mock.active) {
      const k = keyOf(state.deck[state.cur]);
      const q = activeQuestions()[state.deck[state.cur].qIdx];
      if (!state.checked[k] && state.picks[k] && state.picks[k].size > 0) {
        e.preventDefault();
        state.checked[k] = true;
        state.showHint = false;
        saveProgress();
        recordAttempt(q, state.picks[k], isCorrectKey(k, q), "practice");
        render();
      } else if (state.checked[k] && state.cur < state.deck.length - 1) {
        e.preventDefault();
        setCur(state.cur + 1); render();
      }
      return;
    }

    if (e.key.length === 1) {
      const low = e.key.toLowerCase();
      if (low === "r") {
        e.preventDefault();
        toggleBookmarkOrFlag();
        return;
      }
      if (low === "h" && !state.mock.active) {
        const k = keyOf(state.deck[state.cur]);
        if (!state.checked[k]) {
          e.preventDefault();
          state.showHint = !state.showHint;
          renderQuestion();
        }
        return;
      }
      if (state.kbdOpts) {
        const letterIdx = LETTERS.indexOf(e.key.toUpperCase());
        if (letterIdx >= 0) {
          e.preventDefault();
          selectOptionByDisplayIdx(letterIdx);
          return;
        }
        const num = Number(e.key);
        if (e.key >= "1" && e.key <= "8" && Number.isInteger(num)) {
          e.preventDefault();
          selectOptionByDisplayIdx(num - 1);
        }
      }
    }
  });
}

(async function boot() {
  applyTheme();
  applySheetState();
  bindControls();
  applyStaticI18n();
  try {
    await initData();
  } catch (err) {
    elCard.innerHTML = `<p>${escapeHtml(err.message)}</p>`;
    return;
  }
  if (!SUBJECTS.some(s => s.id === state.subject) && SUBJECTS.length) {
    state.subject = SUBJECTS[0].id;
  }
  const initSubj = activeSubject();
  if (initSubj) {
    const saved = state.lastFilter[initSubj.id];
    const validFilter = saved === "all" || saved === "flagged" || saved === "bookmarked" || initSubj.chapters.some(c => c.id === saved);
    if (validFilter) state.filter = saved;
  }
  applyStaticI18n();
  buildSubjectBar();
  buildPills();
  buildDeck(null, { preserveCur: true });
  render();
})();

document.addEventListener("DOMContentLoaded", () => {
  if (!state.finished && state.deck.length) renderMath(elCard);
});
