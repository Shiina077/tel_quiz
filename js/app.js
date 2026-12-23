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
    modePractice: "Practice (instant check)",
    modeExam: "Exam (grade at end)",
    shuffleQ: "Shuffle questions",
    shuffleOpt: "Shuffle options",
    kbdOpts: "Keyboard A–D",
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
    summarySub: (ok, total) => `You answered <b>${ok}</b> out of <b>${total}</b> questions correctly.`,
    reviewAll: "Review Answers",
    retryMissed: n => `Retry Missed (${n})`,
    restartSet: "Restart Set",
    sourceApi: "SQLite API",
    sourceStatic: "Static Bundle",
    footer: srcBadge => `Keyboard shortcuts: <b>A–D</b> Select option &middot; <b>← / →</b> Prev / Next &middot; <b>Enter</b> Check answer &middot; Deduplicated &amp; verified for Semester 2026.1. ${srcBadge}`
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
    modePractice: "Luyện tập (kiểm tra ngay)",
    modeExam: "Thi thử (chấm cuối bài)",
    shuffleQ: "Xáo trộn câu hỏi",
    shuffleOpt: "Xáo trộn đáp án",
    kbdOpts: "Phím tắt A–D",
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
    summarySub: (ok, total) => `Bạn đã trả lời đúng <b>${ok}</b> trên <b>${total}</b> câu hỏi.`,
    reviewAll: "Xem lại đáp án",
    retryMissed: n => `Làm lại câu sai (${n})`,
    restartSet: "Bắt đầu lại bộ đề",
    sourceApi: "SQLite API",
    sourceStatic: "Gói dữ liệu tĩnh",
    footer: srcBadge => `Phím tắt: <b>A–D</b> Chọn đáp án &middot; <b>← / →</b> Câu trước / sau &middot; <b>Enter</b> Kiểm tra đáp án &middot; Đã lọc trùng &amp; xác minh đáp án cho Học kỳ 2026.1. ${srcBadge}`
  }
};

const PROGRESS_STORAGE_KEY = "tel_quiz_progress_v1";

