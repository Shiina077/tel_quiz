const fs = require("node:fs");
const path = require("node:path");
const { DB_PATH, openDatabase, initSchema } = require("../db/helpers");

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

function parseArgs(argv) {
  const args = { subject: null, file: null, replaceChapters: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--subject") args.subject = argv[++i];
    else if (argv[i] === "--file") args.file = argv[++i];
    else if (argv[i] === "--replace-chapters") args.replaceChapters = true;
  }
  if (!args.subject || !args.file) {
    console.error("Usage: node scripts/import-qbank.js --subject <id> --file <path> [--replace-chapters]");
    process.exit(1);
  }
  return args;
}

function pair(val) {
  if (val == null) return { vi: null, en: null };
  if (Array.isArray(val)) return { vi: String(val[0]), en: String(val[1]) };
  const s = String(val);
  return { vi: s, en: s };
}

// Replace ASCII `->` outside KaTeX math spans (`$$...$$` and `$...$`) with clean prose arrow `→`
function normalizeProseArrows(str) {
  if (typeof str !== "string" || !str.includes("->")) return str;
  const ddParts = str.split("$$");
  for (let k = 0; k < ddParts.length; k += 2) {
    const parts = ddParts[k].split("$");
    for (let i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/->/g, "→");
    }
    ddParts[k] = parts.join("$");
  }
  return ddParts.join("$$");
}

