const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

const I18N = {
  en: {
    pageTitle: "Final Review Semester 2026.1",
    headerTitle: "Final Review Semester 2026.1",
    subtitle: (name, total) => `${name} — ${total} unique verified questions`,
    subtitleMixed: (name, exam, ai) => `${name} — ${exam} exam + ${ai} AI-generated questions`,
    switchSubject: "Subject",
    searchSubjectPlaceholder: "Search subjects (e.g. Embedded, Networks, SE)...",
    noSubjectFound: "No subjects match your search.",
    aiBadge: "✦ AI Generated",
    aiShort: n => `✦ ${n} AI`,
    filterExamOnly: n => `Real Exam (${n})`,
    filterAiOnly: n => `✦ AI Generated (${n})`,
    mockOriginLabel: "Source:",
    mockOriginAll: n => `All (${n})`,
    mockOriginExam: n => `Real Exam Only (${n})`,
    mockOriginAi: n => `✦ AI Only (${n})`,
    subjectAria: "Subject switcher",
    langAria: "Language switcher",
    qCount: n => `${n} Qs`,
    all: n => `All (${n})`,
    bookmarked: n => `⚑ Bookmarked (${n})`,
    modePractice: "Practice (instant check)",
    modeExam: "Exam (grade at end)",
    shuffleQ: "Shuffle questions",
    shuffleOpt: "Shuffle options",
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
    bookmarkBtn: "Bookmark",
    bookmarkedBtn: "Bookmarked",
    reviewFlagBtn: "Flag for Review",
    reviewFlaggedBtn: "Flagged",
    diagramZoomHint: "Click diagram to zoom",
    correctTitle: "✓ Correct!",
    wrongTitle: "✗ Incorrect",
    answerLabel: "Answer",
    expRuleLabel: "Solution & Rule",
    expWrongLabel: "Why other options fail",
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
    seMcqTab: n => `📝 MCQ Quiz (${n})`,
    seWrittenTab: n => `📐 Written Diagrams Lab (${n})`,
    cnWrittenTab: n => `📐 Written Problems Lab (${n})`,
    iceWrittenTab: n => `📐 Written Exam Lab (${n})`,
    mockTabMixed: "🎲 Mixed from Chapters",
    mockTabExams: n => `📋 Past Exam Papers (${n})`,
    mockExamSetMin: "Duration (min)",
    mockStartPastExam: "Start Past Exam",
    fullExamBtn: "🎓 Full SE Final (1 Case Study + 30 MCQs · 75 min)",
    fullExamTitle: "🎓 Full SE Final",
    partMcqTab: "Part 1: 30 MCQs (6.0)",
    partWrittenTab: "Part 2: Written (4.0)",
    fullExamComplete: "Full SE Final Exam Complete",
    fullExamMcqLbl: "Part 1 · MCQs",
    fullExamWrittenLbl: "Part 2 · Written Self-Grade",
    fullExamTotalLbl: "Combined Score",
    fullExamPendingNote: "Switch to Part 2 to self-grade your written diagrams against the rubric — your Combined Score updates live!",
    writtenVerifiedBadge: "✓ Lecturer Solution",
    writtenUnverifiedBadge: "⚠ Unverified Ref.",
    writtenVerifiedBanner: "Official Lecturer Solution",
    writtenUnverifiedBanner: "Reference Solution (Unverified — Not Official Lecturer Key)",
    writtenPromptTitle: "Case Study Description",
    writtenScratchLabel: "Your Scratchpad / Outline (saved locally)",
    writtenScratchPlaceholder: "Draft actors, use cases, 3-layer components, classes & relationships here before revealing the model diagram...",
    writtenScratchPlaceholderCn: "Draft delay formulas, waveforms, CRC division, subnetting, or protocol steps here before revealing the solution...",
    writtenScratchPlaceholderIce: "Draft basis vectors, Voronoi bisectors, matched filter convolution, or BER derivations here before revealing the solution...",
    writtenRevealBtn: "👁 Reveal Model Diagram & Answer",
    writtenHideBtn: "🙈 Hide Model Diagram & Answer",
    writtenLockedNote: "🔒 Model diagram & grading rubric stay locked until you submit the Full Exam.",
    writtenModelTitle: "Model Explanation",
    writtenMistakesTitle: "⚠ Common Exam Mistakes",
    writtenRubricTitle: (got, max) => `Self-Grading Rubric (${got} / ${max} pts)`,
    writtenResetChecklist: "Reset Checklist",
    writtenNextFullBtn: "Start Next Full Final (No Repeats)",
    writtenRolloverNotice: "All written case studies were used — rotated to a new cycle without repeating the previous one.",
    footer: "Shortcuts: <b>← / →</b> Nav &middot; <b>Enter</b> Check &middot; <b>R</b> Bookmark/Flag &middot; <b>T</b> Dark mode"
  },
  vi: {
    pageTitle: "Ôn tập cuối kỳ Học kỳ 2026.1",
    headerTitle: "Ôn tập cuối kỳ Học kỳ 2026.1",
    subtitle: (name, total) => `${name} — ${total} câu hỏi đã xác minh`,
    subtitleMixed: (name, exam, ai) => `${name} — ${exam} câu đề gốc + ${ai} câu AI tạo`,
    switchSubject: "Môn học",
    searchSubjectPlaceholder: "Tìm môn học (VD: Nhúng, Mạng, CNPM)...",
    noSubjectFound: "Không tìm thấy môn học phù hợp.",
    aiBadge: "✦ AI tạo",
    aiShort: n => `✦ ${n} AI`,
    filterExamOnly: n => `Đề gốc (${n})`,
    filterAiOnly: n => `✦ AI tạo (${n})`,
    mockOriginLabel: "Nguồn câu hỏi:",
    mockOriginAll: n => `Tất cả (${n})`,
    mockOriginExam: n => `Chỉ đề gốc (${n})`,
    mockOriginAi: n => `✦ Chỉ câu AI (${n})`,
    subjectAria: "Chọn môn học",
    langAria: "Chuyển đổi ngôn ngữ",
    qCount: n => `${n} câu`,
    all: n => `Tất cả (${n})`,
    bookmarked: n => `⚑ Đã đánh dấu (${n})`,
    modePractice: "Luyện tập (kiểm tra ngay)",
    modeExam: "Thi thử (chấm cuối bài)",
    shuffleQ: "Xáo trộn câu hỏi",
    shuffleOpt: "Xáo trộn đáp án",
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
    bookmarkBtn: "Đánh dấu",
    bookmarkedBtn: "Đã đánh dấu",
    reviewFlagBtn: "Cờ xem lại",
    reviewFlaggedBtn: "Đã gắn cờ",
    diagramZoomHint: "Nhấn vào hình để phóng to",
    correctTitle: "✓ Chính xác!",
    wrongTitle: "✗ Chưa đúng",
    answerLabel: "Đáp án",
    expRuleLabel: "Giải thích & Quy tắc",
    expWrongLabel: "Vì sao các đáp án khác sai",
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
    seMcqTab: n => `📝 Trắc nghiệm (${n})`,
    seWrittenTab: n => `📐 Phòng lab Sơ đồ tự luận (${n})`,
    cnWrittenTab: n => `📐 Phòng lab Bài tập tự luận (${n})`,
    iceWrittenTab: n => `📐 Phòng lab Tự luận (${n})`,
    mockTabMixed: "🎲 Trộn từ các chương",
    mockTabExams: n => `📋 Đề thi cũ gốc (${n})`,
    mockExamSetMin: "Thời gian (phút)",
    mockStartPastExam: "Bắt đầu đề thi",
    fullExamBtn: "🎓 Thi thử trọn bộ CNPM (1 Tự luận + 30 Trắc nghiệm · 75 phút)",
    fullExamTitle: "🎓 Thi trọn bộ CNPM",
    partMcqTab: "Phần 1: 30 Câu TN (6.0đ)",
    partWrittenTab: "Phần 2: Tự luận (4.0đ)",
    fullExamComplete: "Hoàn thành Đề thi trọn bộ CNPM",
    fullExamMcqLbl: "Phần 1 · Trắc nghiệm",
    fullExamWrittenLbl: "Phần 2 · Tự luận (tự chấm)",
    fullExamTotalLbl: "Tổng điểm",
    fullExamPendingNote: "Chuyển sang Phần 2 để tự chấm sơ đồ theo barem — Tổng điểm / 10.00 sẽ cập nhật ngay!",
    writtenVerifiedBadge: "✓ Đáp án GV",
    writtenUnverifiedBadge: "⚠ Tham khảo",
    writtenVerifiedBanner: "Đáp án chính thức từ giảng viên",
    writtenUnverifiedBanner: "Lời giải tham khảo (CHƯA xác minh từ giảng viên)",
    writtenPromptTitle: "Mô tả bài toán (Case Study)",
    writtenScratchLabel: "Nháp / Dàn ý của bạn (tự lưu trên máy)",
    writtenScratchPlaceholder: "Phác thảo actor, use case, component 3 lớp, class & quan hệ trước khi xem đáp án mẫu...",
    writtenScratchPlaceholderCn: "Phác thảo công thức độ trễ, dạng sóng, chia CRC, chia subnet hoặc các bước giao thức trước khi xem đáp án...",
    writtenScratchPlaceholderIce: "Phác thảo véc-tơ cơ sở, đường trung trực Voronoi, tích chập lọc phối hợp hoặc biến đổi BER trước khi xem đáp án...",
    writtenRevealBtn: "👁 Hiện sơ đồ & đáp án mẫu",
    writtenHideBtn: "🙈 Ẩn sơ đồ & đáp án mẫu",
    writtenLockedNote: "🔒 Sơ đồ & barem chấm điểm được khóa cho đến khi bạn nộp bài thi.",
    writtenModelTitle: "Giải thích đáp án mẫu",
    writtenMistakesTitle: "⚠ Lỗi thường gặp khi đi thi",
    writtenRubricTitle: (got, max) => `Barem tự chấm điểm (${got} / ${max} điểm)`,
    writtenResetChecklist: "Bỏ chọn barem",
    writtenNextFullBtn: "Làm đề trọn bộ mới (không trùng)",
    writtenRolloverNotice: "Đã dùng hết các đề tự luận — bắt đầu chu kỳ mới không lặp lại đề vừa thi.",
    footer: "Phím tắt: <b>← / →</b> Chuyển &middot; <b>Enter</b> Kiểm tra &middot; <b>R</b> Đánh dấu/Cờ &middot; <b>T</b> Nền tối"
  }
};

