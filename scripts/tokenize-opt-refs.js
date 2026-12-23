const { DB_PATH, openDatabase, getQuestionsForSubject } = require("../db/helpers");

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const DRY_RUN = process.argv.includes("--dry-run");

// Protect existing {{OPT:n}} tokens AND KaTeX math (`$$...$$` and `$...$`)
function transformOutsideMath(str, fn) {
  if (typeof str !== "string" || !str) return str;
  const ddParts = str.split("$$");
  for (let k = 0; k < ddParts.length; k += 2) {
    const parts = ddParts[k].split("$");
    for (let i = 0; i < parts.length; i += 2) {
      parts[i] = fn(parts[i]);
    }
    ddParts[k] = parts.join("$");
  }
  return ddParts.join("$$");
}

function makeTok(letter, maxOpts) {
  const idx = LETTERS.indexOf(letter);
  if (idx < 0 || idx >= maxOpts) return letter;
  return `{{OPT:${idx}}}`;
}

function replaceLetterList(listStr, maxOpts) {
  // Replace standalone A..H tokens inside a small matched letter list (e.g., "A, B, and C" or "B, D")
  return listStr.replace(/\b([A-H])\b/g, (m, L) => {
    const idx = LETTERS.indexOf(L);
    return idx >= 0 && idx < maxOpts ? `{{OPT:${idx}}}` : m;
  });
}

