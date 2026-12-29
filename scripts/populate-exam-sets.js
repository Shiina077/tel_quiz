const { DB_PATH, openDatabase, ensureExamSetsSchema } = require("../db/helpers");

const EXAM_SETS = [
  // ICE (1 preserved exam/review form)
  { id: "ice_google_form", subject_id: "ice", sort_order: 1, en: "ICE Google Form Review", vi: "Đề ôn tập Google Form (ICE)", duration_min: 60 },
  // Software Engineering (3 preserved past/practice papers)
  { id: "se_20252_sample", subject_id: "se", sort_order: 1, en: "20252 Sample Final (IT4082E)", vi: "Đề mẫu cuối kỳ 20252 (IT4082E)", duration_min: 55 },
  { id: "se_gk242", subject_id: "se", sort_order: 2, en: "Midterm 20242 (IT3180/E)", vi: "Giữa kỳ 20242 (IT3180/E)", duration_min: 25 },
  { id: "se_otn", subject_id: "se", sort_order: 3, en: "IT4082E Practice Exam", vi: "Đề ôn tập trắc nghiệm IT4082E", duration_min: 60 },
  // Embedded Systems (1 real 2025 Final Exam)
  { id: "es_final_2025", subject_id: "es", sort_order: 1, en: "Final Exam 2025 (IT4210/IT4210E)", vi: "Đề thi cuối kỳ 2025 (IT4210/IT4210E)", duration_min: 35 }
];

// Deterministic [chapter_num, question_num, exam_order] tuples (self-contained, no scratch dependency)
const SE_EXAM_MAPS = {"se_20252_sample":[[10,1,1],[10,2,2],[10,3,3],[10,4,4],[10,5,5],[10,6,6],[10,7,7],[10,8,8],[10,9,9],[10,10,10],[10,11,11],[10,12,12],[10,13,13],[10,14,14],[10,15,15],[10,16,16],[10,17,17],[10,18,18],[10,19,19],[10,20,20],[10,21,21],[10,22,22],[10,23,23],[10,24,24],[10,25,25],[10,26,26],[10,27,27],[10,28,28],[10,29,29],[10,30,30],[10,31,31],[10,32,32],[10,33,33],[10,34,34],[10,35,35],[10,36,36],[10,37,37],[10,38,38],[10,39,39],[10,40,40],[10,41,41],[10,42,42],[10,43,43],[10,44,44],[10,45,45],[10,46,46],[10,47,47],[10,48,48],[10,49,49],[10,50,50],[10,51,51],[10,52,52],[10,53,53],[10,54,54]],"se_gk242":[[1,34,1],[1,35,2],[2,30,3],[7,71,4],[4,34,5],[5,51,6],[7,72,7],[7,73,8],[7,74,9],[7,75,10],[3,43,11],[4,35,12],[4,36,13],[1,36,14],[4,37,15],[7,76,16],[7,77,17],[3,44,18],[3,45,19],[6,58,20],[1,37,21],[1,38,22],[5,52,23]],"se_otn":[[1,1,1],[1,2,2],[1,3,3],[1,4,4],[1,5,5],[1,6,6],[1,7,7],[3,1,8],[3,2,9],[3,3,10],[3,4,11],[3,5,12],[4,1,13],[4,2,14],[4,3,15],[4,4,16],[4,5,17],[4,6,18],[4,7,19],[4,8,20],[5,1,21],[5,2,22],[5,3,23],[5,4,24],[5,5,25],[5,6,26],[5,7,27],[5,8,28],[5,9,29],[5,10,30],[6,1,31],[6,2,32],[6,3,33],[6,4,34],[6,5,35],[6,6,36],[6,7,37],[6,8,38],[6,9,39],[6,10,40],[6,11,41],[7,1,42],[7,2,43],[7,3,44],[7,4,45],[7,5,46],[7,6,47],[7,7,48],[7,8,49],[7,9,50],[7,10,51],[7,11,52],[7,12,53],[7,13,54],[7,14,55],[7,15,56],[8,1,57],[8,2,58],[8,3,59],[8,4,60],[8,5,61],[8,6,62],[8,7,63],[8,8,64],[9,1,65],[9,2,66],[9,3,67]]};

// Exact Jun 12, 2025 LMS PDF page order (pages 2-7)
const ES_FINAL_2025_MAP = [[4,4,1],[5,4,2],[5,2,3],[3,4,4],[3,7,5],[3,3,6],[3,6,7],[3,10,8],[7,3,9],[3,1,10],[4,3,11],[7,4,12],[7,1,13],[3,5,14],[5,8,15],[7,2,16],[5,1,17],[4,5,18],[5,3,19],[4,2,20],[5,5,21],[7,5,22],[4,1,23],[2,1,24],[5,6,25],[5,7,26],[3,9,27],[1,1,28],[3,2,29],[3,8,30]];

function main() {
  const db = openDatabase(DB_PATH);
  ensureExamSetsSchema(db);

  db.exec("BEGIN");
  try {
    const upEs = db.prepare(`
      INSERT INTO exam_sets (id, subject_id, sort_order, title_en, title_vi, duration_min)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        subject_id = excluded.subject_id,
        sort_order = excluded.sort_order,
        title_en = excluded.title_en,
        title_vi = excluded.title_vi,
        duration_min = excluded.duration_min
    `);
    for (const e of EXAM_SETS) {
      upEs.run(e.id, e.subject_id, e.sort_order, e.en, e.vi, e.duration_min);
    }

    // Clear existing tags only for ice, se, es (keeps cn untouched)
    db.prepare("UPDATE questions SET exam_set_id = NULL, exam_order = NULL WHERE subject_id IN ('ice', 'se', 'es')").run();

    const tagStmt = db.prepare(`
      UPDATE questions SET exam_set_id = ?, exam_order = ?
      WHERE subject_id = ? AND chapter_num = ? AND question_num = ?
    `);

    // 1. ICE: Ch 12 Google Form (89 Qs)
    const ice12 = db.prepare("SELECT chapter_num, question_num FROM questions WHERE subject_id = 'ice' AND chapter_num = 12 ORDER BY question_num").all();
    ice12.forEach((r, idx) => {
      tagStmt.run("ice_google_form", idx + 1, "ice", r.chapter_num, r.question_num);
    });

    // 2. SE: 20252 Sample Final (54), Midterm 20242 (23), IT4082E Practice (67)
    for (const [esId, tuples] of Object.entries(SE_EXAM_MAPS)) {
      for (const [ch, n, ord] of tuples) {
        const res = tagStmt.run(esId, ord, "se", ch, n);
        if (res.changes !== 1) throw new Error(`SE missing target ${esId} Ch${ch} Q${n}`);
      }
    }

    // 3. ES: Final Exam 2025 (30 Qs in original PDF order)
    for (const [ch, n, ord] of ES_FINAL_2025_MAP) {
      const res = tagStmt.run("es_final_2025", ord, "es", ch, n);
      if (res.changes !== 1) throw new Error(`ES missing target es_final_2025 Ch${ch} Q${n}`);
    }

    db.exec("COMMIT");

    const summary = db.prepare(`
      SELECT e.subject_id, e.id, COUNT(q.id) AS cnt
      FROM exam_sets e
      LEFT JOIN questions q ON q.exam_set_id = e.id AND q.subject_id = e.subject_id
      GROUP BY e.id
      ORDER BY e.subject_id, e.sort_order
    `).all();
    console.log("Populated exam sets across all subjects:");
    summary.forEach(r => console.log(`  ${r.subject_id} | ${r.id}: ${r.cnt} Qs`));
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    db.close();
  }
}

main();
