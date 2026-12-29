const { DB_PATH, openDatabase, ensureExamSetsSchema } = require("../db/helpers");

const CN_CHAPTERS = [
  { num: 1, en: "Ch 1: Concept of Computer Networks", vi: "Chương 1: Khái niệm Mạng máy tính" },
  { num: 2, en: "Ch 2: Physical Layer", vi: "Chương 2: Tầng Vật lý" },
  { num: 3, en: "Ch 3: Data Link Layer", vi: "Chương 3: Tầng Liên kết dữ liệu" },
  { num: 4, en: "Ch 4: Network Layer", vi: "Chương 4: Tầng Mạng" },
  { num: 5, en: "Ch 5: Transport Layer", vi: "Chương 5: Tầng Giao vận" },
  { num: 6, en: "Ch 6: Application Layer", vi: "Chương 6: Tầng Ứng dụng" }
];

const CN_EXAM_SETS = [
  { id: "cn_part1", sort_order: 1, en: "Final 2022-2 (IT3080E)", vi: "Cuối kỳ 2022-2 (IT3080E)", duration_min: 45 },
  { id: "cn_part2", sort_order: 2, en: "MOOC IT3080 (2022-1)", vi: "MOOC IT3080 (2022-1)", duration_min: 35 },
  { id: "cn_part3", sort_order: 3, en: "Midterm Key B (IT)", vi: "Giữa kỳ Đề B (IT)", duration_min: 35 },
  { id: "cn_part4", sort_order: 4, en: "IT3080E (21/6/2022)", vi: "IT3080E (21/6/2022)", duration_min: 25 },
  { id: "cn_part5", sort_order: 5, en: "Final Kíp 3.1 (2022-1)", vi: "Cuối kỳ Kíp 3.1 (2022-1)", duration_min: 45 }
];