function tokenizeProse(seg, maxOpts, isOptionField = false, ctxKey = "") {
  if (!seg) return seg;
  const validRange = `A-${LETTERS[Math.min(maxOpts, 8) - 1]}`;
  const LR = `[${validRange}]`;

  // Temporarily shield already-tokenized placeholders and known non-option proper nouns
  const shields = [];
  const shield = text => {
    const id = `__SHD_${shields.length}__`;
    shields.push(text);
    return id;
  };

  let s = seg;
  // 0. Shield existing {{OPT:n}}
  s = s.replace(/\{\{OPT:\d+\}\}/g, shield);

  // 1. Shield specific non-option proper nouns / units / acronyms
  s = s.replace(/\b(Class|Key|Đề|Host|Node|Type|Part|Phần|Loại|Grade|Section|Appendix|Figure|Fig\.?|Table|Bảng|Hình|Plan|Group|Nhóm|Path|Side|End|Point|Peer|Router|Switch|Port|Cổng|Server|Client|User|Station|Channel|Kênh|Band|Block|Khối|Code|Mã)\s+([A-H])\b/gi, shield);
  // Shield TCP/host peer phrasing like "của B", "B's", "A's" in CN 1.38
  if (ctxKey === "cn 1.38") return seg;
  // Shield "A → port" / "B → port" / "A→port" / "B→port"
  s = s.replace(/\b([A-H])\s*→\s*(?:port|cổng)/gi, shield);
  // Shield numeric byte units like "1000 B", "558 B", "1 B", "20 B" or "B/frag", "B/mảnh"
  s = s.replace(/\d\s*B\b/g, shield);
  s = s.replace(/\bB\/(?:frag|mảnh|packet|gói|s|sec)\b/g, shield);
  // Shield "A-law", "B-frame", "C-band", etc.
  s = s.replace(/\b([A-H])-(?:law|frame|band|mode|channel|weighting|type|class|rate)\b/gi, shield);
  // Shield "options A–D" range shorthand
  s = s.replace(/\b(options?|phương án|đáp án)\s+A[–-]D\b/gi, shield);

  if (isOptionField) {
    // Only replace explicit cross-option references inside option text (e.g., ICE 5.8 "Both A and B", ICE 10.15 "labeling in A")
    if (ctxKey === "ice 5.8") {
      s = s.replace(new RegExp(`(Both|Cả hai)\\s+(${LR})\\s+(and|và)\\s+(${LR})(?=$|[\\s.,;:])`, "gi"), (_, w1, l1, w2, l2) => `${w1} ${makeTok(l1, maxOpts)} ${w2} ${makeTok(l2, maxOpts)}`);
    } else if (ctxKey === "ice 10.15") {
      s = s.replace(new RegExp(`(labeling in|gán nhãn ở|cách gán nhãn ở|nhãn ở)\\s+(${LR})(?=$|[\\s.,;:])`, "gi"), (_, w1, l1) => `${w1} ${makeTok(l1, maxOpts)}`);
    }
    return s.replace(/__SHD_(\d+)__/g, (_, i) => shields[Number(i)]);
  }

  // ---- High-precision explanation rules (strictly outside math) ----

  // 2. Bracketed/braced answer key lists: [A, C], [A, C, D], {A, D}, [B]
  s = s.replace(new RegExp(`(\\[|\\{)(${LR}(?:\\s*,\\s*${LR})*)(\\]|\\})`, "g"), (_, o, inner, c) => `${o}${replaceLetterList(inner, maxOpts)}${c}`);

  // 3. Explicit English/Vietnamese option-keyword + single or list of letters (avoid \b after Vietnamese accented chars!)
  const kwListRe = new RegExp(
    `(^|[\\s(;,])(Options?|Choices?|Answers?|Phương án|Đáp án|Lựa chọn|Mục|ý|nhãn ở|cách gán nhãn ở|gán nhãn ở|labeling in)\\s+(${LR}(?:(?:\\s*,\\s*|\\s+(?:and|or|và|hoặc)\\s+)${LR})+)(?=$|[^A-Za-zÀ-ỹ])`,
    "gi"
  );
  s = s.replace(kwListRe, (_, pre, kw, list) => `${pre}${kw} ${replaceLetterList(list, maxOpts)}`);
  const kwRe = new RegExp(
    `(^|[\\s(;,])(Options?|Choices?|Answers?|Phương án|Đáp án|Lựa chọn|Mục|ý|nhãn ở|cách gán nhãn ở|gán nhãn ở|labeling in)\\s+("?)(${LR})(\\3)(?=$|[^A-Za-zÀ-ỹ])`,
    "gi"
  );
  s = s.replace(kwRe, (m, pre, kw, q, L, q2) => {
    if (!/^[A-H]$/.test(L)) return m;
    return `${pre}${kw} ${q}${makeTok(L, maxOpts)}${q2}`;
  });
  // Handle Key "A" / khóa "A" / đặt là A / wrongly graded D (use boundary safe for Vietnamese đ/Đ)
  s = s.replace(new RegExp(`(^|[\\s(;,])(Key|key|khóa|graded|đặt là)\\s+("?)(${LR})(\\3)(?=$|[^A-Za-zÀ-ỹ])`, "g"),
    (m, pre, kw, q, L, q2) => (/^[A-H]$/.test(L) ? `${pre}${kw} ${q}${makeTok(L, maxOpts)}${q2}` : m));

  // 4. Label-leading colon pattern at start of string/line/semicolon/period/parenthesis:
  //    "A:", "B, D:", "A, C:", "C (14 Hz):", "A (DSSS):", "B (MEO):", "A/B:"
  //    Note: do NOT restrict (..) to exclude $ so "B ($E_{s_1} = 100T$):" is caught when re-run before math split? No, we split math first, so handle B () pattern too!
  const leadLabelRe = new RegExp(
    `(^|[\\n;.]\\s*|\\s–\\s|\\s—\\s|-\\s+)(${LR}(?:(?:\\s*,\\s*|\\s*/\\s*|\\s+(?:and|và)\\s+)${LR})*)(\\s*(?:\\([^)]{0,45}\\))?\\s*:)`,
    "g"
  );
  s = s.replace(leadLabelRe, (_, pre, list, post) => `${pre}${replaceLetterList(list, maxOpts)}${post}`);
  // Also catch "B (" right before a math span when the original full string had `B ($...$):`
  s = s.replace(new RegExp(`(^|[\\n;.]\\s*)(${LR})(\\s*\\($)`, "g"), (_, pre, L, post) => `${pre}${makeTok(L, maxOpts)}${post}`);
  // And plain start-of-string "B (" when followed by math split boundary (i.e. empty after paren)
  s = s.replace(new RegExp(`(^|[\\n;.]\\s*)(${LR})(\\s*\\(\\s*$)`, "g"), (_, pre, L, post) => `${pre}${makeTok(L, maxOpts)}${post}`);

  // 5. Bullet / leading single letter before dash/em-dash/colon-free phrasing: "- A is ...", "- B ($10...)", "A — ...", "B — ..."
  s = s.replace(new RegExp(`(^|[\\n;]\\s*)(-\\s+)(${LR})(?=\\s+(?:is|are|là|có|đúng|sai|true|false|—|–|handles|directly|describes|gives|uses|requires|chỉ|không|đáp|phương|\\())`, "g"),
    (_, pre, bul, L) => `${pre}${bul}${makeTok(L, maxOpts)}`);
  s = s.replace(new RegExp(`(^|[\\n;]\\s*)(${LR})(\\s+[—–]\\s+)`, "g"),
    (_, pre, L, dash) => `${pre}${makeTok(L, maxOpts)}${dash}`);

  // 6. Parenthesized option references: "(A)", "(B)", "(A true, B false)", "(C đúng, B sai)", "(A và C)", "(A, B)", "(only D)", "(chỉ D)"
  s = s.replace(new RegExp(`\\((${LR}(?:(?:\\s*,\\s*|\\s*/\\s*|\\s+(?:and|or|và|hoặc)\\s+)${LR})*)\\)`, "g"),
    (_, list) => `(${replaceLetterList(list, maxOpts)})`);
  s = s.replace(new RegExp(`\\(([^()]{0,40})\\)`, "g"), (full, inner) => {
    // Only touch parenthesized notes clearly talking about option truth/selection/labels
    if (!/\b(true|false|đúng|sai|only|chỉ|both|cả|and|và|not|không|prefer|ưu tiên|matching|match|equals|bằng|see|xem|giống|khớp|min|nhỏ nhất|lớn nhất|max)\b/i.test(inner)) {
      return full;
    }
    const updated = inner.replace(new RegExp(`(^|[\\s,;])(${LR})(?=$|[\\s,;:])`, "g"), (m, pre, L) => `${pre}${makeTok(L, maxOpts)}`);
    return `(${updated})`;
  });

  // 7. Inline conjunction / clause patterns referring to option letters (safe against article "A ")
  //    e.g., "A and B", "B and C", "A, B, and C", "A, B, C", "A và C", "B, C, D", "A/B" (only for option label references like "A/B labels")
  s = s.replace(new RegExp(`(^|[\\s(;,])(${LR}(?:\\s*,\\s*${LR})*(?:\\s*,?\\s+(?:and|or|và|hoặc)\\s+${LR}))(?=\\s*(?:$|[.,;:!?)]|\\b(?:are|is|were|both|all|là|đều|đúng|sai|true|false|satisfy|hold|give|yield|match|differ|have|has|fail|belong|describe|occur|show|cùng|có|thỏa|không|được|chỉ|làm|chính)))`, "g"),
    (_, pre, list) => `${pre}${replaceLetterList(list, maxOpts)}`);

  // Comma-only lists of 2+ option letters when followed by clear option-predicate words
  s = s.replace(new RegExp(`(^|[\\s(;,])(${LR}(?:\\s*,\\s*${LR})+)(?=\\s*(?:$|[.,;:!?)—–]|\\b(?:are|is|là|đều|đúng|sai|true|false|belong|fail|omit|miss|correspond|confuse|give|cùng|chỉ|không|được|chính|có|thỏa|như|vẫn)))`, "g"),
    (_, pre, list) => `${pre}${replaceLetterList(list, maxOpts)}`);

  // 8. Single-letter verbs/conclusions:
  //    "only D", "chỉ D", "is A", "là B", "Thus A", "Vậy A đúng", "Therefore C", "prefer A", "ưu tiên A", "select C", "chọn B",
  //    "marks D", "keyed D", "ticked D", "picked D", "UI: A", "answer: B", "Đáp án: C", "chỉ A/B/C/D"
  s = s.replace(new RegExp(`\\b(only|chỉ|prefer|ưu tiên|select|selected|choose|chosen|chọn|marks?|marked|keyed|ticked|picked|picks|gives?|implies|means|yields?|is|was|becomes?|tức|vậy|thus|therefore|hence|so|do đó|vì vậy|Answer:|Đáp án:|UI:|key:|đáp án là|kết quả là)\\s+(${LR})(?=\\s*(?:$|[.,;:!?()—–]|\\b(?:is|are|was|true|false|đúng|sai|instead|thay|here|ở|as|là|only|duy|first|trước|matches?|matching|khớp|corresponds?|tương|if|nếu|when|khi|which|mà|because|vì|since|với|with|for|cho|holds?|to|by|in|on|still|vẫn|also|cũng|not|không)))`, "gi"),
    (m, kw, L) => {
      // Guard English indefinite article "is a" (lowercase already excluded by LR being uppercase)
      if (/^(is|was|so|key)$/i.test(kw) && !/^[A-H]$/.test(L)) return m;
      return `${kw} ${makeTok(L, maxOpts)}`;
    });

  // Catch trailing "chỉ A", "chỉ có A", "chỉ D là", "vậy A đúng", "A đúng", "B sai", "C is true", "D is false"
  s = s.replace(new RegExp(`(^|[\\s(;,])(${LR})\\s+(is|are|là|đúng|sai|true|false|merely|directly|holds?|fails?|omits?|misses?|only|giữ|nói|ghi|nhầm|dùng|cho|cũng|vẫn|tương|thuộc|mô tả|không|chỉ|lại|bị|phải|sai|đạt|chưa|bảo|lấy|đi)(?=\\b|[^A-Za-zÀ-ỹ])`, "g"),
    (m, pre, L, verb) => {
      // Prevent English article "A " before lowercase non-verb words (our verb list has only option-describing words,
      // but double-guard "A " before common prose? None of these start prose nouns except "is/are/..." which never follow article "a"!)
      return `${pre}${makeTok(L, maxOpts)} ${verb}`;
    });

  // Catch standalone "Option A" style after "vs"/"vs."/"than"/"over"/"unlike"/"instead of"/"thay vì"/"so với"/"ngoài"/"trừ"/"như"
  s = s.replace(new RegExp(`\\b(vs\\.?|versus|than|over|unlike|instead of|thay vì|so với|ngoài|trừ|như|hoặc|or|and|và|both|cả)\\s+(${LR})(?=\\s*(?:$|[.,;:!?()—–]|\\b(?:and|or|và|hoặc|is|are|là|đúng|sai|true|false|would|has|have|gives|does|doesn|will|only|chỉ|here|with|which|because)))`, "gi"),
    (m, kw, L) => {
      if (L === "A" && /^(and|or)$/i.test(kw)) return m; // avoid rare "and A" if ambiguous
      return `${kw} ${makeTok(L, maxOpts)}`;
    });

  // Catch "A/B" when followed by "labels"/"options"/"answers"/"nhãn"/"đáp án"/"phương án"
  s = s.replace(new RegExp(`\\b(${LR})\\s*/\\s*(${LR})(?=\\s+(?:labels?|options?|answers?|choices?|nhãn|đáp án|phương án|ý))`, "gi"),
    (_, l1, l2) => `${makeTok(l1, maxOpts)}/${makeTok(l2, maxOpts)}`);

  // Restore shielded tokens
  return s.replace(/__SHD_(\d+)__/g, (_, i) => shields[Number(i)]);
}

