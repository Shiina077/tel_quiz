const fs = require("node:fs");
const path = require("node:path");
const { AI_DB_PATH, openAiDatabase, initAiSchema } = require("../db/helpers");

const SEED_PATH = path.join(__dirname, "data", "es_ai_questions.json");

const ES_AI_CHAPTERS = [
  { num: 3, en: "Ch 3: ARM Cortex-M4 & STM32F4", vi: "Chương 3: ARM Cortex-M4 & STM32F4" },
  { num: 4, en: "Ch 4: Serial Communication", vi: "Chương 4: Truyền thông nối tiếp" },
  { num: 5, en: "Ch 5: Real-World Interfacing", vi: "Chương 5: Ghép nối thế giới thực" },
  { num: 6, en: "Ch 6: Power Saving Modes", vi: "Chương 6: Chế độ tiết kiệm năng lượng" },
  { num: 7, en: "Ch 7: Embedded OS & Graphics", vi: "Chương 7: Hệ điều hành nhúng & Đồ họa" }
];

function main() {
  if (!fs.existsSync(SEED_PATH)) {
    throw new Error(`Missing AI seed file: ${SEED_PATH}`);
  }
  const items = JSON.parse(fs.readFileSync(SEED_PATH, "utf8"));
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Invalid AI seed array");
  }

  const db = openAiDatabase(AI_DB_PATH);
  initAiSchema(db);

  db.exec("BEGIN");
  try {
    const insCh = db.prepare(`
      INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
      VALUES ('es', ?, ?, ?)
      ON CONFLICT(subject_id, chapter_num) DO UPDATE SET
        title_en = excluded.title_en,
        title_vi = excluded.title_vi
    `);
    for (const c of ES_AI_CHAPTERS) {
      insCh.run(c.num, c.en, c.vi);
    }

    // Replace only ES AI questions (preserves any future subjects' AI questions)
    db.prepare("DELETE FROM questions WHERE subject_id = 'es'").run();

    const insQ = db.prepare(`
      INSERT INTO questions (
        subject_id, chapter_num, question_num, type,
        q_en, q_vi,
        exp_rule_en, exp_rule_vi,
        exp_wrong_en, exp_wrong_vi,
        slide_ref, image_path
      ) VALUES ('es', ?, ?, 'single', ?, ?, ?, ?, ?, ?, ?, NULL)
    `);
    const insOpt = db.prepare(`
      INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
      VALUES (?, ?, ?, ?, ?)
    `);

    const byCh = {};
    for (const q of items) {
      byCh[q.ch] = (byCh[q.ch] || 0) + 1;
      const res = insQ.run(
        q.ch, q.n,
        q.q.en.trim(), q.q.vi.trim(),
        q.exp.rule.en.trim(), q.exp.rule.vi.trim(),
        q.exp.wrong.en.trim(), q.exp.wrong.vi.trim(),
        (q.slideRef || "").trim()
      );
      const qid = res.lastInsertRowid;
      const ansSet = new Set(q.ans);
      q.opts.forEach((o, idx) => {
        insOpt.run(qid, idx, o.en.trim(), o.vi.trim(), ansSet.has(idx) ? 1 : 0);
      });
    }

    db.exec("COMMIT");
    console.log(`Imported ${items.length} AI-generated Embedded Systems (es) questions into ${AI_DB_PATH}.`);
    console.log("By chapter:", JSON.stringify(byCh));
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    const totals = db.prepare(
      "SELECT subject_id, COUNT(*) AS cnt FROM questions GROUP BY subject_id ORDER BY subject_id"
    ).all();
    console.log("AI DB totals:", JSON.stringify(totals));
    db.close();
  }
}

main();