// Deterministic classification keyed by original (examPart, originalQNum) -> targetChapter (1..6)
// Aligned strictly with Slide/New Slide (Ch 1-5) and Old Slide/Chapter 6 (Application Layer).
const CHAPTER_MAP = {
  // Part 1: Final 2022-2 (IT3080E) — 45 Qs
  "cn_part1:1": 4,  "cn_part1:2": 6,  "cn_part1:3": 1,  "cn_part1:4": 3,  "cn_part1:5": 1,
  "cn_part1:6": 3,  "cn_part1:7": 3,  "cn_part1:8": 6,  "cn_part1:9": 3,  "cn_part1:10": 2,
  "cn_part1:11": 5, "cn_part1:12": 4, "cn_part1:13": 3, "cn_part1:14": 1, "cn_part1:15": 4,
  "cn_part1:16": 3, "cn_part1:17": 4, "cn_part1:18": 4, "cn_part1:19": 3, "cn_part1:20": 5,
  "cn_part1:21": 5, "cn_part1:22": 3, "cn_part1:23": 3, "cn_part1:24": 6, "cn_part1:25": 2,
  "cn_part1:26": 6, "cn_part1:27": 1, "cn_part1:28": 4, "cn_part1:29": 4, "cn_part1:30": 3,
  "cn_part1:31": 1, "cn_part1:32": 5, "cn_part1:33": 6, "cn_part1:34": 1, "cn_part1:35": 1,
  "cn_part1:36": 6, "cn_part1:37": 4, "cn_part1:38": 5, "cn_part1:39": 1, "cn_part1:40": 3,
  "cn_part1:41": 4, "cn_part1:42": 4, "cn_part1:43": 4, "cn_part1:44": 4, "cn_part1:45": 3,

  // Part 2: MOOC IT3080 (2022-1) — 31 Qs
  "cn_part2:1": 1,  "cn_part2:2": 1,  "cn_part2:3": 2,  "cn_part2:4": 2,  "cn_part2:5": 2,
  "cn_part2:6": 3,  "cn_part2:7": 2,  "cn_part2:8": 3,  "cn_part2:9": 3,  "cn_part2:10": 4,
  "cn_part2:11": 4, "cn_part2:12": 3, "cn_part2:13": 4, "cn_part2:14": 4, "cn_part2:15": 4,
  "cn_part2:16": 4, "cn_part2:17": 4, "cn_part2:18": 4, "cn_part2:19": 4, "cn_part2:20": 4,
  "cn_part2:21": 4, "cn_part2:22": 4, "cn_part2:23": 5, "cn_part2:24": 5, "cn_part2:25": 4,
  "cn_part2:26": 4, "cn_part2:27": 1, "cn_part2:28": 1, "cn_part2:29": 1, "cn_part2:30": 4,
  "cn_part2:31": 3,

  // Part 3: Midterm Key B (IT) — 35 Qs
  "cn_part3:1": 1,  "cn_part3:2": 1,  "cn_part3:3": 1,  "cn_part3:4": 4,  "cn_part3:5": 3,
  "cn_part3:6": 3,  "cn_part3:7": 4,  "cn_part3:8": 1,  "cn_part3:9": 1,  "cn_part3:10": 4,
  "cn_part3:11": 3, "cn_part3:12": 4, "cn_part3:13": 4, "cn_part3:14": 3, "cn_part3:15": 4,
  "cn_part3:16": 3, "cn_part3:17": 3, "cn_part3:18": 3, "cn_part3:19": 3, "cn_part3:20": 1,
  "cn_part3:21": 4, "cn_part3:22": 4, "cn_part3:23": 3, "cn_part3:24": 3, "cn_part3:25": 1,
  "cn_part3:26": 3, "cn_part3:27": 4, "cn_part3:28": 4, "cn_part3:29": 4, "cn_part3:30": 4,
  "cn_part3:31": 4, "cn_part3:32": 4, "cn_part3:33": 4, "cn_part3:34": 4, "cn_part3:35": 4,

  // Part 4: IT3080E (21/6/2022) — 20 Qs
  "cn_part4:1": 5,  "cn_part4:2": 1,  "cn_part4:3": 1,  "cn_part4:4": 1,  "cn_part4:5": 1,
  "cn_part4:6": 1,  "cn_part4:7": 2,  "cn_part4:8": 2,  "cn_part4:9": 3,  "cn_part4:10": 3,
  "cn_part4:11": 3, "cn_part4:12": 3, "cn_part4:13": 3, "cn_part4:14": 3, "cn_part4:15": 4,
  "cn_part4:16": 4, "cn_part4:17": 4, "cn_part4:18": 4, "cn_part4:19": 4, "cn_part4:20": 4,

  // Part 5: Final Kíp 3.1 (2022-1) — 40 Qs
  "cn_part5:1": 3,  "cn_part5:2": 1,  "cn_part5:3": 4,  "cn_part5:4": 4,  "cn_part5:5": 1,
  "cn_part5:6": 4,  "cn_part5:7": 5,  "cn_part5:8": 5,  "cn_part5:9": 3,  "cn_part5:10": 1,
  "cn_part5:11": 6, "cn_part5:12": 1, "cn_part5:13": 3, "cn_part5:14": 6, "cn_part5:15": 2,
  "cn_part5:16": 1, "cn_part5:17": 4, "cn_part5:18": 4, "cn_part5:19": 5, "cn_part5:20": 4,
  "cn_part5:21": 2, "cn_part5:22": 5, "cn_part5:23": 3, "cn_part5:24": 3, "cn_part5:25": 1,
  "cn_part5:26": 6, "cn_part5:27": 3, "cn_part5:28": 3, "cn_part5:29": 3, "cn_part5:30": 4,
  "cn_part5:31": 4, "cn_part5:32": 4, "cn_part5:33": 1, "cn_part5:34": 4, "cn_part5:35": 4,
  "cn_part5:36": 3, "cn_part5:37": 2, "cn_part5:38": 6, "cn_part5:39": 4, "cn_part5:40": 6
};