function main() {
  const db = openDatabase(DB_PATH);
  const subjects = ["ice", "cn"];

  const updOpt = db.prepare("UPDATE options SET text_en = ?, text_vi = ? WHERE question_id = ? AND opt_index = ?");
  const updQ = db.prepare(`
    UPDATE questions SET
      exp_rule_en = ?, exp_rule_vi = ?,
      exp_wrong_en = ?, exp_wrong_vi = ?,
      exp_note_en = ?, exp_note_vi = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `);

  let totalFieldsChanged = 0;
  let totalTokensInserted = 0;
  const cnChanges = [];
  const optChanges = [];
  const sampleIce = [];
  const leftovers = [];

  const leftoverRe = /(?:^|[\n;.]\s*)(?:[A-D]\s*:|\([A-D]\))|\b(?:Option|Options|Choice|Phương án|Đáp án)\s+[A-D]\b/i;

  if (!DRY_RUN) db.exec("BEGIN");
  try {
    for (const subj of subjects) {
      const qs = getQuestionsForSubject(db, subj);
      for (const q of qs) {
        const ctxKey = `${subj} ${q.ch}.${q.n}`;
        const maxOpts = q.opts.length;

        // 1. Options
        q.opts.forEach((opt, i) => {
          const newEn = transformOutsideMath(opt.en, seg => tokenizeProse(seg, maxOpts, true, ctxKey));
          const newVi = transformOutsideMath(opt.vi, seg => tokenizeProse(seg, maxOpts, true, ctxKey));
          if (newEn !== opt.en || newVi !== opt.vi) {
            totalFieldsChanged++;
            optChanges.push({ ctxKey, idx: i, enBefore: opt.en, enAfter: newEn, viAfter: newVi });
            if (!DRY_RUN) updOpt.run(newEn, newVi, q.id, i);
          }
        });

        // 2. Explanations
        const fields = ["rule", "wrong", "note"];
        const nextExp = { rule: {}, wrong: {}, note: {} };
        let qChanged = false;
        let qTokCount = 0;
        for (const f of fields) {
          for (const lang of ["en", "vi"]) {
            const orig = q.exp[f][lang];
            if (orig == null) {
              nextExp[f][lang] = null;
              continue;
            }
            const next = transformOutsideMath(orig, seg => tokenizeProse(seg, maxOpts, false, ctxKey));
            nextExp[f][lang] = next;
            if (next !== orig) {
              qChanged = true;
              totalFieldsChanged++;
              const added = (next.match(/\{\{OPT:\d+\}\}/g) || []).length - (orig.match(/\{\{OPT:\d+\}\}/g) || []).length;
              totalTokensInserted += Math.max(0, added);
              qTokCount += Math.max(0, added);
            }
            // Check leftovers outside math & outside {{OPT:n}}
            const stripped = next.replace(/\{\{OPT:\d+\}\}/g, "");
            transformOutsideMath(stripped, seg => {
              if (leftoverRe.test(seg)) {
                leftovers.push({ loc: `${ctxKey}.exp.${f}.${lang}`, snippet: seg.slice(0, 120).replace(/\n/g, " ") });
              }
              return seg;
            });
          }
        }

        if (qChanged) {
          if (subj === "cn") {
            cnChanges.push({ ctxKey, nextExp, orig: q.exp });
          } else if (["1.8", "1.13", "2.6", "2.9", "3.7", "3.9", "5.8", "7.2", "10.15", "11.12", "12.1", "12.9"].includes(`${q.ch}.${q.n}`)) {
            sampleIce.push({ ctxKey, qTokCount, ruleEn: nextExp.rule.en, wrongEn: nextExp.wrong.en, noteEn: nextExp.note.en });
          }
          if (!DRY_RUN) {
            updQ.run(
              nextExp.rule.en, nextExp.rule.vi,
              nextExp.wrong.en, nextExp.wrong.vi,
              nextExp.note.en, nextExp.note.vi,
              q.id
            );
          }
        }
      }
    }
    if (!DRY_RUN) db.exec("COMMIT");
  } catch (err) {
    if (!DRY_RUN) db.exec("ROLLBACK");
    throw err;
  }

  db.close();

  console.log(`Mode: ${DRY_RUN ? "DRY RUN" : "APPLIED"}`);
  console.log(`Fields changed: ${totalFieldsChanged}, Tokens inserted: ${totalTokensInserted}`);
  console.log(`\nOption field changes (${optChanges.length}):`);
  optChanges.forEach(c => console.log(`  ${c.ctxKey} opt[${c.idx}]: "${c.enBefore}" -> "${c.enAfter}" | VI: "${c.viAfter}"`));
  console.log(`\nCN explanation changes (${cnChanges.length}):`);
  cnChanges.forEach(c => console.log(`  ${c.ctxKey}:`, JSON.stringify(c.nextExp).slice(0, 260)));
  console.log(`\nRemaining leftover suspects (${leftovers.length}):`);
  leftovers.slice(0, 40).forEach(l => console.log(`  - ${l.loc}: ${l.snippet}`));
  if (sampleIce.length) {
    console.log(`\nSample ICE tokenized (${sampleIce.length}):`);
    sampleIce.forEach(s => console.log(`  [${s.ctxKey}] (+${s.qTokCount} toks) wrong=${(s.wrongEn || "").slice(0, 120)} | note=${(s.noteEn || "").slice(0, 100)}`));
  }
}

main();