// Add \displaystyle to tall single-line inline `$...$` spans (never touch `$$...$$` blocks)
function enhanceDisplayStyle(str) {
  if (typeof str !== "string") return str;
  const hasDisplayBlock = str.includes("$$");
  const ddParts = str.split("$$");
  for (let k = 0; k < ddParts.length; k += 2) {
    const parts = ddParts[k].split("$");
    for (let i = 1; i < parts.length; i += 2) {
      let expr = parts[i].trim();
      if (expr.startsWith("\\displaystyle") || hasDisplayBlock) {
        parts[i] = expr;
        continue;
      }
      const isTall =
        expr.includes("\\int") ||
        expr.includes("\\sum") ||
        expr.includes("\\lim") ||
        expr.includes("\\begin{cases}") ||
        expr.includes("\\sqrt{\\frac") ||
        expr.includes("\\frac{\\sin") ||
        expr.includes("\\frac{\\cos") ||
        (parts.length === 3 && parts[0].trim() === "" && parts[2].trim() === "" && /\\frac\{/.test(expr));
      if (isTall) {
        parts[i] = `\\displaystyle ${expr}`;
      }
    }
    ddParts[k] = parts.join("$");
  }
  return ddParts.join("$$");
}

function classifyFlag(noteEn, noteVi, legacyFlag) {
  const en = noteEn || "";
  const vi = noteVi || "";
  if (/\bCORRECTION\b/i.test(en) || /Đính chính/i.test(vi)) {
    return "corrected";
  }
  if (/\b(typo|exam note|form note|form typo|cut off|garbled|missing option|ambigu|wrong sign|omits|not listed|flagged|error in pdf|misprint|incomplete)\b/i.test(en)) {
    return legacyFlag === "corrected" ? "corrected" : "typo";
  }
  return legacyFlag || null;
}

function cleanText(str) {
  return enhanceDisplayStyle(normalizeProseArrows(str));
}

// Curated piecewise upgrades for ICE Ch 2–6 items so math stays super crisp in KaTeX
function applyPiecewiseOverrides(subjectId, id, rec) {
  if (subjectId !== "ice") return rec;

  if (id === "2.11") {
    rec.q_en = "Given $\\displaystyle x(t) = \\operatorname{rect}(t) = \\begin{cases} 1, & -\\frac{1}{2} \\le t \\le \\frac{1}{2} \\\\ 0, & \\text{otherwise} \\end{cases}$, what is the amplitude spectrum $|X(f)|$?";
    rec.q_vi = "Cho $\\displaystyle x(t) = \\operatorname{rect}(t) = \\begin{cases} 1, & -\\frac{1}{2} \\le t \\le \\frac{1}{2} \\\\ 0, & \\text{ngược lại} \\end{cases}$. Phổ biên độ $|X(f)|$ là?";
  }

  if (id === "6.6") {
    rec.q_en = "For $\\displaystyle s(t) = \\begin{cases} t, & 0 \\le t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$, find the matched filter impulse response $h(t)$.";
    rec.q_vi = "Cho $\\displaystyle s(t) = \\begin{cases} t, & 0 \\le t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$. Đáp ứng xung bộ lọc phối hợp $h(t)$ là?";
    rec.opts = [
      { en: "$\\displaystyle h(t) = \\begin{cases} t, & 0 \\le t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle h(t) = \\begin{cases} t, & 0 \\le t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle h(t) = \\begin{cases} 1 - t, & 0 \\le t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle h(t) = \\begin{cases} 1 - t, & 0 \\le t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle h(t) = \\begin{cases} -t, & 0 \\le t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle h(t) = \\begin{cases} -t, & 0 \\le t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle h(t) = \\begin{cases} t - 1, & 0 \\le t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle h(t) = \\begin{cases} t - 1, & 0 \\le t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$" }
    ];
  }

  if (id === "6.14") {
    rec.q_en = "For $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\le t \\le T \\\\ 0, & \\text{otherwise} \\end{cases}$, define the matched filter ($A = 1$).";
    rec.q_vi = "Cho $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\le t \\le T \\\\ 0, & \\text{ngược lại} \\end{cases}$. Định nghĩa bộ lọc phối hợp ($A = 1$)?";
  }

  if (id === "6.15") {
    rec.q_en = "For $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\le t \\le T \\\\ 0, & \\text{otherwise} \\end{cases}$, find the matched filter output $y(t) = \\rho(t) * h(t)$.";
    rec.q_vi = "Cho $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\le t \\le T \\\\ 0, & \\text{ngược lại} \\end{cases}$. Đầu ra bộ lọc phối hợp $y(t) = \\rho(t) * h(t)$ là?";
    rec.opts = [
      { en: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2 T, & T < t \\le 2T \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2 T, & T < t \\le 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(T - t), & T < t \\le 2T \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(T - t), & T < t \\le 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(2T - t), & T < t \\le 2T \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(2T - t), & T < t \\le 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$" },
      { en: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(t - T), & T < t \\le 2T \\\\ 0, & \\text{otherwise} \\end{cases}$", vi: "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(t - T), & T < t \\le 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$" }
    ];
  }

  return rec;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const dataPath = path.resolve(args.file);
  const raw = JSON.parse(fs.readFileSync(dataPath, "utf8"));

  if (!Array.isArray(raw.items)) {
    throw new Error("Input JSON must contain an `items` array.");
  }

  const db = openDatabase(DB_PATH);
  initSchema(db);

  const subject = db.prepare("SELECT id FROM subjects WHERE id = ?").get(args.subject);
  if (!subject) {
    throw new Error(`Subject '${args.subject}' not found in database. Seed it first.`);
  }

  // Determine chapters affected by this import
  const chNums = Array.from(new Set(raw.items.map(it => Number(String(it.id).split(".")[0])))).sort((a, b) => a - b);

  // Snapshot existing questions in affected chapters (for fallback exp and broken-item safeguard like 2.14)
  const legacyByKey = new Map();
  const existingOptStmt = db.prepare("SELECT * FROM options WHERE question_id = ? ORDER BY opt_index ASC");
  for (const ch of chNums) {
    const rows = db.prepare("SELECT * FROM questions WHERE subject_id = ? AND chapter_num = ?").all(args.subject, ch);
    for (const r of rows) {
      legacyByKey.set(`${r.chapter_num}.${r.question_num}`, {
        row: r,
        opts: existingOptStmt.all(r.id)
      });
    }
  }

  const upsertChapter = db.prepare(`
    INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(subject_id, chapter_num) DO NOTHING
  `);

  const insertQuestion = db.prepare(`
    INSERT INTO questions (
      subject_id, chapter_num, question_num, type, flag,
      q_en, q_vi, exp_rule_en, exp_rule_vi,
      exp_wrong_en, exp_wrong_vi, exp_note_en, exp_note_vi,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(subject_id, chapter_num, question_num) DO UPDATE SET
      type = excluded.type,
      flag = excluded.flag,
      q_en = excluded.q_en,
      q_vi = excluded.q_vi,
      exp_rule_en = excluded.exp_rule_en,
      exp_rule_vi = excluded.exp_rule_vi,
      exp_wrong_en = excluded.exp_wrong_en,
      exp_wrong_vi = excluded.exp_wrong_vi,
      exp_note_en = excluded.exp_note_en,
      exp_note_vi = excluded.exp_note_vi,
      updated_at = datetime('now')
  `);

  const getQuestionId = db.prepare("SELECT id FROM questions WHERE subject_id = ? AND chapter_num = ? AND question_num = ?");
  const deleteOptions = db.prepare("DELETE FROM options WHERE question_id = ?");
  const insertOption = db.prepare(`
    INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
    VALUES (?, ?, ?, ?, ?)
  `);

  let preservedCount = 0;
  let upgradedMultiCount = 0;
  let legacyExpFallbackCount = 0;

  db.exec("BEGIN");
  try {
    // Ensure chapter rows exist (preserve existing short "Ch X: ..." titles if already present)
    if (raw.ch && typeof raw.ch === "object") {
      for (const [chKey, titleVal] of Object.entries(raw.ch)) {
        const chNum = Number(chKey);
        const t = pair(titleVal);
        upsertChapter.run(args.subject, chNum, `Ch ${chNum}: ${t.en}`, `Chương ${chNum}: ${t.vi}`);
      }
    }

    if (args.replaceChapters) {
      const delCh = db.prepare("DELETE FROM questions WHERE subject_id = ? AND chapter_num = ?");
      for (const ch of chNums) {
        delCh.run(args.subject, ch);
      }
    }

    for (const item of raw.items) {
      const [chStr, nStr] = String(item.id).split(".");
      const ch = Number(chStr);
      const n = Number(nStr);
      if (!Number.isInteger(ch) || !Number.isInteger(n)) {
        throw new Error(`Invalid item id: ${item.id}`);
      }

      const legacy = legacyByKey.get(`${ch}.${n}`);
      const optKeys = LETTERS.filter(L => item.o && Object.prototype.hasOwnProperty.call(item.o, L));
      const hasMissingPlaceholder = optKeys.some(L => {
        const p = pair(item.o[L]);
        return p.en.includes("[MISSING_IN_PDF]") || p.vi.includes("[MISSING_IN_PDF]");
      });
      const hasNoAnswer = !Array.isArray(item.a) || item.a.length === 0;

      let rec;
      if (hasMissingPlaceholder || hasNoAnswer) {
        // Safeguard: keep valid legacy stem/options/answer (e.g., ICE 2.14) and enrich explanation
        if (!legacy) {
          throw new Error(`Item ${item.id} has missing placeholder or empty answer and no legacy row exists.`);
        }
        preservedCount++;
        const ans = legacy.opts.filter(o => o.is_correct === 1).map(o => o.opt_index);
        rec = {
          type: legacy.row.type,
          flag: "typo",
          q_en: legacy.row.q_en,
          q_vi: legacy.row.q_vi,
          opts: legacy.opts.map(o => ({ en: o.text_en, vi: o.text_vi })),
          ans,
          exp_rule_en:
            item.id === "2.14" && args.subject === "ice"
              ? "General rule for $y(t) = x(at - b)$: time shift $b$ preserves energy, while time scaling $a$ gives $E_y = E / |a|$. Here $a = 2 \\Rightarrow E_y = E/2$."
              : legacy.row.exp_rule_en,
          exp_rule_vi:
            item.id === "2.14" && args.subject === "ice"
              ? "Công thức tổng quát với $y(t) = x(at - b)$: dịch thời gian $b$ không làm đổi năng lượng, co giãn trục thời gian theo $a$ cho $E_y = E / |a|$. Ở đây $a = 2 \\Rightarrow E_y = E/2$."
              : legacy.row.exp_rule_vi,
          exp_wrong_en:
            item.id === "2.14" && args.subject === "ice"
              ? "A ($E$): ignores time compression factor $a = 2$; C ($E/4$): mistakenly divides by $a^2$ instead of $|a|$; D ($2E$): multiplies by $2$ instead of dividing (corresponds to expansion $a = 1/2$)."
              : null,
          exp_wrong_vi:
            item.id === "2.14" && args.subject === "ice"
              ? "A ($E$): bỏ qua hệ số nén thời gian $a = 2$; C ($E/4$): chia nhầm cho $a^2$ thay vì $|a|$; D ($2E$): nhân $2$ thay vì chia $2$ (tương ứng giãn thời gian $a = 1/2$)."
              : null,
          exp_note_en:
            item.id === "2.14" && args.subject === "ice"
              ? "Kept the complete legacy question stem/options because the extended JSON had a garbled denominator `(2t-3)/?` and a missing option D."
              : null,
          exp_note_vi:
            item.id === "2.14" && args.subject === "ice"
              ? "Giữ nguyên đề và đáp án đầy đủ từ bản cũ vì JSON mở rộng bị lỗi mẫu số `(2t-3)/?` và thiếu phương án D."
              : null
        };
      } else {
        const qPair = pair(item.q);
        const ePair = pair(item.e);
        const wPair = pair(item.w);
        const nPair = pair(item.n);

        const ans = item.a.map(letter => {
          const idx = optKeys.indexOf(letter);
          if (idx === -1) throw new Error(`Item ${item.id} answer '${letter}' not in options ${optKeys.join(",")}`);
          return idx;
        });

        let type = item.t === "m" ? "multi" : "single";
        let noteEn = nPair.en ? cleanText(nPair.en) : null;
        let noteVi = nPair.vi ? cleanText(nPair.vi) : null;

        // Avoid stray literal `$` in prose notes (e.g., ICE 4.8 OCR note "hiển thị '$1', '2'")
        if (item.id === "4.8" && args.subject === "ice" && noteVi) {
          noteVi = noteVi.replace("'$1'", "'\\u00241'").replace("'\\u00241'", "'1 (lỗi ký hiệu)'");
        }

        if (type === "single" && ans.length > 1) {
          type = "multi";
          upgradedMultiCount++;
          if (item.p) {
            const pEn = `Preferred key if single-choice UI: ${item.p}.`;
            const pVi = `Đáp án ưu tiên nếu giao diện chỉ chọn 1: ${item.p}.`;
            noteEn = noteEn ? `${noteEn} ${pEn}` : pEn;
            noteVi = noteVi ? `${noteVi} ${pVi}` : pVi;
          }
        }

        let ruleEn = ePair.en ? cleanText(ePair.en) : null;
        let ruleVi = ePair.vi ? cleanText(ePair.vi) : null;
        const wrongEn = wPair.en ? cleanText(wPair.en) : null;
        const wrongVi = wPair.vi ? cleanText(wPair.vi) : null;

        // If JSON omitted both `e` and `w`, fall back to legacy explanation when stem clearly matches (e.g., 6.4, 6.8)
        if (!ruleEn && !wrongEn && legacy && legacy.row.exp_rule_en) {
          ruleEn = legacy.row.exp_rule_en;
          ruleVi = legacy.row.exp_rule_vi;
          legacyExpFallbackCount++;
        }

        // Smart flag classification: avoid falsely flagging routine cross-reference notes
        const flag = classifyFlag(noteEn, noteVi, legacy ? legacy.row.flag : null);

        rec = {
          type,
          flag,
          q_en: cleanText(qPair.en),
          q_vi: cleanText(qPair.vi),
          opts: optKeys.map(L => {
            const op = pair(item.o[L]);
            return { en: cleanText(op.en), vi: cleanText(op.vi) };
          }),
          ans,
          exp_rule_en: ruleEn,
          exp_rule_vi: ruleVi,
          exp_wrong_en: wrongEn,
          exp_wrong_vi: wrongVi,
          exp_note_en: noteEn,
          exp_note_vi: noteVi
        };

        rec = applyPiecewiseOverrides(args.subject, String(item.id), rec);
      }

      insertQuestion.run(
        args.subject,
        ch,
        n,
        rec.type,
        rec.flag,
        rec.q_en,
        rec.q_vi,
        rec.exp_rule_en,
        rec.exp_rule_vi,
        rec.exp_wrong_en,
        rec.exp_wrong_vi,
        rec.exp_note_en,
        rec.exp_note_vi
      );

      const { id: qId } = getQuestionId.get(args.subject, ch, n);
      deleteOptions.run(qId);
      const ansSet = new Set(rec.ans);
      rec.opts.forEach((opt, idx) => {
        insertOption.run(qId, idx, opt.en, opt.vi, ansSet.has(idx) ? 1 : 0);
      });
    }

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const counts = {};
  for (const ch of chNums) {
    counts[`Ch${ch}`] = db.prepare("SELECT COUNT(*) AS c FROM questions WHERE subject_id = ? AND chapter_num = ?").get(args.subject, ch).c;
  }
  const totalSubject = db.prepare("SELECT COUNT(*) AS c FROM questions WHERE subject_id = ?").get(args.subject).c;
  db.close();

  console.log(`Imported ${raw.items.length} items into '${args.subject}' (chapters ${chNums.join(", ")}).`);
  console.log(`  Chapter counts:`, counts, `| Total '${args.subject}': ${totalSubject}`);
  console.log(`  Safeguards: preserved=${preservedCount}, upgradedToMulti=${upgradedMultiCount}, legacyExpFallback=${legacyExpFallbackCount}`);
}

main();