const PROGRESS_STORAGE_KEY = "tel_quiz_progress_v1";
const WRITTEN_STORAGE_KEY = "tel_quiz_written_v1";
const WRITTEN_MOCK_POOL_KEY = "tel_quiz_written_mock_pool_v1";
const BOOKMARKS_STORAGE_KEY = "tel_quiz_bookmarks_v1";
const MOCK_POOL_STORAGE_KEY = "tel_quiz_mock_pool_v1";
const THEME_STORAGE_KEY = "tel_quiz_theme";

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
        if (v === "all" || v === "bookmarked" || v === "origin:exam" || v === "origin:ai" || (typeof v === "number" && Number.isInteger(v))) {
          lastFilter[k] = v;
        }
      }
    }
    return { picks, checked, positions, lastFilter };
  } catch {
    return empty;
  }
}

function loadWrittenState() {
  try {
    const raw = localStorage.getItem(WRITTEN_STORAGE_KEY);
    if (!raw) return { scratch: {}, checks: {} };
    const p = JSON.parse(raw);
    return {
      scratch: p && typeof p.scratch === "object" ? p.scratch : {},
      checks: p && typeof p.checks === "object" ? p.checks : {}
    };
  } catch {
    return { scratch: {}, checks: {} };
  }
}

function loadWrittenMockPool() {
  try {
    const raw = localStorage.getItem(WRITTEN_MOCK_POOL_KEY);
    if (!raw) return { used: [], last: null };
    const p = JSON.parse(raw);
    return {
      used: Array.isArray(p?.used) ? p.used : [],
      last: typeof p?.last === "string" ? p.last : null
    };
  } catch {
    return { used: [], last: null };
  }
}

const savedProgress = loadSavedProgress();
const savedWritten = loadWrittenState();

let SUBJECTS = [];

const state = {
  lang: loadSavedLang(),
  theme: loadSavedTheme(),
  dataSource: "static",
  subject: "ice",
  subjectPickerOpen: false,
  subjectSearch: "",
  seView: "mcq",        // "mcq" | "written"
  filter: "all",        // "all" | "bookmarked" | "origin:exam" | "origin:ai" | ch id
  mockOrigin: "all",    // "all" | "exam" | "ai"
  mockSetupTab: "mixed", // "mixed" | "exams"
  selectedExamSetId: null,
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
  written: {
    caseIdx: 0,
    partIdx: 0,
    caseIdxBySubj: {},
    partIdxBySubj: {},
    revealed: {},       // `${caseId}:${partId}` -> boolean
    scratch: savedWritten.scratch,
    checks: savedWritten.checks,
    mockPool: loadWrittenMockPool()
  },
  isCustomDeck: false,
  finished: false,
  mock: {
    active: false,
    isFullExam: false,
    examSetTitle: null,
    fullSection: "mcq", // "mcq" | "written"
    writtenCaseId: null,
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
const elSeModeBar = document.getElementById("seModeBar");
const elWrittenLab = document.getElementById("writtenLab");
const elStatsBar = document.getElementById("statsBar");
const elProgressTrack = document.getElementById("progressTrack");
const elMockSecTabs = document.getElementById("mockSecTabs");
const elSubtitle = document.getElementById("headerSubtitle");
const elPills = document.getElementById("chapterPills");
const elCard = document.getElementById("quizCard");
const elSummary = document.getElementById("summaryCard");
const elNav = document.getElementById("navGrid");
const elControls = document.getElementById("controlsSection");
const elMockBar = document.getElementById("mockBar");
const elMockNotice = document.getElementById("mockNotice");
const elMockSetup = document.getElementById("mockSetupPanel");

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

function qKeyForSubj(subjId, q) {
  return `${subjId}-${q.origin === "ai" ? "ai-" : ""}${q.ch}-${q.n}`;
}

function keyOf(item) {
  const q = activeQuestions()[item.qIdx];
  return qKeyForSubj(state.subject, q);
}

function qKey(q) {
  return qKeyForSubj(state.subject, q);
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
  if (!state.isCustomDeck && !state.mock.active) {
    state.positions[viewKey()] = state.cur;
  }
  saveProgress();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const btn = document.getElementById("themeToggle");
  if (btn) btn.setAttribute("aria-checked", state.theme === "dark" ? "true" : "false");
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_STORAGE_KEY, state.theme); } catch {}
  applyTheme();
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
  document.getElementById("lblMockBtn").textContent = tr.mockBtn;
  document.getElementById("btnReset").textContent = tr.reset;
  document.getElementById("btnFinish").textContent = tr.finish;
  document.getElementById("lblStatProg").textContent = tr.statProg;
  document.getElementById("lblStatOk").textContent = tr.statOk;
  document.getElementById("lblStatBad").textContent = tr.statBad;
  document.getElementById("lblStatAcc").textContent = tr.statAcc;
  document.getElementById("lblMockSetupTitle").textContent = tr.mockSetupTitle;
  document.getElementById("lblMockOrigin").textContent = tr.mockOriginLabel;
  document.getElementById("lblMockCustomQ").textContent = tr.mockCustomQ;
  document.getElementById("lblMockCustomM").textContent = tr.mockCustomM;
  document.getElementById("lblMockExamSetMin").textContent = tr.mockExamSetMin;
  document.getElementById("btnResetMockPool").textContent = tr.mockResetPool;
  document.getElementById("btnMockCancel").textContent = tr.mockCancel;
  document.getElementById("btnStartMock").textContent = tr.mockStart;
  document.getElementById("btnStartPastExam").textContent = tr.mockStartPastExam;
  document.getElementById("btnMockTabMixed").textContent = tr.mockTabMixed;
  document.getElementById("mockBarTitle").textContent = state.mock.examSetTitle
    ? `⏱ ${state.mock.examSetTitle}`
    : (state.mock.isFullExam ? tr.fullExamTitle : tr.mockBarTitle);
  document.getElementById("btnMockExit").textContent = tr.mockExit;
  document.getElementById("btnMockSubmit").textContent = tr.mockSubmit;
  const elBtnFull = document.getElementById("btnStartFullExam");
  if (elBtnFull) elBtnFull.textContent = tr.fullExamBtn;
  const elPm = document.getElementById("btnMockPartMcq");
  const elPw = document.getElementById("btnMockPartWritten");
  if (elPm) elPm.textContent = tr.partMcqTab;
  if (elPw) elPw.textContent = tr.partWrittenTab;
  const elSeM = document.getElementById("btnSeMcq");
  const elSeW = document.getElementById("btnSeWritten");
  const curSubj = activeSubject();
  if (elSeM) {
    elSeM.textContent = tr.seMcqTab(curSubj ? curSubj.questions.length : 0);
  }
  if (elSeW) {
    const wc = writtenCases(state.subject).length;
    elSeW.textContent = writtenTabLabel(state.subject, wc);
  }
  elNav.title = tr.navTitle;
  document.getElementById("footerText").innerHTML = tr.footer;
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  updateMockPoolInfo();
  updateSeChrome();
}

