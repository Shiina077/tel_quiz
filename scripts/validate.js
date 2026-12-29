const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {
  ROOT_DIR,
  DB_PATH,
  BUNDLE_PATH,
  AI_DB_PATH,
  AI_BUNDLE_PATH,
  openDatabase,
  openAiDatabase,
  buildExportPayload,
  buildAiExportPayload
} = require("../db/helpers");

const ctrlRe = /[\x00-\x08\x0b\x0c\x0e-\x1f]/;

function checkBalancedBraces(loc, expr, errors) {
  let depth = 0;
  for (let j = 0; j < expr.length; j++) {
    if (expr[j] === "\\" && (expr[j + 1] === "{" || expr[j + 1] === "}")) {
      j++;
      continue;
    }
    if (expr[j] === "{") depth++;
    else if (expr[j] === "}") depth--;
    if (depth < 0) break;
  }
  if (depth !== 0) {
    errors.push(`UNBALANCED_BRACES ${loc}: ${expr.slice(0, 100)}`);
  }
}

function checkTextField(loc, text, errors, maxOpts = 8) {
  if (typeof text !== "string" || !text.trim()) {
    errors.push(`EMPTY ${loc}`);
    return 0;
  }
  if (ctrlRe.test(text)) {
    errors.push(`CONTROL_CHAR ${loc}: ${JSON.stringify(text.slice(0, 80))}`);
  }
  if (text.includes("[MISSING_IN_PDF]")) {
    errors.push(`PLACEHOLDER ${loc}`);
  }
  // Validate {{OPT:idx}} dynamic option-letter tokens
  const strippedOpt = text.replace(/\{\{OPT:(\d+)\}\}/g, (_, idxStr) => {
    const idx = Number(idxStr);
    if (!Number.isInteger(idx) || idx < 0 || idx >= maxOpts) {
      errors.push(`INVALID_OPT_TOKEN ${loc}: {{OPT:${idxStr}}} (maxOpts=${maxOpts})`);
    }
    return "";
  });
  if (strippedOpt.includes("{{OPT:")) {
    errors.push(`MALFORMED_OPT_TOKEN ${loc}: ${text.slice(0, 100)}`);
  }
  // Check $$...$$ display math blocks first
  const ddMatches = text.match(/\$\$/g) || [];
  if (ddMatches.length % 2 !== 0) {
    errors.push(`ODD_DOUBLE_DOLLARS (${ddMatches.length}) ${loc}: ${text.slice(0, 100)}`);
    return 0;
  }
  let spans = 0;
  const ddParts = text.split("$$");
  for (let k = 0; k < ddParts.length; k++) {
    if (k % 2 === 1) {
      spans++;
      const expr = ddParts[k];
      if (!expr.trim()) {
        errors.push(`EMPTY_DISPLAY_MATH ${loc}`);
        continue;
      }
      if (expr.includes("$")) {
        errors.push(`NESTED_DOLLAR_IN_DISPLAY ${loc}`);
      }
      checkBalancedBraces(loc, expr, errors);
    } else {
      const seg = ddParts[k];
      const dollars = (seg.match(/\$/g) || []).length;
      if (dollars % 2 !== 0) {
        errors.push(`ODD_DOLLARS (${dollars}) ${loc}: ${seg.slice(0, 100)}`);
        continue;
      }
      const parts = seg.split("$");
      for (let i = 1; i < parts.length; i += 2) {
        spans++;
        const expr = parts[i];
        if (!expr.trim()) {
          errors.push(`EMPTY_MATH ${loc}`);
          continue;
        }
        checkBalancedBraces(loc, expr, errors);
      }
    }
  }
  return spans;
}