function main() {
  const db = openDatabase(DB_PATH);
  ensureExamSetsSchema(db);

  const expectedCount = Object.keys(CHAPTER_MAP).length;
  if (expectedCount !== 171) {
    throw new Error(`Expected 171 entries in CHAPTER_MAP, got ${expectedCount}`);
  }

  db.exec("BEGIN");
  try {
    // 1. Update CN subject metadata & unit label
    db.prepare(`
      UPDATE subjects SET
        meta_en = ?,
        meta_vi = ?,
        unit_en = 'Ch',
        unit_vi = 'Chương'
      WHERE id = 'cn'
    `).run(
      "Chapters 1–6 · 5 Past Exams in Timed Mock · Written Problems Lab",
      "Chương 1–6 · 5 đề thi cũ trong Thi thử · Phòng lab Tự luận"
    );

    // 2. Upsert the 5 preserved past exam sets
    const upEs = db.prepare(`
      INSERT INTO exam_sets (id, subject_id, sort_order, title_en, title_vi, duration_min)
      VALUES (?, 'cn', ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        sort_order = excluded.sort_order,
        title_en = excluded.title_en,
        title_vi = excluded.title_vi,
        duration_min = excluded.duration_min
    `);
    for (const e of CN_EXAM_SETS) {
      upEs.run(e.id, e.sort_order, e.en, e.vi, e.duration_min);
    }

    // 3. Upsert the 6 real course chapters (safe to do before reassigning questions)
    const upCh = db.prepare(`
      INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
      VALUES ('cn', ?, ?, ?)
      ON CONFLICT(subject_id, chapter_num) DO UPDATE SET
        title_en = excluded.title_en,
        title_vi = excluded.title_vi
    `);
    for (const c of CN_CHAPTERS) {
      upCh.run(c.num, c.en, c.vi);
    }

    // 4. Fetch all existing CN questions and compute their stable (examSetId, examOrder)
    const rows = db.prepare(`
      SELECT id, chapter_num, question_num, exam_set_id, exam_order
      FROM questions
      WHERE subject_id = 'cn'
      ORDER BY id ASC
    `).all();
    if (rows.length !== 171) {
      throw new Error(`Expected 171 CN questions in DB, found ${rows.length}`);
    }

    const plan = rows.map(r => {
      const esId = r.exam_set_id || `cn_part${r.chapter_num}`;
      const esOrd = r.exam_order ?? r.question_num;
      const key = `${esId}:${esOrd}`;
      const newCh = CHAPTER_MAP[key];
      if (!newCh) {
        throw new Error(`Missing CHAPTER_MAP entry for ${key} (id=${r.id})`);
      }
      return { id: r.id, esId, esOrd, newCh };
    });

    // Order within each target chapter deterministically by original exam set & question order
    plan.sort((a, b) => {
      if (a.newCh !== b.newCh) return a.newCh - b.newCh;
      if (a.esId !== b.esId) return a.esId.localeCompare(b.esId);
      return a.esOrd - b.esOrd;
    });

    const nextNumByCh = {};
    const assignments = plan.map(p => {
      nextNumByCh[p.newCh] = (nextNumByCh[p.newCh] || 0) + 1;
      return { ...p, newN: nextNumByCh[p.newCh] };
    });

    // 5. Phase A: move question_num to temporary negative range to avoid UNIQUE collisions
    const moveTemp = db.prepare(`
      UPDATE questions
      SET question_num = ?, exam_set_id = ?, exam_order = ?
      WHERE id = ?
    `);
    for (const a of assignments) {
      moveTemp.run(-a.id, a.esId, a.esOrd, a.id);
    }

    // 6. Phase B: assign final (chapter_num, question_num)
    const moveFinal = db.prepare(`
      UPDATE questions
      SET chapter_num = ?, question_num = ?, updated_at = datetime('now')
      WHERE id = ?
    `);
    for (const a of assignments) {
      moveFinal.run(a.newCh, a.newN, a.id);
    }

    db.exec("COMMIT");

    const chCounts = db.prepare(`
      SELECT chapter_num, COUNT(*) AS cnt FROM questions
      WHERE subject_id = 'cn' GROUP BY chapter_num ORDER BY chapter_num
    `).all();
    const esCounts = db.prepare(`
      SELECT exam_set_id, COUNT(*) AS cnt FROM questions
      WHERE subject_id = 'cn' GROUP BY exam_set_id ORDER BY exam_set_id
    `).all();
    console.log("Refactored 171 CN questions into Chapters 1–6.");
    console.log("By chapter:", JSON.stringify(chCounts));
    console.log("By exam set:", JSON.stringify(esCounts));
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    db.close();
  }
}

main();