function writtenTabLabel(subjId, count) {
  const tr = t();
  if (subjId === "cn") return tr.cnWrittenTab(count);
  if (subjId === "ice") return tr.iceWrittenTab(count);
  return tr.seWrittenTab(count);
}

function writtenScratchPlaceholder(subjId) {
  const tr = t();
  if (subjId === "cn") return tr.writtenScratchPlaceholderCn;
  if (subjId === "ice") return tr.writtenScratchPlaceholderIce;
  return tr.writtenScratchPlaceholder;
}

function writtenCases(subjId = state.subject) {
  if (subjId === "se") {
    return (window.WRITTEN_SE_DATA && Array.isArray(window.WRITTEN_SE_DATA.caseStudies))
      ? window.WRITTEN_SE_DATA.caseStudies
      : [];
  }
  if (subjId === "cn") {
    return (window.WRITTEN_CN_DATA && Array.isArray(window.WRITTEN_CN_DATA.caseStudies))
      ? window.WRITTEN_CN_DATA.caseStudies
      : [];
  }
  if (subjId === "ice") {
    return (window.WRITTEN_ICE_DATA && Array.isArray(window.WRITTEN_ICE_DATA.caseStudies))
      ? window.WRITTEN_ICE_DATA.caseStudies
      : [];
  }
  return [];
}

function saveWrittenState() {
  try {
    localStorage.setItem(WRITTEN_STORAGE_KEY, JSON.stringify({
      scratch: state.written.scratch,
      checks: state.written.checks
    }));
  } catch {}
}

function saveWrittenMockPool() {
  try {
    localStorage.setItem(WRITTEN_MOCK_POOL_KEY, JSON.stringify(state.written.mockPool));
  } catch {}
}

function pickNextWrittenCase() {
  const cases = writtenCases();
  if (!cases.length) return { cs: null, rolledOver: false };
  const used = new Set(state.written.mockPool.used || []);
  const last = state.written.mockPool.last;
  let cands = cases.filter(c => !used.has(c.id));
  let rolledOver = false;
  if (!cands.length) {
    rolledOver = true;
    cands = cases.filter(c => c.id !== last);
    if (!cands.length) cands = [...cases];
    state.written.mockPool.used = [];
  }
  const chosen = cands[Math.floor(Math.random() * cands.length)];
  state.written.mockPool.used = [...(state.written.mockPool.used || []), chosen.id];
  state.written.mockPool.last = chosen.id;
  saveWrittenMockPool();
  return { cs: chosen, rolledOver };
}

function calcPartScore(part) {
  let got = 0;
  for (const r of (part.rubric || [])) {
    if (state.written.checks[r.id]) got += Number(r.pts) || 0;
  }
  return Math.round(got * 100) / 100;
}

function calcCaseScore(cs) {
  let got = 0;
  for (const p of (cs.parts || [])) got += calcPartScore(p);
  return Math.round(got * 100) / 100;
}