function main() {
  const errors = [];
  let mathSpans = 0;

  if (!fs.existsSync(DB_PATH)) {
    console.error(`Missing database: ${DB_PATH}`);
    process.exit(1);
  }
  const db = openDatabase(DB_PATH);

  // 1. SQLite integrity & FK check
  const integrity = db.prepare("PRAGMA integrity_check").get();
  if (!integrity || integrity.integrity_check !== "ok") {
    errors.push(`SQLITE_INTEGRITY: ${JSON.stringify(integrity)}`);
  }
  const fkErrors = db.prepare("PRAGMA foreign_key_check").all();
  if (fkErrors.length > 0) {
    errors.push(`SQLITE_FK: ${JSON.stringify(fkErrors)}`);
  }

  // 2. Build payload from SQLite and inspect every question
  const payload = buildExportPayload(db);
  db.close();

  const summary = {};
  for (const subj of payload.subjects) {
    summary[subj.id] = {
      total: subj.questions.length,
      chapters: Object.fromEntries(subj.chapters.map(c => [c.id, c.count]))
    };
    for (const q of subj.questions) {
      const base = `${subj.id} Ch${q.ch} Q${q.n}`;
      if (q.type !== "single" && q.type !== "multi") {
        errors.push(`INVALID_TYPE ${base}: ${q.type}`);
      }
      if (!Array.isArray(q.ans) || q.ans.length === 0) {
        errors.push(`EMPTY_ANS ${base}`);
      } else if (q.type === "single" && q.ans.length !== 1) {
        errors.push(`SINGLE_MULTI_ANS ${base}: ${JSON.stringify(q.ans)}`);
      }
      if (!Array.isArray(q.opts) || q.opts.length < 2) {
        errors.push(`FEW_OPTS ${base}`);
      }
      mathSpans += checkTextField(`${base}.q.en`, q.q.en, errors, q.opts.length);
      mathSpans += checkTextField(`${base}.q.vi`, q.q.vi, errors, q.opts.length);

      q.opts.forEach((o, i) => {
        mathSpans += checkTextField(`${base}.opts[${i}].en`, o.en, errors, q.opts.length);
        mathSpans += checkTextField(`${base}.opts[${i}].vi`, o.vi, errors, q.opts.length);
      });

      const hasAnyEnExp = Boolean(q.exp.rule.en || q.exp.wrong.en || q.exp.note.en);
      const hasAnyViExp = Boolean(q.exp.rule.vi || q.exp.wrong.vi || q.exp.note.vi);
      if (!hasAnyEnExp) errors.push(`NO_EXP_EN ${base}`);
      if (!hasAnyViExp) errors.push(`NO_EXP_VI ${base}`);

      for (const sec of ["rule", "wrong", "note"]) {
        if (q.exp[sec].en != null) mathSpans += checkTextField(`${base}.exp.${sec}.en`, q.exp[sec].en, errors, q.opts.length);
        if (q.exp[sec].vi != null) mathSpans += checkTextField(`${base}.exp.${sec}.vi`, q.exp[sec].vi, errors, q.opts.length);
      }

      if (q.image != null) {
        const imgAbs = path.join(ROOT_DIR, q.image);
        if (!fs.existsSync(imgAbs)) {
          errors.push(`MISSING_IMAGE ${base}: ${q.image}`);
        }
      }
    }

    // Validate examSets membership & ordering
    const esList = Array.isArray(subj.examSets) ? subj.examSets : [];
    const esById = new Map(esList.map(e => [e.id, e]));
    const esCounts = new Map();
    const esOrders = new Set();
    for (const q of subj.questions) {
      if (q.examSetId != null) {
        if (!esById.has(q.examSetId)) {
          errors.push(`UNKNOWN_EXAM_SET ${subj.id} Ch${q.ch} Q${q.n}: ${q.examSetId}`);
        }
        esCounts.set(q.examSetId, (esCounts.get(q.examSetId) || 0) + 1);
        if (!Number.isInteger(q.examOrder) || q.examOrder < 1) {
          errors.push(`INVALID_EXAM_ORDER ${subj.id} Ch${q.ch} Q${q.n}: ${q.examOrder}`);
        } else {
          const okKey = `${q.examSetId}:${q.examOrder}`;
          if (esOrders.has(okKey)) errors.push(`DUP_EXAM_ORDER ${okKey}`);
          esOrders.add(okKey);
        }
      }
    }
    for (const e of esList) {
      const actual = esCounts.get(e.id) || 0;
      if (actual !== e.count) {
        errors.push(`EXAM_SET_COUNT_MISMATCH ${subj.id}:${e.id} expected=${e.count} actual=${actual}`);
      }
    }
  }

  // 2b. Validate Written Lab data files (written_se.js, written_cn.js, written_ice.js)
  const writtenSpecs = [
    { file: "written_se.js", varName: "WRITTEN_SE_DATA", label: "SE", checkMath: false },
    { file: "written_cn.js", varName: "WRITTEN_CN_DATA", label: "CN", checkMath: true },
    { file: "written_ice.js", varName: "WRITTEN_ICE_DATA", label: "ICE", checkMath: true }
  ];
  for (const ws of writtenSpecs) {
    const writtenPath = path.join(ROOT_DIR, "data", ws.file);
    if (!fs.existsSync(writtenPath)) continue;
    let writtenCount = 0;
    let writtenSvgs = 0;
    const wCode = fs.readFileSync(writtenPath, "utf8");
    const wSandbox = { window: {} };
    vm.runInNewContext(wCode, wSandbox);
    const wData = wSandbox.window[ws.varName];
    if (!wData || !Array.isArray(wData.caseStudies) || wData.caseStudies.length === 0) {
      errors.push(`WRITTEN_${ws.label}_INVALID_STRUCTURE`);
    } else {
      const seenRubricIds = new Set();
      for (const cs of wData.caseStudies) {
        writtenCount++;
        const cbase = `WRITTEN_${ws.label}:${cs.id}`;
        if (cs.sourceStatus !== "verified_lecturer" && cs.sourceStatus !== "unverified_model") {
          errors.push(`INVALID_PROVENANCE ${cbase}: ${cs.sourceStatus}`);
        }
        for (const f of ["title", "sourceNote", "prompt"]) {
          if (!cs[f] || typeof cs[f].en !== "string" || !cs[f].en.trim() || typeof cs[f].vi !== "string" || !cs[f].vi.trim()) {
            errors.push(`MISSING_BILINGUAL ${cbase}.${f}`);
          } else if (ws.checkMath) {
            mathSpans += checkTextField(`${cbase}.${f}.en`, cs[f].en, errors, 8);
            mathSpans += checkTextField(`${cbase}.${f}.vi`, cs[f].vi, errors, 8);
          }
        }
        if (!Array.isArray(cs.parts) || cs.parts.length === 0) {
          errors.push(`NO_PARTS ${cbase}`);
          continue;
        }
        let partSum = 0;
        for (const p of cs.parts) {
          const pbase = `${cbase}.${p.id}`;
          partSum += Number(p.points) || 0;
          for (const f of ["label", "prompt", "modelAnswer"]) {
            if (!p[f] || typeof p[f].en !== "string" || !p[f].en.trim() || typeof p[f].vi !== "string" || !p[f].vi.trim()) {
              errors.push(`MISSING_BILINGUAL ${pbase}.${f}`);
            } else if (ws.checkMath) {
              mathSpans += checkTextField(`${pbase}.${f}.en`, p[f].en, errors, 8);
              mathSpans += checkTextField(`${pbase}.${f}.vi`, p[f].vi, errors, 8);
            }
          }
          if (ws.checkMath && p.commonMistakes) {
            mathSpans += checkTextField(`${pbase}.commonMistakes.en`, p.commonMistakes.en, errors, 8);
            mathSpans += checkTextField(`${pbase}.commonMistakes.vi`, p.commonMistakes.vi, errors, 8);
          }
          if (ws.label === "ICE") {
            const checkNoRaw = (loc, val) => {
              if (typeof val !== "string") return;
              if (val.includes("`")) errors.push(`RAW_BACKTICK ${loc}`);
              const stripped = val.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\$[^$]*?\$/g, "");
              if (/[_^{}\\]/.test(stripped)) {
                errors.push(`RAW_MATH_IN_PROSE ${loc}: ${stripped.slice(0, 100)}`);
              }
            };
            for (const f of ["label", "prompt", "modelAnswer"]) {
              for (const lang of ["en", "vi"]) {
                checkNoRaw(`${pbase}.${f}.${lang}`, p[f]?.[lang]);
              }
            }
            for (const lang of ["en", "vi"]) {
              checkNoRaw(`${pbase}.commonMistakes.${lang}`, p.commonMistakes?.[lang]);
            }
          }
          for (const dField of ["promptDiagram", "diagram"]) {
            if (p[dField] != null) {
              writtenSvgs++;
              const abs = path.join(ROOT_DIR, p[dField]);
              if (!fs.existsSync(abs)) errors.push(`MISSING_WRITTEN_SVG ${pbase}.${dField}: ${p[dField]}`);
            }
          }
          if (!Array.isArray(p.rubric) || p.rubric.length === 0) {
            errors.push(`NO_RUBRIC ${pbase}`);
          } else {
            let rubSum = 0;
            for (const r of p.rubric) {
              if (seenRubricIds.has(r.id)) errors.push(`DUP_RUBRIC_ID ${pbase}: ${r.id}`);
              seenRubricIds.add(r.id);
              rubSum += Number(r.pts) || 0;
              if (!r.text || typeof r.text.en !== "string" || !r.text.en.trim() || typeof r.text.vi !== "string" || !r.text.vi.trim()) {
                errors.push(`MISSING_BILINGUAL ${pbase}.rubric.${r.id}`);
              } else if (ws.checkMath) {
                mathSpans += checkTextField(`${pbase}.rubric.${r.id}.en`, r.text.en, errors, 8);
                mathSpans += checkTextField(`${pbase}.rubric.${r.id}.vi`, r.text.vi, errors, 8);
                if (ws.label === "ICE") {
                  for (const lang of ["en", "vi"]) {
                    const val = r.text[lang];
                    if (val.includes("`")) errors.push(`RAW_BACKTICK ${pbase}.rubric.${r.id}.${lang}`);
                    const stripped = val.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\$[^$]*?\$/g, "");
                    if (/[_^{}\\]/.test(stripped)) {
                      errors.push(`RAW_MATH_IN_PROSE ${pbase}.rubric.${r.id}.${lang}: ${stripped.slice(0, 100)}`);
                    }
                  }
                }
              }
            }
            if (Math.abs(rubSum - p.points) > 0.011) {
              errors.push(`RUBRIC_SUM_MISMATCH ${pbase}: sum=${rubSum.toFixed(2)} vs points=${p.points}`);
            }
          }
        }
        if (Math.abs(partSum - cs.totalPoints) > 0.011) {
          errors.push(`PARTS_SUM_MISMATCH ${cbase}: sum=${partSum.toFixed(2)} vs totalPoints=${cs.totalPoints}`);
        }
      }
    }
    console.log(`Written ${ws.label} case studies: ${writtenCount} (${writtenSvgs} SVGs verified)`);
  }

  // 2b. Validate cheat sheet formulas and ensure no raw LaTeX outside $...$
  const csPath = path.join(ROOT_DIR, "data", "cheatsheet.js");
  if (fs.existsSync(csPath)) {
    const csCode = fs.readFileSync(csPath, "utf8");
    const csSandbox = { window: {} };
    vm.runInNewContext(csCode, csSandbox);
    const cards = csSandbox.window.CHEATSHEET_ICE;
    if (!Array.isArray(cards) || cards.length === 0) {
      errors.push("CHEATSHEET_INVALID_STRUCTURE");
    } else {
      for (const card of cards) {
        const cbase = `CS:${card.id}`;
        mathSpans += checkTextField(`${cbase}.formula`, card.formula, errors, 8);
        for (const field of ["title", "memoryHook"]) {
          for (const lang of ["en", "vi"]) {
            const val = card[field] && card[field][lang];
            mathSpans += checkTextField(`${cbase}.${field}.${lang}`, val, errors, 8);
            if (typeof val === "string") {
              const stripped = val.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\$[^$]*?\$/g, "");
              if (/[_^{}\\]/.test(stripped)) {
                errors.push(`RAW_MATH_IN_PROSE ${cbase}.${field}.${lang}: ${stripped.slice(0, 100)}`);
              }
            }
          }
        }
      }
    }
  }

  // 3. Verify static bundle exists and matches SQLite exactly
  if (!fs.existsSync(BUNDLE_PATH)) {
    errors.push(`MISSING_BUNDLE: ${BUNDLE_PATH}`);
  } else {
    const code = fs.readFileSync(BUNDLE_PATH, "utf8");
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox);
    const bundled = sandbox.window.QUIZ_DATA;
    if (!bundled || !Array.isArray(bundled.subjects)) {
      errors.push("BUNDLE_INVALID_STRUCTURE");
    } else if (JSON.stringify(bundled.subjects) !== JSON.stringify(payload.subjects)) {
      errors.push("BUNDLE_MISMATCH_WITH_SQLITE: run `npm run export`");
    }
  }

  // 4. Validate separate AI-generated question bank DB & bundle (if present)
  const aiSummary = {};
  if (fs.existsSync(AI_DB_PATH)) {
    const aiDb = openAiDatabase(AI_DB_PATH);
    const aiIntegrity = aiDb.prepare("PRAGMA integrity_check").get();
    if (!aiIntegrity || aiIntegrity.integrity_check !== "ok") {
      errors.push(`AI_SQLITE_INTEGRITY: ${JSON.stringify(aiIntegrity)}`);
    }
    const aiFkErrors = aiDb.prepare("PRAGMA foreign_key_check").all();
    if (aiFkErrors.length > 0) {
      errors.push(`AI_SQLITE_FK: ${JSON.stringify(aiFkErrors)}`);
    }
    const aiPayload = buildAiExportPayload(aiDb);
    aiDb.close();

    // Collect real exam natural keys to guarantee zero cross-DB collisions
    const examKeys = new Set();
    for (const subj of payload.subjects) {
      for (const q of subj.questions) {
        examKeys.add(`${subj.id}:${q.ch}:${q.n}`);
      }
    }

    for (const [sid, entry] of Object.entries(aiPayload.subjects)) {
      aiSummary[sid] = {
        total: entry.questions.length,
        chapters: Object.fromEntries(entry.chapters.map(c => [c.id, c.count]))
      };
      for (const q of entry.questions) {
        const base = `AI:${sid} Ch${q.ch} Q${q.n}`;
        if (q.origin !== "ai") errors.push(`AI_INVALID_ORIGIN ${base}: ${q.origin}`);
        if (examKeys.has(`${sid}:${q.ch}:${q.n}`)) {
          errors.push(`CROSS_DB_KEY_COLLISION ${base}`);
        }
        if (q.type !== "single" && q.type !== "multi") {
          errors.push(`AI_INVALID_TYPE ${base}: ${q.type}`);
        }
        if (!q.slideRef || typeof q.slideRef !== "string" || !q.slideRef.trim()) {
          errors.push(`AI_MISSING_SLIDE_REF ${base}`);
        }
        if (!Array.isArray(q.ans) || q.ans.length === 0) {
          errors.push(`AI_EMPTY_ANS ${base}`);
        } else if (q.type === "single" && q.ans.length !== 1) {
          errors.push(`AI_SINGLE_MULTI_ANS ${base}: ${JSON.stringify(q.ans)}`);
        }
        if (!Array.isArray(q.opts) || q.opts.length < 2) {
          errors.push(`AI_FEW_OPTS ${base}`);
        }
        for (const field of [q.q.en, q.q.vi, ...q.opts.flatMap(o => [o.en, o.vi]), q.exp.rule.en, q.exp.rule.vi, q.exp.wrong.en, q.exp.wrong.vi]) {
          if (typeof field === "string" && field.includes("`")) {
            errors.push(`AI_LITERAL_BACKTICK ${base}: ${field.slice(0, 80)}`);
          }
        }
        mathSpans += checkTextField(`${base}.q.en`, q.q.en, errors, q.opts.length);
        mathSpans += checkTextField(`${base}.q.vi`, q.q.vi, errors, q.opts.length);
        q.opts.forEach((o, i) => {
          mathSpans += checkTextField(`${base}.opts[${i}].en`, o.en, errors, q.opts.length);
          mathSpans += checkTextField(`${base}.opts[${i}].vi`, o.vi, errors, q.opts.length);
        });
        if (!q.exp.rule.en || !q.exp.rule.vi) errors.push(`AI_NO_RULE_EXP ${base}`);
        if (!q.exp.wrong.en || !q.exp.wrong.vi) errors.push(`AI_NO_WRONG_EXP ${base}`);
        for (const sec of ["rule", "wrong"]) {
          if (q.exp[sec].en != null) mathSpans += checkTextField(`${base}.exp.${sec}.en`, q.exp[sec].en, errors, q.opts.length);
          if (q.exp[sec].vi != null) mathSpans += checkTextField(`${base}.exp.${sec}.vi`, q.exp[sec].vi, errors, q.opts.length);
        }
        if (q.image != null && !fs.existsSync(path.join(ROOT_DIR, q.image))) {
          errors.push(`AI_MISSING_IMAGE ${base}: ${q.image}`);
        }
      }
    }

    if (!fs.existsSync(AI_BUNDLE_PATH)) {
      errors.push(`MISSING_AI_BUNDLE: ${AI_BUNDLE_PATH}`);
    } else {
      const aiCode = fs.readFileSync(AI_BUNDLE_PATH, "utf8");
      const aiSandbox = { window: {} };
      vm.runInNewContext(aiCode, aiSandbox);
      const aiBundled = aiSandbox.window.AI_QUIZ_DATA;
      if (!aiBundled || typeof aiBundled.subjects !== "object") {
        errors.push("AI_BUNDLE_INVALID_STRUCTURE");
      } else if (JSON.stringify(aiBundled.subjects) !== JSON.stringify(aiPayload.subjects)) {
        errors.push("AI_BUNDLE_MISMATCH_WITH_SQLITE: run `npm run export`");
      }
    }
    console.log("AI Summary:", JSON.stringify(aiSummary));
  }

  console.log("Summary:", JSON.stringify(summary));
  console.log("Total EN+VI math spans:", mathSpans);
  console.log("Validation errors:", errors.length);
  if (errors.length > 0) {
    errors.slice(0, 30).forEach(e => console.error("  -", e));
    process.exit(1);
  }
}

main();
