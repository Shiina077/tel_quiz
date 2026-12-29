#!/usr/bin/env node
/**
 * Drop-in zero-dependency Node.js 24 importer for Database Systems (IT3292/IT3090).
 *
 * Usage inside tel_quiz (after copying files):
 *   node scripts/import-db.js
 *
 * Optional flags (useful for standalone dry-runs):
 *   node import-db.js --db <path-to-sqlite> --file <path-to-db_questions.json>
 */
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

function parseArgs(argv) {
  const args = { dbPath: null, filePath: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--db" && argv[i + 1]) args.dbPath = path.resolve(argv[++i]);
    else if (argv[i] === "--file" && argv[i + 1]) args.filePath = path.resolve(argv[++i]);
  }
  return args;
}

function resolveDataFile(explicitPath) {
  if (explicitPath) return explicitPath;
  const candidates = [
    path.join(__dirname, "data", "db_questions.json"),
    path.join(__dirname, "db_questions.json")
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(`Could not find db_questions.json. Tried:\n  - ${candidates.join("\n  - ")}`);
}

function resolveDb(explicitDbPath) {
  if (explicitDbPath) {
    fs.mkdirSync(path.dirname(explicitDbPath), { recursive: true });
    const db = new DatabaseSync(explicitDbPath);
    db.exec("PRAGMA foreign_keys = ON;");
    return { db, dbPath: explicitDbPath };
  }
  const helpersPath = path.join(__dirname, "..", "db", "helpers.js");
  if (fs.existsSync(helpersPath)) {
    const { DB_PATH, openDatabase, ensureExamSetsSchema } = require(helpersPath);
    const db = openDatabase(DB_PATH);
    if (typeof ensureExamSetsSchema === "function") ensureExamSetsSchema(db);
    return { db, dbPath: DB_PATH };
  }
  throw new Error("Could not locate tel_quiz db/helpers.js. Pass --db <sqlitePath> for standalone runs.");
}

function ensureColumns(db) {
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
  if (!cols.some(c => c.name === "image_path")) {
    db.exec("ALTER TABLE questions ADD COLUMN image_path TEXT;");
  }
  if (!cols.some(c => c.name === "exam_set_id")) {
    db.exec("ALTER TABLE questions ADD COLUMN exam_set_id TEXT REFERENCES exam_sets(id) ON DELETE SET NULL;");
  }
  if (!cols.some(c => c.name === "exam_order")) {
    db.exec("ALTER TABLE questions ADD COLUMN exam_order INTEGER;");
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_questions_exam_set ON questions(exam_set_id, exam_order);");
}

function importDatabaseQuestions({ dbPath, filePath }) {
  const dataFile = resolveDataFile(filePath);
  const payload = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  const subj = payload.subject;
  if (!subj || !subj.id) throw new Error("Invalid payload: missing subject.id");

  const { db, dbPath: resolvedDbPath } = resolveDb(dbPath);
  ensureColumns(db);

  db.exec("BEGIN");
  try {
    db.prepare(`
      INSERT INTO subjects (id, sort_order, name_en, name_vi, meta_en, meta_vi, unit_en, unit_vi)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        sort_order = excluded.sort_order,
        name_en = excluded.name_en,
        name_vi = excluded.name_vi,
        meta_en = excluded.meta_en,
        meta_vi = excluded.meta_vi,
        unit_en = excluded.unit_en,
        unit_vi = excluded.unit_vi
    `).run(
      subj.id, subj.sort_order,
      subj.name_en, subj.name_vi,
      subj.meta_en, subj.meta_vi,
      subj.unit_en, subj.unit_vi
    );

    // Replace only this subject's data idempotently; leave all other subjects untouched.
    db.prepare("DELETE FROM questions WHERE subject_id = ?").run(subj.id);
    db.prepare("DELETE FROM chapters WHERE subject_id = ?").run(subj.id);
    db.prepare("DELETE FROM exam_sets WHERE subject_id = ?").run(subj.id);

    const insCh = db.prepare(`
      INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
      VALUES (?, ?, ?, ?)
    `);
    for (const c of payload.chapters || []) {
      insCh.run(subj.id, c.num, c.en, c.vi);
    }

    const insEs = db.prepare(`
      INSERT INTO exam_sets (id, subject_id, sort_order, title_en, title_vi, duration_min)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const es of payload.exam_sets || []) {
      insEs.run(es.id, subj.id, es.sort_order, es.title_en, es.title_vi, es.duration_min);
    }

    const insQ = db.prepare(`
      INSERT INTO questions (
        subject_id, chapter_num, question_num, type, flag,
        q_en, q_vi,
        exp_rule_en, exp_rule_vi,
        exp_wrong_en, exp_wrong_vi,
        exp_note_en, exp_note_vi,
        image_path, exam_set_id, exam_order, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    `);
    const insOpt = db.prepare(`
      INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
      VALUES (?, ?, ?, ?, ?)
    `);

    const byCh = {};
    const byEs = {};
    let withImg = 0;

    for (const q of payload.questions || []) {
      const res = insQ.run(
        subj.id,
        q.ch,
        q.n,
        q.type,
        q.flag || null,
        q.q.en,
        q.q.vi,
        q.exp?.rule?.en || null,
        q.exp?.rule?.vi || null,
        q.exp?.wrong?.en || null,
        q.exp?.wrong?.vi || null,
        q.exp?.note?.en || null,
        q.exp?.note?.vi || null,
        q.image || null,
        q.examSetId || null,
        q.examOrder ?? null
      );
      const qId = Number(res.lastInsertRowid);
      const ansSet = new Set(q.ans || []);
      q.opts.forEach((opt, idx) => {
        insOpt.run(qId, idx, opt.en, opt.vi, ansSet.has(idx) ? 1 : 0);
      });
      byCh[q.ch] = (byCh[q.ch] || 0) + 1;
      if (q.examSetId) byEs[q.examSetId] = (byEs[q.examSetId] || 0) + 1;
      if (q.image) withImg++;
    }

    db.exec("COMMIT");
    return {
      dbPath: resolvedDbPath,
      dataFile,
      subjectId: subj.id,
      total: (payload.questions || []).length,
      withImg,
      byCh,
      byEs
    };
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    db.close();
  }
}

if (require.main === module) {
  const args = parseArgs(process.argv.slice(2));
  const summary = importDatabaseQuestions(args);
  console.log(`Imported '${summary.subjectId}' from ${summary.dataFile}`);
  console.log(`  DB: ${summary.dbPath}`);
  console.log(`  Total questions: ${summary.total} (${summary.withImg} with SVG diagrams)`);
  console.log(`  By chapter:`, JSON.stringify(summary.byCh));
  console.log(`  By exam_set:`, JSON.stringify(summary.byEs));
}

module.exports = { importDatabaseQuestions };
