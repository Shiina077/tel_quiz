const fs = require("node:fs");
const path = require("node:path");
const { DB_PATH, openDatabase } = require("../db/helpers");

const SCRATCH_DIR = "C:\\Users\\ADMIN\\.gemini\\antigravity\\brain\\0533d0e6-b558-48b1-80df-9fb2c0da49a8\\scratch";

const SE_SUBJECT = {
  id: "se",
  sort_order: 3,
  name_en: "Software Engineering (IT3180/IT4082E)",
  name_vi: "Công nghệ phần mềm (IT3180/IT4082E)",
  meta_en: "LMS Ch 1–9, IT4082E Practice, 20242 Midterm & 20252 Sample Final · Official UML diagrams",
  meta_vi: "LMS Ch 1–9, Ôn tập IT4082E, Giữa kỳ 20242 & Đề mẫu 20252 · Kèm hình UML gốc",
  unit_en: "Ch",
  unit_vi: "Chương"
};

const SE_CHAPTERS = [
  { num: 1, en: "Ch 1: Overview of SE", vi: "Chương 1: Tổng quan CNPM" },
  { num: 2, en: "Ch 2: Software Lifecycle", vi: "Chương 2: Vòng đời phần mềm" },
  { num: 3, en: "Ch 3: Agile Methodology", vi: "Chương 3: Phương pháp Agile" },
  { num: 4, en: "Ch 4: Project Management", vi: "Chương 4: Quản lý dự án" },
  { num: 5, en: "Ch 5: Configuration Mgmt", vi: "Chương 5: Quản lý cấu hình" },
  { num: 6, en: "Ch 6: Requirements Eng.", vi: "Chương 6: Kỹ nghệ yêu cầu" },
  { num: 7, en: "Ch 7: Software Design", vi: "Chương 7: Thiết kế phần mềm" },
  { num: 8, en: "Ch 8: Software Construction", vi: "Chương 8: Xây dựng phần mềm" },
  { num: 9, en: "Ch 9: Quality Assurance", vi: "Chương 9: Đảm bảo chất lượng" },
  { num: 10, en: "Ch 10: 20252 Sample Final", vi: "Chương 10: Đề mẫu 20252" }
];

function ensureImagePathColumn(db) {
  const cols = db.prepare("PRAGMA table_info(questions)").all();
  if (!cols.some(c => c.name === "image_path")) {
    db.exec("ALTER TABLE questions ADD COLUMN image_path TEXT;");
    console.log("Added column questions.image_path");
  }
}

function main() {
  const allItems = [];
  for (let i = 1; i <= 5; i++) {
    const p = path.join(SCRATCH_DIR, `se_bilingual_shard${i}.json`);
    if (!fs.existsSync(p)) {
      throw new Error(`Missing shard file: ${p}`);
    }
    const items = JSON.parse(fs.readFileSync(p, "utf8"));
    if (!Array.isArray(items)) throw new Error(`Invalid shard array in ${p}`);
    allItems.push(...items);
  }

  // Sort deterministically by chapter & question number
  allItems.sort((a, b) => (a.ch - b.ch) || (a.n - b.n));

  const db = openDatabase(DB_PATH);
  ensureImagePathColumn(db);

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
      SE_SUBJECT.id, SE_SUBJECT.sort_order,
      SE_SUBJECT.name_en, SE_SUBJECT.name_vi,
      SE_SUBJECT.meta_en, SE_SUBJECT.meta_vi,
      SE_SUBJECT.unit_en, SE_SUBJECT.unit_vi
    );

    const insCh = db.prepare(`
      INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
      VALUES ('se', ?, ?, ?)
      ON CONFLICT(subject_id, chapter_num) DO UPDATE SET
        title_en = excluded.title_en,
        title_vi = excluded.title_vi
    `);
    for (const c of SE_CHAPTERS) {
      insCh.run(c.num, c.en, c.vi);
    }

    // Replace all existing SE questions cleanly (keeps ICE & CN untouched)
    db.prepare("DELETE FROM questions WHERE subject_id = 'se'").run();

    const insQ = db.prepare(`
      INSERT INTO questions (
        subject_id, chapter_num, question_num, type, flag,
        q_en, q_vi,
        exp_rule_en, exp_rule_vi,
        exp_wrong_en, exp_wrong_vi,
        exp_note_en, exp_note_vi,
        image_path
      ) VALUES ('se', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insOpt = db.prepare(`
      INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
      VALUES (?, ?, ?, ?, ?)
    `);

    const byCh = {};
    let withImg = 0;
    let flagged = 0;
    for (const q of allItems) {
      const ruleEn = q.exp?.rule?.en || null;
      const ruleVi = q.exp?.rule?.vi || null;
      const wrongEn = q.exp?.wrong?.en || null;
      const wrongVi = q.exp?.wrong?.vi || null;
      const noteEn = q.exp?.note?.en || null;
      const noteVi = q.exp?.note?.vi || null;
      const img = q.image || null;
      if (img) withImg++;
      if (q.flag) flagged++;
      byCh[q.ch] = (byCh[q.ch] || 0) + 1;

      const res = insQ.run(
        q.ch, q.n, q.type, q.flag || null,
        q.q.en.trim(), q.q.vi.trim(),
        ruleEn, ruleVi, wrongEn, wrongVi, noteEn, noteVi,
        img
      );
      const qId = Number(res.lastInsertRowid);
      const ansSet = new Set(q.ans);
      q.opts.forEach((o, i) => {
        insOpt.run(qId, i, o.en.trim(), o.vi.trim(), ansSet.has(i) ? 1 : 0);
      });
    }

    db.exec("COMMIT");
    console.log(`Imported SE subject: ${allItems.length} questions (${withImg} with official UML/PERT diagrams, ${flagged} flagged)`);
    console.log("Per-chapter counts:", JSON.stringify(byCh));
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    db.close();
  }
}

main();
