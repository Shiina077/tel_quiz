# Project Constitution — `tel_quiz`

This document defines the non-negotiable architectural principles for `tel_quiz` (Final Review Semester 2026.1).

## 1. Dual SQLite Databases as Single Sources of Truth
- **Real exam / official LMS questions** live in `db/tel_quiz.sqlite` governed by `db/schema.sql`, exported to `data/qbank.bundle.js` (`window.QUIZ_DATA`).
- **AI-generated practice questions** live **physically separate** in `db/ai_qbank.sqlite` governed by `db/ai_schema.sql` (including `slide_ref` provenance), exported to `data/ai_qbank.bundle.js` (`window.AI_QUIZ_DATA`). See `specs/AI_generated_question_idea/` for per-subject generation rationales.
- Direct manual edits to generated artifacts (`data/qbank.bundle.js`, `data/ai_qbank.bundle.js`) are forbidden. Update data via importer scripts (`scripts/import-*.js`) or the REST API, then re-export via `scripts/export-static.js`.

## 2. Zero-Dependency Node.js 24 Runtime
- Server and CLI scripts use only Node.js 24 built-in modules (`node:sqlite`, `node:http`, `node:fs`, `node:path`, `node:vm`).
- Avoid adding external npm packages unless a core requirement cannot be met cleanly with built-ins.

## 3. Hybrid Delivery (API + Static Bundle)
- The app must work seamlessly in all three environments:
  1. **Live API mode**: `node server/index.js` serving `/api/*` (merging `tel_quiz.sqlite` + `ai_qbank.sqlite`) and static assets.
  2. **GitHub Pages mode**: static hosting auto-falling back to `data/qbank.bundle.js` + `data/ai_qbank.bundle.js`.
  3. **Local `file://` mode**: double-clicking `index.html` with zero server or CORS errors via `data/qbank.bundle.js` + `data/ai_qbank.bundle.js`.

## 4. Strict Bilingual Parity (EN / VI)
- Every subject, chapter, question, option, and explanation must provide both English (`en`) and Vietnamese (`vi`) text.
- Option counts and index ordering are shared across both languages so answer grading is language-independent.
- Vietnamese terminology follows standard HUST course conventions, preserving common technical acronyms (`AWGN`, `ISI`, `RRC`, `TCP`, `RTT`, etc.).

## 5. KaTeX Math Standards
- Inline math uses single `$...$`; tall expressions (integrals, summations, limits, nested fractions, piecewise `\begin{cases}`) include `\displaystyle`.
- All prose strings are HTML-escaped before DOM insertion; KaTeX auto-render runs after card updates.
- Plain-text arrows (`→`) stay outside math mode.

## 6. Validation Gate Before Push
- Every data update must pass `npm run validate` (`node scripts/validate.js`) verifying SQLite integrity, foreign keys, non-empty bilingual fields, valid answer keys, LaTeX delimiter/brace hygiene, zero placeholder markers (`[MISSING_IN_PDF]`), zero cross-DB natural-key collisions, non-empty `slide_ref` and zero literal backticks on AI questions, and exact parity between both SQLite DBs and their static bundles.