function updateSeChrome() {
  const tr = t();
  const cases = writtenCases(state.subject);
  const hasWritten = cases.length > 0;
  const isSe = state.subject === "se" && writtenCases("se").length > 0;
  elSeModeBar.classList.toggle("hidden", !hasWritten || state.mock.active);
  const elBtnFull = document.getElementById("btnStartFullExam");
  if (elBtnFull) elBtnFull.classList.toggle("hidden", !isSe);
  const btnM = document.getElementById("btnSeMcq");
  const btnW = document.getElementById("btnSeWritten");
  if (btnM) {
    const curSubj = activeSubject();
    btnM.textContent = tr.seMcqTab(curSubj ? curSubj.questions.length : 0);
    btnM.classList.toggle("active", state.seView === "mcq");
  }
  if (btnW) {
    btnW.textContent = writtenTabLabel(state.subject, cases.length);
    btnW.classList.toggle("active", state.seView === "written");
  }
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

function isValidFilterForSubject(subj, f) {
  if (!subj) return false;
  if (f === "all" || f === "bookmarked") return true;
  if (f === "origin:exam" || f === "origin:ai") return (subj.aiCount || 0) > 0;
  return subj.chapters.some(c => c.id === f);
}

function updateHeaderSubtitle(cur) {
  const tr = t();
  if (!cur) return;
  if ((cur.aiCount || 0) > 0) {
    elSubtitle.textContent = tr.subtitleMixed(locText(cur.name), cur.examCount, cur.aiCount);
  } else {
    elSubtitle.textContent = tr.subtitle(locText(cur.name), cur.questions.length);
  }
}

function selectSubject(subjId) {
  if (state.mock.active || state.subject === subjId) {
    state.subjectPickerOpen = false;
    buildSubjectBar();
    return;
  }
  if (!state.isCustomDeck) state.positions[viewKey()] = state.cur;
  state.subject = subjId;
  state.subjectPickerOpen = false;
  state.subjectSearch = "";
  if (writtenCases(subjId).length === 0) state.seView = "mcq";
  else state.seView = "mcq";
  state.mockSetupTab = "mixed";
  state.selectedExamSetId = null;
  const subj = activeSubject();
  const saved = state.lastFilter[subjId];
  state.filter = isValidFilterForSubject(subj, saved) ? saved : "all";
  if (!subj || (subj.aiCount || 0) === 0) state.mockOrigin = "all";
  buildSubjectBar();
  buildPills();
  buildDeck(null, { preserveCur: true });
  updateMockPoolInfo();
  updateSeChrome();
  saveProgress();
  render();
}

function renderSubjectList(listEl) {
  const tr = t();
  const query = state.subjectSearch.trim().toLowerCase();
  const filtered = SUBJECTS.filter(s => {
    if (!query) return true;
    const hay = [
      s.id,
      s.name?.en || "",
      s.name?.vi || "",
      s.meta?.en || "",
      s.meta?.vi || ""
    ].join(" ").toLowerCase();
    return hay.includes(query);
  });

  listEl.innerHTML = "";
  if (!filtered.length) {
    listEl.innerHTML = `<div class="subject-empty">${escapeHtml(tr.noSubjectFound)}</div>`;
    return;
  }
  filtered.forEach(subj => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `subject-option ${state.subject === subj.id ? "active" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", state.subject === subj.id ? "true" : "false");
    const aiPill = (subj.aiCount || 0) > 0
      ? `<span class="subject-option-ai">${escapeHtml(tr.aiShort(subj.aiCount))}</span>`
      : "";
    btn.innerHTML = `
      <div class="subject-option-main">
        <div class="subject-option-name">${escapeHtml(locText(subj.name))}</div>
        <div class="subject-meta">${escapeHtml(locText(subj.meta))}</div>
      </div>
      <div class="subject-option-badges">
        ${aiPill}
        <span class="subject-count">${escapeHtml(tr.qCount(subj.questions.length))}</span>
      </div>
    `;
    btn.onclick = () => selectSubject(subj.id);
    listEl.appendChild(btn);
  });
}

function buildSubjectBar() {
  const tr = t();
  const cur = activeSubject();
  elSubjectBar.innerHTML = "";
  if (!cur) return;

  const picker = document.createElement("div");
  picker.className = "subject-picker";
  picker.id = "subjectPicker";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "subject-trigger";
  trigger.id = "subjectTrigger";
  trigger.disabled = state.mock.active;
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", state.subjectPickerOpen ? "true" : "false");
  const curAiPill = (cur.aiCount || 0) > 0
    ? `<span class="subject-option-ai">${escapeHtml(tr.aiShort(cur.aiCount))}</span>`
    : "";
  trigger.innerHTML = `
    <div class="subject-trigger-info">
      <div class="subject-trigger-label">${escapeHtml(tr.switchSubject)} (${SUBJECTS.length})</div>
      <div class="subject-trigger-name">${escapeHtml(locText(cur.name))}</div>
      <div class="subject-meta">${escapeHtml(locText(cur.meta))}</div>
    </div>
    <div class="subject-trigger-right">
      ${curAiPill}
      <span class="subject-count">${escapeHtml(tr.qCount(cur.questions.length))}</span>
      <span class="subject-caret" aria-hidden="true">▾</span>
    </div>
  `;
  trigger.onclick = e => {
    e.stopPropagation();
    if (state.mock.active) return;
    state.subjectPickerOpen = !state.subjectPickerOpen;
    buildSubjectBar();
    if (state.subjectPickerOpen) {
      const inp = document.getElementById("subjectSearchInput");
      if (inp) inp.focus();
    }
  };
  picker.appendChild(trigger);

  if (state.subjectPickerOpen && !state.mock.active) {
    const dropdown = document.createElement("div");
    dropdown.className = "subject-dropdown";
    dropdown.id = "subjectDropdown";
    dropdown.onclick = e => e.stopPropagation();

    const search = document.createElement("input");
    search.type = "search";
    search.className = "subject-search";
    search.id = "subjectSearchInput";
    search.placeholder = tr.searchSubjectPlaceholder;
    search.value = state.subjectSearch;

    const listEl = document.createElement("div");
    listEl.className = "subject-list";
    listEl.setAttribute("role", "listbox");
    renderSubjectList(listEl);

    search.oninput = e => {
      state.subjectSearch = e.target.value;
      renderSubjectList(listEl);
    };

    dropdown.appendChild(search);
    dropdown.appendChild(listEl);
    picker.appendChild(dropdown);
  }

  elSubjectBar.appendChild(picker);
  updateHeaderSubtitle(cur);
}

function buildPills() {
  const tr = t();
  const subj = activeSubject();
  const qs = activeQuestions();
  const chs = activeChapters();
  const bmCount = qs.filter(q => state.bookmarks.has(qKey(q))).length;
  const items = [
    { id: "all", label: tr.all(qs.length) },
    { id: "bookmarked", label: tr.bookmarked(bmCount), cls: "bm-pill" }
  ];
  if (subj && (subj.aiCount || 0) > 0) {
    items.push({ id: "origin:exam", label: tr.filterExamOnly(subj.examCount) });
    items.push({ id: "origin:ai", label: tr.filterAiOnly(subj.aiCount), cls: "pill-ai" });
  }
  chs.forEach(c => items.push({ id: c.id, label: `${locText(c.title)} (${c.count})` }));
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
        if (state.filter === "bookmarked") return state.bookmarks.has(qKey(q));
        if (state.filter === "origin:exam") return (q.origin || "exam") === "exam";
        if (state.filter === "origin:ai") return q.origin === "ai";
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
function filterByMockOrigin(subj, originFilter) {
  if (!subj) return [];
  if (!originFilter || originFilter === "all" || (subj.aiCount || 0) === 0) {
    return subj.questions.map((q, idx) => ({ q, idx }));
  }
  return subj.questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => (q.origin || "exam") === originFilter);
}

function getUnseenIndices(subjId, originFilter = state.mockOrigin) {
  const subj = SUBJECTS.find(s => s.id === subjId);
  if (!subj) return { unseen: [], total: 0 };
  const usedSet = new Set(state.mockPool.used[subjId] || []);
  const eligible = filterByMockOrigin(subj, originFilter);
  const unseen = [];
  eligible.forEach(({ q, idx }) => {
    if (!usedSet.has(qKeyForSubj(subjId, q))) unseen.push(idx);
  });
  return { unseen, total: eligible.length };
}

function renderExamSetsSetup() {
  const tr = t();
  const subj = activeSubject();
  const sets = (subj && Array.isArray(subj.examSets)) ? subj.examSets : [];
  const tabsEl = document.getElementById("mockModeTabs");
  const mixedPane = document.getElementById("mockMixedPane");
  const examsPane = document.getElementById("mockExamSetsPane");
  const btnStartMixed = document.getElementById("btnStartMock");
  const btnStartPast = document.getElementById("btnStartPastExam");
  const btnResetPool = document.getElementById("btnResetMockPool");
  const poolEl = document.getElementById("mockPoolInfo");

  if (!sets.length) {
    state.mockSetupTab = "mixed";
    if (tabsEl) tabsEl.classList.add("hidden");
    if (mixedPane) mixedPane.classList.remove("hidden");
    if (examsPane) examsPane.classList.add("hidden");
    if (btnStartMixed) btnStartMixed.classList.remove("hidden");
    if (btnStartPast) btnStartPast.classList.add("hidden");
    if (btnResetPool) btnResetPool.classList.remove("hidden");
    if (poolEl) poolEl.classList.remove("hidden");
    return;
  }

  if (!state.selectedExamSetId || !sets.some(e => e.id === state.selectedExamSetId)) {
    state.selectedExamSetId = sets[0].id;
    const minEl = document.getElementById("mockExamSetMins");
    if (minEl) minEl.value = sets[0].durationMin || 45;
  }

  if (tabsEl) {
    tabsEl.classList.remove("hidden");
    document.getElementById("btnMockTabMixed").classList.toggle("active", state.mockSetupTab === "mixed");
    const tabEx = document.getElementById("btnMockTabExams");
    tabEx.textContent = tr.mockTabExams(sets.length);
    tabEx.classList.toggle("active", state.mockSetupTab === "exams");
  }

  const inExams = state.mockSetupTab === "exams";
  if (mixedPane) mixedPane.classList.toggle("hidden", inExams);
  if (examsPane) examsPane.classList.toggle("hidden", !inExams);
  if (btnStartMixed) btnStartMixed.classList.toggle("hidden", inExams);
  if (btnStartPast) btnStartPast.classList.toggle("hidden", !inExams);
  if (btnResetPool) btnResetPool.classList.toggle("hidden", inExams);
  if (poolEl) poolEl.classList.toggle("hidden", inExams);

  const listEl = document.getElementById("mockExamSetList");
  if (listEl) {
    listEl.innerHTML = "";
    sets.forEach(es => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mock-exam-card ${state.selectedExamSetId === es.id ? "active" : ""}`;
      btn.innerHTML = `
        <span class="mock-exam-card-title">${escapeHtml(locText(es.title))}</span>
        <span class="mock-exam-card-meta">${escapeHtml(tr.qCount(es.count))} · ${es.durationMin}m</span>
      `;
      btn.onclick = () => {
        state.selectedExamSetId = es.id;
        const minEl = document.getElementById("mockExamSetMins");
        if (minEl) minEl.value = es.durationMin || 45;
        renderExamSetsSetup();
      };
      listEl.appendChild(btn);
    });
  }
}