function loadSavedLang() {
  try {
    return localStorage.getItem("tel_quiz_lang") === "vi" ? "vi" : "en";
  } catch {
    return "en";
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
        if (v === "all" || v === "flagged" || (typeof v === "number" && Number.isInteger(v))) {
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

function loadSavedKbdOpts() {
  try {
    const v = localStorage.getItem("tel_quiz_kbd_opts");
    return v === null ? true : v === "1";
  } catch {
    return true;
  }
}
let SUBJECTS = [];

const state = {
  lang: loadSavedLang(),
  kbdOpts: loadSavedKbdOpts(),
  dataSource: "static", // "api" | "static"
  subject: "ice",
  filter: "all",        // "all" | "flagged" | ch id
  mode: "practice",     // "practice" | "exam"
  shuffleQ: false,
  shuffleOpt: false,
  deck: [],             // array of { qIdx, optOrder }
  cur: 0,
  picks: savedProgress.picks,           // key -> Set of original option indices
  checked: savedProgress.checked,       // key -> boolean
  positions: savedProgress.positions,   // `${subject}:${filter}` -> cur index
  lastFilter: savedProgress.lastFilter, // `${subject}` -> filter
  isCustomDeck: false,
  finished: false
};

function viewKey() {
  return `${state.subject}:${state.filter}`;
}

function saveProgress() {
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
    // Ignore storage errors (e.g., private browsing or quota exceeded)
  }
}

function setCur(nextCur) {
  const max = Math.max(0, state.deck.length - 1);
  state.cur = Math.min(Math.max(0, nextCur), max);
  if (!state.isCustomDeck) state.positions[viewKey()] = state.cur;
  saveProgress();
}

const elSubjectBar = document.getElementById("subjectBar");
const elSubtitle = document.getElementById("headerSubtitle");
const elPills = document.getElementById("chapterPills");
const elCard = document.getElementById("quizCard");
const elSummary = document.getElementById("summaryCard");
const elNav = document.getElementById("navGrid");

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
  document.getElementById("btnReset").textContent = tr.reset;
  document.getElementById("btnFinish").textContent = tr.finish;
  document.getElementById("lblStatProg").textContent = tr.statProg;
  document.getElementById("lblStatOk").textContent = tr.statOk;
  document.getElementById("lblStatBad").textContent = tr.statBad;
  document.getElementById("lblStatAcc").textContent = tr.statAcc;
  elNav.title = tr.navTitle;
  const srcLabel = state.dataSource === "api" ? tr.sourceApi : tr.sourceStatic;
  const srcBadge = `<span class="data-source-pill ${state.dataSource === "api" ? "api" : ""}">${escapeHtml(srcLabel)}</span>`;
  document.getElementById("footerText").innerHTML = tr.footer(srcBadge);
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
}

function setLanguage(lang) {
  const next = lang === "vi" ? "vi" : "en";
  if (state.lang === next) return;
  state.lang = next;
  try {
    localStorage.setItem("tel_quiz_lang", next);
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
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
    b.innerHTML = `
      <div>
        <div>${escapeHtml(locText(subj.name))}</div>
        <div class="subject-meta">${escapeHtml(locText(subj.meta))}</div>
      </div>
      <span class="subject-count">${escapeHtml(tr.qCount(subj.questions.length))}</span>
    `;
    b.onclick = () => {
      if (state.subject === subj.id) return;
      if (!state.isCustomDeck) state.positions[viewKey()] = state.cur;
      state.subject = subj.id;
      const saved = state.lastFilter[subj.id];
      const validFilter = saved === "all" || saved === "flagged" || subj.chapters.some(c => c.id === saved);
      state.filter = validFilter ? saved : "all";
      buildSubjectBar();
      buildPills();
      buildDeck(null, { preserveCur: true });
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
  const items = [
    { id: "all", label: tr.all(qs.length) },
    { id: "flagged", label: tr.flagged(flaggedCount), cls: "flag-pill" },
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
    if (!customIndices) state.positions[viewKey()] = 0;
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
  }).catch(() => {
    // Non-blocking telemetry
  });
}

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
    b.textContent = i + 1;
    b.title = `${unit} ${q.ch} Q${q.n}`;
    b.onclick = () => { state.finished = false; setCur(i); render(); };
    elNav.appendChild(b);
  });
}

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

  const flagBadge = q.flag === "corrected"
    ? `<span class="badge badge-corrected">${escapeHtml(tr.flagCorrected)}</span>`
    : q.flag === "typo"
      ? `<span class="badge badge-typo">${escapeHtml(tr.flagTypo)}</span>`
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

  const canCheck = !locked && picked.size > 0 && state.mode === "practice";
  elCard.innerHTML = `
    <div class="q-meta">
      <span class="q-num">${escapeHtml(tr.qOf(state.cur + 1, state.deck.length))}</span>
      <span class="badge badge-info">${escapeHtml(unit)} ${q.ch} · Q${q.n}</span>
      <span class="badge ${isSingle ? "badge-info" : "badge-multi"}">${escapeHtml(isSingle ? tr.single : tr.multi)}</span>
      ${flagBadge}
    </div>
    <h2 class="q-text">${escapeHtml(locText(q.q))}</h2>
    <div class="options">${optsHtml}</div>
    ${expHtml}
    <div class="actions">
      <div class="actions-group">
        <button class="btn" id="btnPrev" ${state.cur === 0 ? "disabled" : ""}>${escapeHtml(tr.prev)}</button>
        <button class="btn" id="btnNext" ${state.cur === state.deck.length - 1 ? "disabled" : ""}>${escapeHtml(tr.next)}</button>
      </div>
      <div class="actions-group">
        ${state.mode === "practice" && !locked
          ? `<button class="btn btn-primary" id="btnCheck" ${canCheck ? "" : "disabled"}>${escapeHtml(tr.checkAnswer)}</button>`
          : ""}
        ${locked && state.mode === "practice" && state.cur < state.deck.length - 1
          ? `<button class="btn btn-primary" id="btnNextGo">${escapeHtml(tr.nextQuestion)}</button>`
          : ""}
      </div>
    </div>
  `;
  renderMath(elCard);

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

  elSummary.innerHTML = `
    <div class="stat-label">${escapeHtml(tr.quizComplete)}</div>
    <div class="summary-score">${pct}%</div>
    <div class="summary-sub">${tr.summarySub(ok, total)}</div>
    <div class="actions-group" style="justify-content:center;">
      <button class="btn" id="btnReviewAll">${escapeHtml(tr.reviewAll)}</button>
      ${missedIdxs.length ? `<button class="btn btn-primary" id="btnRetryMissed">${escapeHtml(tr.retryMissed(missedIdxs.length))}</button>` : ""}
      <button class="btn" id="btnRestart">${escapeHtml(tr.restartSet)}</button>
    </div>
    <div class="chapter-breakdown">${chRows}</div>
  `;
  document.getElementById("btnReviewAll").onclick = () => { state.finished = false; setCur(0); render(); };
  document.getElementById("btnRestart").onclick = () => { buildDeck(null, { resetProgress: true }); render(); };
  const retry = document.getElementById("btnRetryMissed");
  if (retry) retry.onclick = () => { buildDeck(missedIdxs, { resetProgress: true }); render(); };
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
      // Static hosting (GitHub Pages / plain HTTP server) — fall back seamlessly
    }
  }
  if (window.QUIZ_DATA && Array.isArray(window.QUIZ_DATA.subjects)) {
    SUBJECTS = window.QUIZ_DATA.subjects;
    state.dataSource = "static";
  } else {
    throw new Error("No quiz data available (neither SQLite API nor data/qbank.bundle.js).");
  }
}

function bindControls() {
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
    try {
      localStorage.setItem("tel_quiz_kbd_opts", state.kbdOpts ? "1" : "0");
    } catch {
      // Ignore storage errors
    }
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

  document.addEventListener("keydown", e => {
    if (state.finished || !state.deck.length) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) {
      if (tag === "textarea" || tag === "select" || (tag === "input" && e.target.type !== "radio" && e.target.type !== "checkbox")) {
        return;
      }
    }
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
    if (e.key === "Enter" && state.mode === "practice") {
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
    if (state.kbdOpts && e.key.length === 1) {
      const item = state.deck[state.cur];
      const k = keyOf(item);
      if (state.checked[k]) return;
      const dispIdx = LETTERS.indexOf(e.key.toUpperCase());
      if (dispIdx >= 0 && dispIdx < item.optOrder.length) {
        e.preventDefault();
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
    }
  });
}

(async function boot() {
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
    const validFilter = saved === "all" || saved === "flagged" || initSubj.chapters.some(c => c.id === saved);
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
