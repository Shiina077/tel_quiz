const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { ROOT_DIR, DB_PATH, BUNDLE_PATH, openDatabase, buildExportPayload } = require("../db/helpers");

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

  console.log("Summary:", JSON.stringify(summary));
  console.log("Total EN+VI math spans:", mathSpans);
  console.log("Validation errors:", errors.length);
  if (errors.length > 0) {
    errors.slice(0, 30).forEach(e => console.error("  -", e));
    process.exit(1);
  }
}

main();