function updateMockPoolInfo() {
  const subj = activeSubject();
  const hasAi = Boolean(subj && (subj.aiCount || 0) > 0);
  const originRow = document.getElementById("mockOriginRow");
  if (originRow) {
    originRow.classList.toggle("hidden", !hasAi);
    if (hasAi) {
      const tr = t();
      document.getElementById("btnMockOriginAll").textContent = tr.mockOriginAll(subj.questions.length);
      document.getElementById("btnMockOriginExam").textContent = tr.mockOriginExam(subj.examCount);
      document.getElementById("btnMockOriginAi").textContent = tr.mockOriginAi(subj.aiCount);
      document.querySelectorAll("#mockOriginPills .pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.origin === state.mockOrigin);
      });
    } else {
      state.mockOrigin = "all";
    }
  }
  const el = document.getElementById("mockPoolInfo");
  if (el) {
    const { unseen, total } = getUnseenIndices(state.subject, state.mockOrigin);
    el.textContent = t().mockPoolInfo(unseen.length, total);
  }
  renderExamSetsSetup();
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
  document.getElementById("mockBarTitle").textContent = state.mock.examSetTitle
    ? `⏱ ${state.mock.examSetTitle}`
    : (state.mock.isFullExam ? t().fullExamTitle : t().mockBarTitle);
  elMockSecTabs.classList.toggle("hidden", !state.mock.isFullExam);
  if (state.mock.isFullExam) {
    document.getElementById("btnMockPartMcq").classList.toggle("active", state.mock.fullSection === "mcq");
    document.getElementById("btnMockPartWritten").classList.toggle("active", state.mock.fullSection === "written");
  }
}

