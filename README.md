# Final Review Semester 2026.1 — `tel_quiz`

Bilingual (**English / Vietnamese**) multiple-choice review quiz with **KaTeX math rendering** (inline + centered `$$...$$` display equations), **structured step-by-step explanations** (Solution & Rule, Why other options fail, Exam/PDF Notes), and a **hybrid SQLite + static bundle** architecture.

Currently includes:
- **ICE (Introduction to Communication Engineering)** — Chapters 1–12 (**251** verified questions, 100% full bilingual step-by-step explanations)
- **Computer Networks (IT3080/E)** — Parts 1–5 (**171** verified questions)
- Next up: **Embedded Systems**

---

## Three Ways to Run

### 1. Live SQLite + REST API Mode (Node.js 24+, zero dependencies)
```bash
npm run dev
# On Windows PowerShell if npm.ps1 is blocked by execution policy:
npm.cmd run dev
# Or directly:
node server/index.js
# Open http://127.0.0.1:3456
```
Uses built-in `node:sqlite` (`db/tel_quiz.sqlite`) and `node:http` (`server/index.js`). Checked answers are automatically logged to the `attempts` table (inspect via `GET /api/stats`).

### 2. GitHub Pages (Static Hosting)
Push the repo as-is. When no `/api/health` endpoint responds, the frontend automatically falls back to `data/qbank.bundle.js` (`window.QUIZ_DATA`).

### 3. Local Offline (`file://`)
Simply double-click `index.html`. It reads `data/qbank.bundle.js` directly with no server or CORS errors.

---

## Managing & Extending Question Banks

`db/tel_quiz.sqlite` is the **single source of truth**. Whenever you import or edit questions:

```bash
# Upsert a partial/full bilingual JSON bank (e.g., extra chapters or Embedded Systems)
node scripts/import-qbank.js --subject ice --file path/to/qbank.json

# Or replace whole chapters explicitly when renumbering a full chapter set
node scripts/import-qbank.js --subject ice --file path/to/qbank.json --replace-chapters

# Re-export the static bundle for GitHub Pages / file://
npm run export

# Validate DB integrity, bilingual parity, answer keys, LaTeX hygiene, and bundle parity
npm run validate
```

---

## Project Structure
- `index.html`, `css/style.css`, `js/app.js` — Frontend quiz UI
- `db/schema.sql`, `db/tel_quiz.sqlite`, `db/helpers.js` — SQLite schema, database, and query helpers
- `server/index.js` — Zero-dependency Node 24 REST API + static server
- `data/qbank.bundle.js` — Auto-generated static bundle (do not edit manually)
- `scripts/` — CLI tools (`migrate-from-legacy.js`, `import-qbank.js`, `export-static.js`, `validate.js`)
- `specs/` — Spec Kit documentation (`constitution.md`, `001-sqlite-hybrid-qbank/`)
