const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { ROOT_DIR, DB_PATH, openDatabase, initSchema } = require("../db/helpers");

function loadLegacyVars(filename, vars) {
  const fullPath = path.join(ROOT_DIR, filename);
  const code = fs.readFileSync(fullPath, "utf8");
  const expr = vars.map(v => `${v}: ${v}`).join(", ");
  return vm.runInNewContext(`${code}\n;({ ${expr} });`);
}

function main() {
  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
  }

  const iceEn = loadLegacyVars("questions.js", ["CHAPTERS", "QUESTIONS"]);
  const iceVi = loadLegacyVars("questions_vi.js", ["CHAPTERS_VI", "QUESTIONS_VI"]);
  const cnEn = loadLegacyVars("cn_questions.js", ["CN_CHAPTERS", "CN_QUESTIONS"]);
  const cnVi = loadLegacyVars("cn_questions_vi.js", ["CN_CHAPTERS_VI", "CN_QUESTIONS_VI"]);

  const db = openDatabase(DB_PATH);
  initSchema(db);

  const insertSubject = db.prepare(`
    INSERT INTO subjects (id, sort_order, name_en, name_vi, meta_en, meta_vi, unit_en, unit_vi)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertChapter = db.prepare(`
    INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
    VALUES (?, ?, ?, ?)
  `);

  const insertQuestion = db.prepare(`
    INSERT INTO questions (
      subject_id, chapter_num, question_num, type, flag,
      q_en, q_vi, exp_rule_en, exp_rule_vi,
      exp_wrong_en, exp_wrong_vi, exp_note_en, exp_note_vi
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, NULL)
  `);

  const insertOption = db.prepare(`
    INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
    VALUES (?, ?, ?, ?, ?)
  `);

  db.exec("BEGIN");
  try {
    insertSubject.run(
      "ice",
      1,
      "ICE",
      "Kỹ thuật truyền thông (ICE)",
      "Chapters 1–12 · Daotao.ai PDF + Extended Ch 2–6 + Google Form",
      "Chương 1–12 · PDF Daotao.ai + Đáp án mở rộng Ch 2–6 + Google Form",
      "Ch",
      "Chương"
    );
    insertSubject.run(
      "cn",
      2,
      "Computer Networks (IT3080/E)",
      "Mạng máy tính (IT3080/E)",
      "5 Past Exams & MOOC · Verified & Deduplicated",
      "5 đề thi cũ & MOOC · Đã xác minh & lọc trùng",
      "Part",
      "Phần"
    );

    const seedBank = (subjectId, enChapters, viChapters, enQuestions, viQuestions) => {
      for (const ch of enChapters) {
        const titleVi = viChapters[ch.id] || ch.title;
        insertChapter.run(subjectId, ch.id, ch.title, titleVi);
      }
      for (const q of enQuestions) {
        const key = `${q.ch}-${q.n}`;
        const vi = viQuestions[key];
        if (!vi) throw new Error(`Missing VI translation for ${subjectId} ${key}`);
        if (vi.opts.length !== q.opts.length) {
          throw new Error(`Option count mismatch for ${subjectId} ${key}`);
        }
        const res = insertQuestion.run(
          subjectId,
          q.ch,
          q.n,
          q.type,
          q.flag || null,
          q.q,
          vi.q,
          q.exp,
          vi.exp
        );
        const qId = Number(res.lastInsertRowid);
        const ansSet = new Set(q.ans);
        for (let i = 0; i < q.opts.length; i++) {
          insertOption.run(qId, i, q.opts[i], vi.opts[i], ansSet.has(i) ? 1 : 0);
        }
      }
    };

    seedBank("ice", iceEn.CHAPTERS, iceVi.CHAPTERS_VI, iceEn.QUESTIONS, iceVi.QUESTIONS_VI);
    seedBank("cn", cnEn.CN_CHAPTERS, cnVi.CN_CHAPTERS_VI, cnEn.CN_QUESTIONS, cnVi.CN_QUESTIONS_VI);

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const iceCount = db.prepare("SELECT COUNT(*) AS c FROM questions WHERE subject_id = 'ice'").get().c;
  const cnCount = db.prepare("SELECT COUNT(*) AS c FROM questions WHERE subject_id = 'cn'").get().c;
  db.close();

  console.log(`Migrated legacy data to ${DB_PATH}: ICE=${iceCount}, CN=${cnCount}, total=${iceCount + cnCount}`);
}

main();