function startMockExam(qCount, minutes, { isFullExam = false } = {}) {
  const subj = activeSubject();
  const qs = activeQuestions();
  if (!qs.length || !subj) return;
  const effectiveOrigin = isFullExam ? "all" : state.mockOrigin;
  const eligiblePairs = filterByMockOrigin(subj, effectiveOrigin);
  if (!eligiblePairs.length) return;
  const targetN = isFullExam
    ? Math.min(30, eligiblePairs.length)
    : Math.min(Math.max(1, Number(qCount) || 30), eligiblePairs.length);
  const durSec = isFullExam ? 75 * 60 : Math.max(60, Math.round((Number(minutes) || 35) * 60));
  const subjId = state.subject;

  // Save current Practice state once if not already in a mock session
  if (!state.mock.active) {
    state.mock.savedPractice = {
      filter: state.filter,
      seView: state.seView,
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
  eligiblePairs.forEach(({ q, idx }) => {
    if (!usedSet.has(qKeyForSubj(subjId, q))) unseenIdxs.push(idx);
  });

  let selectedIdxs = [];
  let rolledOver = false;
  if (unseenIdxs.length >= targetN) {
    selectedIdxs = stratifiedPick(unseenIdxs, targetN, qs);
    const chosenKeys = selectedIdxs.map(i => qKeyForSubj(subjId, qs[i]));
    state.mockPool.used[subjId] = [...usedSet, ...chosenKeys];
    state.mockPool.last[subjId] = chosenKeys;
  } else {
    rolledOver = true;
    selectedIdxs = [...unseenIdxs];
    const pickedSet = new Set(selectedIdxs);
    const eligible = [];
    eligiblePairs.forEach(({ q, idx }) => {
      const k = qKeyForSubj(subjId, q);
      if (!pickedSet.has(idx) && !lastSet.has(k)) eligible.push(idx);
    });
    const need = targetN - selectedIdxs.length;
    const topUp = stratifiedPick(eligible, Math.min(need, eligible.length), qs);
    selectedIdxs = shuffle([...selectedIdxs, ...topUp]);
    const chosenKeys = selectedIdxs.map(i => qKeyForSubj(subjId, qs[i]));
    const keepOtherOrigin = [...usedSet].filter(k => !eligiblePairs.some(({ q }) => qKeyForSubj(subjId, q) === k));
    state.mockPool.used[subjId] = [...keepOtherOrigin, ...chosenKeys];
    state.mockPool.last[subjId] = chosenKeys;
  }
  saveMockPool();

  let noticeMsg = rolledOver ? t().mockRolloverNotice : "";
  let chosenWrittenId = null;
  if (isFullExam) {
    const picked = pickNextWrittenCase();
    if (picked.cs) {
      chosenWrittenId = picked.cs.id;
      const idx = writtenCases().findIndex(c => c.id === chosenWrittenId);
      if (idx >= 0) {
        state.written.caseIdx = idx;
        state.written.partIdx = 0;
      }
      if (picked.rolledOver) {
        noticeMsg = (noticeMsg ? noticeMsg + " " : "") + t().writtenRolloverNotice;
      }
    }
  }

  state.mock.active = true;
  state.mock.isFullExam = Boolean(isFullExam && chosenWrittenId);
  state.mock.examSetTitle = null;
  state.mock.fullSection = "mcq";
  state.mock.writtenCaseId = chosenWrittenId;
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
  state.deck = selectedIdxs.map(qIdx => {
    const base = qs[qIdx].opts.map((_, i) => i);
    return { qIdx, optOrder: state.shuffleOpt ? shuffleOptionOrder(qs[qIdx]) : base };
  });

  elMockSetup.classList.add("hidden");
  elControls.classList.add("hidden");
  showNotice(noticeMsg);
  buildSubjectBar();
  updateMockPoolInfo();
  updateSeChrome();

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

function startPastExamMock(examSetId, minutes) {
  const subj = activeSubject();
  const qs = activeQuestions();
  if (!subj || !qs.length) return;
  const examSet = (subj.examSets || []).find(e => e.id === examSetId);
  if (!examSet) return;
  const pairs = qs
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => q.examSetId === examSetId)
    .sort((a, b) => (a.q.examOrder || 0) - (b.q.examOrder || 0));
  if (!pairs.length) return;

  if (!state.mock.active) {
    state.mock.savedPractice = {
      filter: state.filter,
      seView: state.seView,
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

  const durSec = Math.max(60, Math.round((Number(minutes) || examSet.durationMin || 45) * 60));
  state.mock.active = true;
  state.mock.isFullExam = false;
  state.mock.examSetTitle = locText(examSet.title);
  state.mock.fullSection = "mcq";
  state.mock.writtenCaseId = null;
  state.mock.submitted = false;
  state.mock.qCount = pairs.length;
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
  state.deck = pairs.map(({ idx }) => {
    const base = qs[idx].opts.map((_, i) => i);
    return { qIdx: idx, optOrder: state.shuffleOpt ? shuffleOptionOrder(qs[idx]) : base };
  });

  elMockSetup.classList.add("hidden");
  elControls.classList.add("hidden");
  showNotice("");
  buildSubjectBar();
  updateMockPoolInfo();
  updateSeChrome();

  state.mock.timerId = setInterval(() => {
    if (!state.mock.active || state.mock.submitted) {
      stopMockTimer();
      return;
    }
    state.mock.remainingSec = Math.max(0, state.mock.remainingSec - 1);
    state.mock.elapsedSec++;
    updateMockBar();
    if (state.mock.remainingSec === 0) submitMockExam();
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
  state.mock.isFullExam = false;
  state.mock.fullSection = "mcq";
  state.mock.examSetTitle = null;
  state.mock.writtenCaseId = null;
  state.mock.submitted = false;
  state.mock.flags = new Set();
  state.mock.savedPractice = null;
  if (saved) {
    state.filter = saved.filter;
    state.seView = saved.seView || "mcq";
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
  updateSeChrome();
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

// ================= QUESTION RENDER =================
function renderExplanationHtml(q, right, ansLetters, optOrder, tr) {
  const rule = q.exp && q.exp.rule ? resolveOptTokens(locText(q.exp.rule), optOrder) : "";
  const wrong = q.exp && q.exp.wrong ? resolveOptTokens(locText(q.exp.wrong), optOrder) : "";
  const hasMultipleSections = Boolean(rule && wrong);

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

  return `
    <div class="exp-box ${right ? "ok" : "bad"}">
      <div class="exp-title">${right ? tr.correctTitle : tr.wrongTitle} &nbsp;·&nbsp; ${escapeHtml(tr.answerLabel)}: ${ansLetters}</div>
      ${sections.join("")}
    </div>`;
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

  const diagramHtml = q.image
    ? `<figure class="q-diagram">
         <div class="diagram-frame" id="diagramFrame" title="${escapeHtml(tr.diagramZoomHint)}">
           <img src="${escapeHtml(q.image)}" alt="${escapeHtml(`${unit} ${q.ch} Q${q.n} diagram`)}" loading="lazy" />
         </div>
         <figcaption class="diagram-caption">${escapeHtml(tr.diagramZoomHint)}</figcaption>
       </figure>`
    : "";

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
        ${q.origin === "ai" ? `<span class="badge badge-ai">${escapeHtml(tr.aiBadge)}</span>` : ""}
      </div>
      <div class="q-meta-right">
        <button type="button" class="btn btn-icon ${isMarked ? (state.mock.active ? "active" : "bookmarked") : ""}" id="btnMark" title="R">⚑ ${escapeHtml(markLabel)}</button>
      </div>
    </div>
    <h2 class="q-text">${escapeHtml(locText(q.q))}</h2>
    ${diagramHtml}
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

  const diagFrame = document.getElementById("diagramFrame");
  if (diagFrame) {
    diagFrame.onclick = () => diagFrame.classList.toggle("diagram-zoomed");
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
  const isFull = isMock && state.mock.isFullExam;
  const timeHtml = isMock
    ? `<div class="summary-sub" style="margin-top:-12px;">${tr.summaryTime(formatTime(state.mock.elapsedSec))}</div>`
    : "";

  let fullScoreHtml = "";
  if (isFull) {
    const cs = writtenCases().find(c => c.id === state.mock.writtenCaseId);
    const mcqPts = total ? (ok / total) * 6.0 : 0;
    const rawW = cs ? calcCaseScore(cs) : 0;
    const maxW = cs ? cs.totalPoints : 4.0;
    const wPts = maxW ? (rawW / maxW) * 4.0 : 0;
    const combined = mcqPts + wPts;
    fullScoreHtml = `
      <div class="full-score-grid">
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamMcqLbl)}</div><div class="val">${mcqPts.toFixed(2)} / 6.00</div></div>
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamWrittenLbl)}</div><div class="val">${wPts.toFixed(2)} / 4.00</div></div>
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamTotalLbl)}</div><div class="val" style="color:var(--ok);">${combined.toFixed(2)} / 10.00</div></div>
      </div>
      <div class="summary-sub" style="font-size:0.86rem;">${escapeHtml(tr.fullExamPendingNote)}</div>`;
  }

  elSummary.innerHTML = `
    <div class="stat-label">${escapeHtml(isFull ? tr.fullExamComplete : (isMock ? tr.mockComplete : tr.quizComplete))}</div>
    <div class="summary-score">${pct}%</div>
    <div class="summary-sub">${tr.summarySub(ok, total)}</div>
    ${timeHtml}
    ${fullScoreHtml}
    <div class="actions-group" style="justify-content:center;">
      <button class="btn" id="btnReviewAll">${escapeHtml(tr.reviewAll)}</button>
      ${isFull ? `<button class="btn btn-primary" id="btnGradeWritten">${escapeHtml(tr.partWrittenTab)}</button>` : ""}
      ${missedIdxs.length ? `<button class="btn ${isFull ? "" : "btn-primary"}" id="btnRetryMissed">${escapeHtml(tr.retryMissed(missedIdxs.length))}</button>` : ""}
      ${isFull
        ? `<button class="btn btn-full-exam" id="btnNextFull">${escapeHtml(tr.writtenNextFullBtn)}</button>
           <button class="btn" id="btnExitMockSum">${escapeHtml(tr.mockExit)}</button>`
        : (isMock
          ? `<button class="btn btn-primary" id="btnNextMock">${escapeHtml(tr.nextMockBtn)}</button>
             <button class="btn" id="btnExitMockSum">${escapeHtml(tr.mockExit)}</button>`
          : `<button class="btn" id="btnRestart">${escapeHtml(tr.restartSet)}</button>`)}
    </div>
    <div class="chapter-breakdown">${chRows}</div>
  `;
  document.getElementById("btnReviewAll").onclick = () => {
    state.finished = false;
    if (isFull) state.mock.fullSection = "mcq";
    setCur(0);
    render();
  };
  const btnGW = document.getElementById("btnGradeWritten");
  if (btnGW) {
    btnGW.onclick = () => {
      state.finished = false;
      state.mock.fullSection = "written";
      render();
    };
  }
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
  const nextFull = document.getElementById("btnNextFull");
  if (nextFull) nextFull.onclick = () => startMockExam(30, 75, { isFullExam: true });
  const exitSum = document.getElementById("btnExitMockSum");
  if (exitSum) exitSum.onclick = () => exitMockExam();
}

function renderWrittenLab() {
  const tr = t();
  const cases = writtenCases();
  if (!cases.length) {
    elWrittenLab.innerHTML = `<div class="card"><p>No written case studies loaded.</p></div>`;
    return;
  }

  const inFullMock = state.mock.active && state.mock.isFullExam;
  const lockedByMock = inFullMock && !state.mock.submitted;

  let activeIdx = state.written.caseIdxBySubj[state.subject] ?? 0;
  if (inFullMock && state.mock.writtenCaseId) {
    const found = cases.findIndex(c => c.id === state.mock.writtenCaseId);
    if (found >= 0) activeIdx = found;
  }
  if (activeIdx < 0 || activeIdx >= cases.length) activeIdx = 0;
  state.written.caseIdx = activeIdx;
  state.written.caseIdxBySubj[state.subject] = activeIdx;
  const cs = cases[activeIdx];
  const parts = cs.parts || [];
  let pIdx = state.written.partIdxBySubj[state.subject] ?? 0;
  if (pIdx < 0 || pIdx >= parts.length) pIdx = 0;
  state.written.partIdx = pIdx;
  state.written.partIdxBySubj[state.subject] = pIdx;
  const part = parts[pIdx];

  const isVerified = cs.sourceStatus === "verified_lecturer";
  const provBadgeText = isVerified ? tr.writtenVerifiedBadge : tr.writtenUnverifiedBadge;
  const provBannerTitle = isVerified ? tr.writtenVerifiedBanner : tr.writtenUnverifiedBanner;

  const caseScore = calcCaseScore(cs);
  const partScore = calcPartScore(part);
  const revKey = `${cs.id}:${part.id}`;
  const isRevealed = inFullMock ? state.mock.submitted : Boolean(state.written.revealed[revKey]);
  const scratchVal = state.written.scratch[revKey] || "";

  const pillsHtml = inFullMock ? "" : `
    <div class="w-cases-bar">
      ${cases.map((c, idx) => {
        const v = c.sourceStatus === "verified_lecturer";
        const sc = calcCaseScore(c);
        return `
          <button type="button" class="w-case-pill ${idx === activeIdx ? "active" : ""}" data-cidx="${idx}">
            <span>${escapeHtml(locText(c.title))}</span>
            <span class="prov-badge ${v ? "prov-verified" : "prov-unverified"}">${escapeHtml(v ? tr.writtenVerifiedBadge : tr.writtenUnverifiedBadge)}</span>
            <span class="w-score-chip">${sc.toFixed(2)} / ${c.totalPoints.toFixed(2)}</span>
          </button>`;
      }).join("")}
    </div>`;

  const partTabsHtml = parts.map((p, idx) => `
    <button type="button" class="w-part-tab ${idx === pIdx ? "active" : ""}" data-pidx="${idx}">
      ${escapeHtml(locText(p.label))} (${p.points.toFixed(2)})
    </button>`).join("");

  const promptDiagHtml = part.promptDiagram
    ? `<figure class="q-diagram w-prompt-diagram">
         <div class="diagram-frame" id="writtenPromptDiagramFrame" title="${escapeHtml(tr.diagramZoomHint)}">
           <img src="${escapeHtml(part.promptDiagram)}" alt="${escapeHtml(`${locText(cs.title)} - ${locText(part.label)} prompt`)}" loading="lazy" />
         </div>
         <figcaption class="diagram-caption">${escapeHtml(tr.diagramZoomHint)}</figcaption>
       </figure>`
    : "";

  const modelDiagHtml = part.diagram
    ? `<figure class="q-diagram">
         <div class="diagram-frame" id="writtenDiagramFrame" title="${escapeHtml(tr.diagramZoomHint)}">
           <img src="${escapeHtml(part.diagram)}" alt="${escapeHtml(`${locText(cs.title)} - ${locText(part.label)}`)}" loading="lazy" />
         </div>
         <figcaption class="diagram-caption">${escapeHtml(tr.diagramZoomHint)}</figcaption>
       </figure>`
    : "";

  const rubricHtml = (part.rubric || []).map(r => {
    const chk = Boolean(state.written.checks[r.id]);
    return `
      <label class="w-rubric-item ${chk ? "checked" : ""}">
        <input type="checkbox" data-rid="${escapeHtml(r.id)}" ${chk ? "checked" : ""} />
        <span>${escapeHtml(locText(r.text))}</span>
        <span class="w-rubric-pts">+${Number(r.pts).toFixed(2)}</span>
      </label>`;
  }).join("");

  const modelBlock = lockedByMock
    ? `<div class="w-locked-note">${escapeHtml(tr.writtenLockedNote)}</div>`
    : (isRevealed ? `
        <div class="w-model-box">
          ${modelDiagHtml}
          <div>
            <div class="exp-label">${escapeHtml(tr.writtenModelTitle)}</div>
            <div class="w-answer-text">${escapeHtml(locText(part.modelAnswer))}</div>
          </div>
          ${part.commonMistakes ? `
            <div class="w-mistakes">
              <div class="exp-label">${escapeHtml(tr.writtenMistakesTitle)}</div>
              <div>${escapeHtml(locText(part.commonMistakes))}</div>
            </div>` : ""}
          <div class="w-rubric">
            <div class="w-rubric-head">
              <span>${escapeHtml(tr.writtenRubricTitle(partScore.toFixed(2), part.points.toFixed(2)))}</span>
              <button type="button" class="btn btn-sm" id="btnResetPartRubric">${escapeHtml(tr.writtenResetChecklist)}</button>
            </div>
            ${rubricHtml}
          </div>
        </div>` : "");

  const fullSubmittedBanner = inFullMock && state.mock.submitted ? (() => {
    const mcqTotal = state.deck.length;
    const qs = activeQuestions();
    const ok = state.deck.filter(it => isCorrectKey(keyOf(it), qs[it.qIdx])).length;
    const mcqPts = mcqTotal ? (ok / mcqTotal) * 6.0 : 0;
    const wPts = cs.totalPoints ? (caseScore / cs.totalPoints) * 4.0 : 0;
    return `
      <div class="full-score-grid" style="margin-top:0;">
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamMcqLbl)}</div><div class="val">${mcqPts.toFixed(2)} / 6.00</div></div>
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamWrittenLbl)}</div><div class="val">${wPts.toFixed(2)} / 4.00</div></div>
        <div class="full-score-card"><div class="stat-label">${escapeHtml(tr.fullExamTotalLbl)}</div><div class="val" style="color:var(--ok);">${(mcqPts + wPts).toFixed(2)} / 10.00</div></div>
      </div>`;
  })() : "";

  elWrittenLab.innerHTML = `
    ${fullSubmittedBanner}
    ${pillsHtml}
    <div class="card">
      <div class="w-header-title">
        <h2>${escapeHtml(locText(cs.title))} <span style="font-size:0.86rem; color:var(--muted); font-weight:600;">(${escapeHtml(cs.semester)})</span></h2>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="prov-badge ${isVerified ? "prov-verified" : "prov-unverified"}">${escapeHtml(provBadgeText)}</span>
          <span class="badge badge-info">${caseScore.toFixed(2)} / ${cs.totalPoints.toFixed(2)} pts</span>
        </div>
      </div>
      <div class="prov-banner ${isVerified ? "verified" : "unverified"}">
        <div><strong>${escapeHtml(provBannerTitle)}:</strong> ${escapeHtml(locText(cs.sourceNote))}</div>
      </div>
      <div class="exp-label">${escapeHtml(tr.writtenPromptTitle)}</div>
      <div class="w-prompt">${escapeHtml(locText(cs.prompt))}</div>
    </div>

    <div class="card">
      <div class="w-parts-tabs">${partTabsHtml}</div>
      <div class="q-text" style="font-size:0.99rem; white-space:pre-line;">${escapeHtml(locText(part.prompt))}</div>
      ${promptDiagHtml}
      <label class="w-scratch-label" for="wScratch">${escapeHtml(tr.writtenScratchLabel)}</label>
      <textarea id="wScratch" class="w-scratchpad" placeholder="${escapeHtml(writtenScratchPlaceholder(state.subject))}">${escapeHtml(scratchVal)}</textarea>
      ${lockedByMock ? "" : `
        <div class="w-reveal-bar">
          ${inFullMock ? "" : `<button type="button" class="btn ${isRevealed ? "" : "btn-primary"}" id="btnToggleReveal">${escapeHtml(isRevealed ? tr.writtenHideBtn : tr.writtenRevealBtn)}</button>`}
          <span style="font-size:0.82rem; color:var(--muted); font-weight:600;">${escapeHtml(tr.writtenRubricTitle(partScore.toFixed(2), part.points.toFixed(2)))}</span>
        </div>`}
      ${modelBlock}
    </div>
  `;

  // Bind events
  renderMath(elWrittenLab);
  elWrittenLab.querySelectorAll(".w-case-pill").forEach(btn => {
    btn.onclick = () => {
      const next = Number(btn.dataset.cidx);
      state.written.caseIdx = next;
      state.written.partIdx = 0;
      state.written.caseIdxBySubj[state.subject] = next;
      state.written.partIdxBySubj[state.subject] = 0;
      renderWrittenLab();
    };
  });
  elWrittenLab.querySelectorAll(".w-part-tab").forEach(btn => {
    btn.onclick = () => {
      const next = Number(btn.dataset.pidx);
      state.written.partIdx = next;
      state.written.partIdxBySubj[state.subject] = next;
      renderWrittenLab();
    };
  });
  const ta = document.getElementById("wScratch");
  if (ta) {
    ta.oninput = () => {
      state.written.scratch[revKey] = ta.value;
      saveWrittenState();
    };
  }
  const btnRev = document.getElementById("btnToggleReveal");
  if (btnRev) {
    btnRev.onclick = () => {
      state.written.revealed[revKey] = !isRevealed;
      renderWrittenLab();
    };
  }
  const pdiag = document.getElementById("writtenPromptDiagramFrame");
  if (pdiag) pdiag.onclick = () => pdiag.classList.toggle("diagram-zoomed");
  const diag = document.getElementById("writtenDiagramFrame");
  if (diag) diag.onclick = () => diag.classList.toggle("diagram-zoomed");
  const btnResetRub = document.getElementById("btnResetPartRubric");
  if (btnResetRub) {
    btnResetRub.onclick = () => {
      (part.rubric || []).forEach(r => { delete state.written.checks[r.id]; });
      saveWrittenState();
      renderWrittenLab();
    };
  }
  elWrittenLab.querySelectorAll(".w-rubric-item input[type='checkbox']").forEach(cb => {
    cb.onchange = () => {
      const rid = cb.dataset.rid;
      if (cb.checked) state.written.checks[rid] = true;
      else delete state.written.checks[rid];
      saveWrittenState();
      renderWrittenLab();
    };
  });
}

function render() {
  updateSeChrome();
  const showingWritten = (state.mock.active && state.mock.isFullExam && state.mock.fullSection === "written" && !state.finished)
    || (!state.mock.active && writtenCases(state.subject).length > 0 && state.seView === "written");

  if (showingWritten) {
    elControls.classList.add("hidden");
    elStatsBar.classList.add("hidden");
    elProgressTrack.classList.add("hidden");
    elCard.classList.add("hidden");
    elSummary.classList.add("hidden");
    elNav.classList.add("hidden");
    elWrittenLab.classList.remove("hidden");
    if (state.mock.active) updateMockBar();
    renderWrittenLab();
    return;
  }

  elWrittenLab.classList.add("hidden");
  if (!state.mock.active) elControls.classList.remove("hidden");
  elStatsBar.classList.remove("hidden");
  elProgressTrack.classList.remove("hidden");
  elNav.classList.remove("hidden");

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
}

function mergeStaticSubjectWithAi(subject, aiEntry) {
  const aiChapters = aiEntry && Array.isArray(aiEntry.chapters) ? aiEntry.chapters : [];
  const aiQuestions = aiEntry && Array.isArray(aiEntry.questions) ? aiEntry.questions : [];
  const examQuestions = (subject.questions || []).map(q => ({ ...q, origin: q.origin || "exam" }));

  const chMap = new Map();
  (subject.chapters || []).forEach(c => {
    chMap.set(c.id, { id: c.id, title: c.title, count: c.count || 0, examCount: c.count || 0, aiCount: 0 });
  });
  aiChapters.forEach(c => {
    if (chMap.has(c.id)) {
      const ex = chMap.get(c.id);
      ex.aiCount += c.count || 0;
      ex.count = ex.examCount + ex.aiCount;
    } else {
      chMap.set(c.id, { id: c.id, title: c.title, count: c.count || 0, examCount: 0, aiCount: c.count || 0 });
    }
  });
  const mergedQs = [...examQuestions, ...aiQuestions.map(q => ({ ...q, origin: "ai" }))].sort((a, b) => {
    if (a.ch !== b.ch) return a.ch - b.ch;
    const oa = a.origin === "ai" ? 1 : 0;
    const ob = b.origin === "ai" ? 1 : 0;
    if (oa !== ob) return oa - ob;
    return a.n - b.n;
  });
  return {
    ...subject,
    examCount: examQuestions.length,
    aiCount: aiQuestions.length,
    questionCount: mergedQs.length,
    chapters: Array.from(chMap.values()).sort((a, b) => a.id - b.id),
    questions: mergedQs
  };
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
    const aiMap = (window.AI_QUIZ_DATA && window.AI_QUIZ_DATA.subjects) || {};
    SUBJECTS = window.QUIZ_DATA.subjects.map(s => mergeStaticSubjectWithAi(s, aiMap[s.id]));
    state.dataSource = "static";
  } else {
    throw new Error("No quiz data available (neither SQLite API nor data/qbank.bundle.js).");
  }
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

  // Mock Exam setup controls
  document.getElementById("btnMockSetup").onclick = () => {
    updateMockPoolInfo();
    elMockSetup.classList.toggle("hidden");
  };
  document.getElementById("btnMockCancel").onclick = () => elMockSetup.classList.add("hidden");
  document.querySelectorAll("#mockOriginPills .pill").forEach(btn => {
    btn.onclick = () => {
      state.mockOrigin = btn.dataset.origin || "all";
      updateMockPoolInfo();
    };
  });
  document.addEventListener("click", e => {
    if (state.subjectPickerOpen && !elSubjectBar.contains(e.target)) {
      state.subjectPickerOpen = false;
      buildSubjectBar();
    }
  });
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
  document.getElementById("btnMockTabMixed").onclick = () => {
    state.mockSetupTab = "mixed";
    renderExamSetsSetup();
  };
  document.getElementById("btnMockTabExams").onclick = () => {
    state.mockSetupTab = "exams";
    renderExamSetsSetup();
  };
  document.getElementById("btnStartPastExam").onclick = () => {
    if (!state.selectedExamSetId) return;
    const mins = Number(document.getElementById("mockExamSetMins").value) || 45;
    startPastExamMock(state.selectedExamSetId, mins);
  };
  document.getElementById("btnStartMock").onclick = () => {
    const qN = Number(document.getElementById("mockCustomQ").value) || 30;
    const mins = Number(document.getElementById("mockCustomM").value) || 35;
    startMockExam(qN, mins);
  };
  document.getElementById("btnStartFullExam").onclick = () => startMockExam(30, 75, { isFullExam: true });
  document.getElementById("btnSeMcq").onclick = () => {
    state.seView = "mcq";
    render();
  };
  document.getElementById("btnSeWritten").onclick = () => {
    state.seView = "written";
    render();
  };
  document.getElementById("btnMockPartMcq").onclick = () => {
    state.mock.fullSection = "mcq";
    if (state.mock.submitted) state.finished = true;
    render();
  };
  document.getElementById("btnMockPartWritten").onclick = () => {
    state.mock.fullSection = "written";
    state.finished = false;
    render();
  };
  document.getElementById("btnMockSubmit").onclick = () => submitMockExam();
  document.getElementById("btnMockExit").onclick = () => exitMockExam();

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const inTextField = tag === "textarea" || tag === "select" ||
      (tag === "input" && e.target.type !== "radio" && e.target.type !== "checkbox") ||
      (e.target && e.target.isContentEditable);

    if (e.key === "Escape") {
      if (state.subjectPickerOpen) {
        e.preventDefault();
        state.subjectPickerOpen = false;
        buildSubjectBar();
        return;
      }
      if (inTextField) { e.target.blur(); return; }
    }
    if (inTextField || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key.length === 1 && e.key.toLowerCase() === "t") {
      e.preventDefault();
      toggleTheme();
      return;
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
        saveProgress();
        recordAttempt(q, state.picks[k], isCorrectKey(k, q), "practice");
        render();
      } else if (state.checked[k] && state.cur < state.deck.length - 1) {
        e.preventDefault();
        setCur(state.cur + 1); render();
      }
      return;
    }

    if (e.key.length === 1 && e.key.toLowerCase() === "r") {
      e.preventDefault();
      toggleBookmarkOrFlag();
    }
  });
}

(async function boot() {
  applyTheme();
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
    if (isValidFilterForSubject(initSubj, saved)) state.filter = saved;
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
