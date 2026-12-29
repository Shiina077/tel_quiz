const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const ROOT_DIR = path.resolve(__dirname, "..");
const DB_PATH = path.join(ROOT_DIR, "db", "tel_quiz.sqlite");
const SCHEMA_PATH = path.join(ROOT_DIR, "db", "schema.sql");
const BUNDLE_PATH = path.join(ROOT_DIR, "data", "qbank.bundle.js");
const AI_DB_PATH = path.join(ROOT_DIR, "db", "ai_qbank.sqlite");
const AI_SCHEMA_PATH = path.join(ROOT_DIR, "db", "ai_schema.sql");
const AI_BUNDLE_PATH = path.join(ROOT_DIR, "data", "ai_qbank.bundle.js");

function openDatabase(dbPath = DB_PATH) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA foreign_keys = ON;");
  return db;
}

function openAiDatabase(dbPath = AI_DB_PATH) {
  return openDatabase(dbPath);
}

function initSchema(db) {
  const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
  db.exec(schema);
}

function initAiSchema(db) {
  const schema = fs.readFileSync(AI_SCHEMA_PATH, "utf8");
  db.exec(schema);
}

function ensureExamSetsSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS exam_sets (
      id TEXT PRIMARY KEY,
      subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      sort_order INTEGER NOT NULL,
      title_en TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      duration_min INTEGER NOT NULL DEFAULT 45
    );
  `);
  const cols = db.prepare("PRAGMA table_info(questions)").all();
  if (!cols.some(c => c.name === "exam_set_id")) {
    db.exec("ALTER TABLE questions ADD COLUMN exam_set_id TEXT REFERENCES exam_sets(id) ON DELETE SET NULL;");
  }
  if (!cols.some(c => c.name === "exam_order")) {
    db.exec("ALTER TABLE questions ADD COLUMN exam_order INTEGER;");
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_questions_exam_set ON questions(exam_set_id, exam_order);");
}

function formatQuestionRow(qRow, optRows, origin = "exam") {
  const opts = optRows.map(o => ({ en: o.text_en, vi: o.text_vi }));
  const ans = optRows.filter(o => o.is_correct === 1).map(o => o.opt_index);
  return {
    id: qRow.id,
    ch: qRow.chapter_num,
    n: qRow.question_num,
    type: qRow.type,
    origin,
    flag: qRow.flag || null,
    slideRef: qRow.slide_ref || null,
    examSetId: qRow.exam_set_id || null,
    examOrder: qRow.exam_order ?? null,
    q: { en: qRow.q_en, vi: qRow.q_vi },
    opts,
    ans,
    exp: {
      rule: { en: qRow.exp_rule_en || null, vi: qRow.exp_rule_vi || null },
      wrong: { en: qRow.exp_wrong_en || null, vi: qRow.exp_wrong_vi || null },
      note: { en: qRow.exp_note_en || null, vi: qRow.exp_note_vi || null }
    },
    image: qRow.image_path || null
  };
}

function getSubjectsWithChapters(db) {
  const hasExamSetsTable = Boolean(
    db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='exam_sets'").get()
  );
  const subjectRows = db
    .prepare("SELECT * FROM subjects ORDER BY sort_order ASC, id ASC")
    .all();

  const chStmt = db.prepare(`
    SELECT
      c.chapter_num AS id,
      c.title_en,
      c.title_vi,
      COUNT(q.id) AS count
    FROM chapters c
    LEFT JOIN questions q
      ON q.subject_id = c.subject_id AND q.chapter_num = c.chapter_num
    WHERE c.subject_id = ?
    GROUP BY c.id
    ORDER BY c.chapter_num ASC
  `);

  const esStmt = hasExamSetsTable ? db.prepare(`
    SELECT
      e.id,
      e.title_en,
      e.title_vi,
      e.duration_min,
      COUNT(q.id) AS count
    FROM exam_sets e
    LEFT JOIN questions q
      ON q.exam_set_id = e.id AND q.subject_id = e.subject_id
    WHERE e.subject_id = ?
    GROUP BY e.id
    ORDER BY e.sort_order ASC, e.id ASC
  `) : null;

  const flagStmt = db.prepare(`
    SELECT COUNT(*) AS flaggedCount
    FROM questions
    WHERE subject_id = ? AND flag IS NOT NULL
  `);

  return subjectRows.map(s => {
    const chRows = chStmt.all(s.id);
    const chapters = chRows.map(c => ({
      id: c.id,
      title: { en: c.title_en, vi: c.title_vi },
      count: c.count
    }));
    const examSets = esStmt ? esStmt.all(s.id).map(e => ({
      id: e.id,
      title: { en: e.title_en, vi: e.title_vi },
      durationMin: e.duration_min,
      count: e.count
    })) : [];
    const questionCount = chapters.reduce((acc, c) => acc + c.count, 0);
    const { flaggedCount } = flagStmt.get(s.id);
    return {
      id: s.id,
      name: { en: s.name_en, vi: s.name_vi },
      meta: { en: s.meta_en, vi: s.meta_vi },
      unit: { en: s.unit_en, vi: s.unit_vi },
      questionCount,
      flaggedCount,
      chapters,
      examSets
    };
  });
}

function getQuestionsForSubject(db, subjectId, filters = {}) {
  const clauses = ["subject_id = ?"];
  const params = [subjectId];

  if (filters.chapter != null && Number.isInteger(filters.chapter)) {
    clauses.push("chapter_num = ?");
    params.push(filters.chapter);
  }
  if (filters.flagged) {
    clauses.push("flag IS NOT NULL");
  }

  const qRows = db
    .prepare(`SELECT * FROM questions WHERE ${clauses.join(" AND ")} ORDER BY chapter_num ASC, question_num ASC`)
    .all(...params);

  const optStmt = db.prepare("SELECT * FROM options WHERE question_id = ? ORDER BY opt_index ASC");
  return qRows.map(qRow => formatQuestionRow(qRow, optStmt.all(qRow.id)));
}

function getQuestionById(db, id) {
  const qRow = db.prepare("SELECT * FROM questions WHERE id = ?").get(id);
  if (!qRow) return null;
  const optRows = db.prepare("SELECT * FROM options WHERE question_id = ? ORDER BY opt_index ASC").all(qRow.id);
  return formatQuestionRow(qRow, optRows);
}

function buildExportPayload(db) {
  const subjects = getSubjectsWithChapters(db).map(s => ({
    id: s.id,
    name: s.name,
    meta: s.meta,
    unit: s.unit,
    chapters: s.chapters,
    examSets: s.examSets || [],
    questions: getQuestionsForSubject(db, s.id)
  }));

  return {
    generatedAt: new Date().toISOString(),
    subjects
  };
}

function getAiChaptersAndQuestions(aiDb, subjectId, filters = {}) {
  if (!aiDb) return { chapters: [], questions: [] };
  const chRows = aiDb.prepare(`
    SELECT
      c.chapter_num AS id,
      c.title_en,
      c.title_vi,
      COUNT(q.id) AS count
    FROM chapters c
    LEFT JOIN questions q
      ON q.subject_id = c.subject_id AND q.chapter_num = c.chapter_num
    WHERE c.subject_id = ?
    GROUP BY c.id
    ORDER BY c.chapter_num ASC
  `).all(subjectId);

  const chapters = chRows.map(c => ({
    id: c.id,
    title: { en: c.title_en, vi: c.title_vi },
    count: c.count
  }));

  const clauses = ["subject_id = ?"];
  const params = [subjectId];
  if (filters.chapter != null && Number.isInteger(filters.chapter)) {
    clauses.push("chapter_num = ?");
    params.push(filters.chapter);
  }
  const qRows = aiDb
    .prepare(`SELECT * FROM questions WHERE ${clauses.join(" AND ")} ORDER BY chapter_num ASC, question_num ASC`)
    .all(...params);
  const optStmt = aiDb.prepare("SELECT * FROM options WHERE question_id = ? ORDER BY opt_index ASC");
  const questions = qRows.map(qRow => formatQuestionRow(qRow, optStmt.all(qRow.id), "ai"));

  return { chapters, questions };
}

function buildAiExportPayload(aiDb) {
  const subjects = {};
  if (aiDb) {
    const subjRows = aiDb.prepare("SELECT DISTINCT subject_id FROM chapters ORDER BY subject_id ASC").all();
    for (const row of subjRows) {
      subjects[row.subject_id] = getAiChaptersAndQuestions(aiDb, row.subject_id);
    }
  }
  return {
    generatedAt: new Date().toISOString(),
    subjects
  };
}

function sortMergedQuestions(qs) {
  return [...qs].sort((a, b) => {
    if (a.ch !== b.ch) return a.ch - b.ch;
    const oa = a.origin === "ai" ? 1 : 0;
    const ob = b.origin === "ai" ? 1 : 0;
    if (oa !== ob) return oa - ob;
    return a.n - b.n;
  });
}

function mergeSubjectWithAi(subject, aiEntry) {
  const aiChapters = aiEntry && Array.isArray(aiEntry.chapters) ? aiEntry.chapters : [];
  const aiQuestions = aiEntry && Array.isArray(aiEntry.questions) ? aiEntry.questions : [];
  const examQuestions = Array.isArray(subject.questions) ? subject.questions : null;

  const chMap = new Map();
  for (const c of subject.chapters || []) {
    chMap.set(c.id, {
      id: c.id,
      title: c.title,
      count: c.count || 0,
      examCount: c.count || 0,
      aiCount: 0
    });
  }
  for (const c of aiChapters) {
    if (chMap.has(c.id)) {
      const existing = chMap.get(c.id);
      existing.aiCount += c.count || 0;
      existing.count = existing.examCount + existing.aiCount;
    } else {
      chMap.set(c.id, {
        id: c.id,
        title: c.title,
        count: c.count || 0,
        examCount: 0,
        aiCount: c.count || 0
      });
    }
  }

  const chapters = Array.from(chMap.values()).sort((a, b) => a.id - b.id);
  const examCount = subject.questionCount != null
    ? subject.questionCount
    : (examQuestions ? examQuestions.length : chapters.reduce((acc, c) => acc + c.examCount, 0));
  const aiCount = aiQuestions.length > 0
    ? aiQuestions.length
    : aiChapters.reduce((acc, c) => acc + (c.count || 0), 0);

  const merged = {
    ...subject,
    examCount,
    aiCount,
    questionCount: examCount + aiCount,
    chapters
  };
  if (examQuestions !== null) {
    merged.questions = sortMergedQuestions([
      ...examQuestions.map(q => ({ ...q, origin: q.origin || "exam" })),
      ...aiQuestions.map(q => ({ ...q, origin: "ai" }))
    ]);
  }
  return merged;
}

function validateQuestionPayload(body) {
  if (!body || typeof body !== "object") return "Request body must be a JSON object.";
  if (!Number.isInteger(body.ch) || body.ch < 1) return "`ch` must be a positive integer.";
  if (!Number.isInteger(body.n) || body.n < 1) return "`n` must be a positive integer.";
  if (body.type !== "single" && body.type !== "multi") return "`type` must be 'single' or 'multi'.";
  if (body.flag != null && body.flag !== "corrected" && body.flag !== "typo") {
    return "`flag` must be 'corrected', 'typo', or null.";
  }
  if (!body.q || typeof body.q.en !== "string" || !body.q.en.trim() || typeof body.q.vi !== "string" || !body.q.vi.trim()) {
    return "`q.en` and `q.vi` must be non-empty strings.";
  }
  if (!Array.isArray(body.opts) || body.opts.length < 2) {
    return "`opts` must be an array with at least 2 options.";
  }
  for (let i = 0; i < body.opts.length; i++) {
    const o = body.opts[i];
    if (!o || typeof o.en !== "string" || !o.en.trim() || typeof o.vi !== "string" || !o.vi.trim()) {
      return `\`opts[${i}]\` must contain non-empty \`en\` and \`vi\` strings.`;
    }
  }
  if (!Array.isArray(body.ans) || body.ans.length === 0) {
    return "`ans` must be a non-empty array of 0-based option indices.";
  }
  const uniqueAns = new Set(body.ans);
  for (const idx of uniqueAns) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= body.opts.length) {
      return `\`ans\` index ${idx} is out of range for ${body.opts.length} options.`;
    }
  }
  if (body.type === "single" && uniqueAns.size !== 1) {
    return "`single` questions must have exactly 1 answer index.";
  }
  return null;
}

module.exports = {
  ROOT_DIR,
  DB_PATH,
  SCHEMA_PATH,
  BUNDLE_PATH,
  AI_DB_PATH,
  AI_SCHEMA_PATH,
  AI_BUNDLE_PATH,
  openDatabase,
  openAiDatabase,
  initSchema,
  initAiSchema,
  ensureExamSetsSchema,
  formatQuestionRow,
  getSubjectsWithChapters,
  getQuestionsForSubject,
  getQuestionById,
  buildExportPayload,
  getAiChaptersAndQuestions,
  buildAiExportPayload,
  sortMergedQuestions,
  mergeSubjectWithAi,
  validateQuestionPayload
};
