# Feature Specification — 001: Hybrid SQLite Question Bank & Structured Explanations

## Overview
Refactor `tel_quiz` from monolithic inline JavaScript files (`questions.js`, `questions_vi.js`, `cn_questions.js`, `cn_questions_vi.js`, single-file `index.html`) into a clean, spec-driven hybrid architecture backed by **SQLite (`node:sqlite`)** + **Node 24 REST API**, with automatic static export for **GitHub Pages** and local `file://` use. At the same time, merge the extended bilingual Ch 2–6 answer bank (`it4593_ch2_6_bilingual_qbank.json`).

## User Stories
- **US1 — Seamless Practice in All Modes**: As a student, I can use the quiz via `node server/index.js` (live SQLite API), via GitHub Pages, or by double-clicking `index.html` offline, with identical questions and features.
- **US2 — Bilingual Switching (EN / VI)**: As a student, I can toggle between English and Vietnamese at any time (saved in `localStorage`) without losing my current subject, filter, question position, selected options, or checked state.
- **US3 — Structured Explanations**: As a student checking an answer, I see distinct, easy-to-scan sections:
  - **Solution & Rule / Giải thích & Quy tắc** (`exp.rule`)
  - **Why other options fail / Vì sao các đáp án khác sai** (`exp.wrong`)
  - **Exam / PDF Note / Ghi chú đề thi** (`exp.note`)
- **US4 — Upgraded ICE Ch 2–6 Content**: As a student studying ICE Chapters 2–6, I get the 3 new questions (`2.13`, `2.20`, `3.14`), stricter verified answer keys, the preserved valid `2.14` problem (with enriched explanation), and clean `\begin{cases}` KaTeX formatting on piecewise functions.
- **US5 — Extensible Question Banks**: As a maintainer adding **Embedded Systems** or future chapters, I can import a single bilingual JSON file via CLI (`node scripts/import-qbank.js`), regenerate the static bundle, and pass automated validation without touching frontend code.
- **US6 — Attempt Tracking (API Mode)**: When running against the live Node/SQLite server, checked answers are recorded in the `attempts` table so `GET /api/stats` reports cumulative accuracy by subject and chapter.

## Functional Requirements
- **FR1**: Store all subjects, chapters, questions, options, structured explanations, and attempts in `db/tel_quiz.sqlite`.
- **FR2**: Provide REST endpoints documented in `contracts/api.md` using built-in `node:http` and `node:sqlite`.
- **FR3**: Export the full database to `data/qbank.bundle.js` (`window.QUIZ_DATA`) with one command (`npm run export`).
- **FR4**: Frontend probes `GET /api/health` when loaded over `http:`/`https:` (800 ms timeout) and loads from the API when healthy, otherwise falls back cleanly to `window.QUIZ_DATA` and displays the active source (`SQLite API` vs `Static Bundle`) in the footer.
- **FR5**: Preserve all existing UX: subject bar, chapter & flagged pills, Practice/Exam mode, Shuffle questions/options (with bottom-pinning of `"All/Both/None of the above"` options), toggleable `Keyboard A–D` option-selection shortcut (`localStorage` persisted), Reset, Finish & Grade, Retry Missed, Summary breakdown, Keyboard shortcuts (`←`, `→`, `Enter`, `A–H`).
- **FR5b**: Store prose option-letter references (outside KaTeX math) as `{{OPT:idx}}` tokens resolved dynamically against the current `optOrder` so explanations and cross-referencing options stay accurate when options are shuffled.
- **FR5c**: Support optional **official exam diagram** attachments (`questions.image_path` → `images/se/*.png`), rendered with click-to-zoom ONLY for questions whose official PDF contains a UML/PERT figure (ICE & CN remain text-only).
- **FR5d**: Provide a **Timed Mock Exam** mode with customizable presets (20Q/20m, 30Q/35m, 40Q/45m, custom), weighted chapter selection, countdown timer, review flags, and a persistent non-repeating pool (`tel_quiz_mock_pool_v1`) guaranteeing zero overlap with the previous mock test.
- **FR5e**: Provide a right-side **Lecture Formula Cheat Sheet** (`data/cheatsheet.js`, ICE Ch 1–12 from `IT4593_LectureNotes.pdf`) with instant EN/VI search. Unanswered questions hide auto-matched formula cards (while allowing manual search) and reveal/auto-scroll to related formulas immediately after checking.
- **FR5f**: Study ergonomics: `1`–`8` numeric option aliases alongside `A`–`H`, non-spoiler quick hint (`H`), question bookmarks (`R`) with filter pill, Dark Mode (`T`, `tel_quiz_theme`), and `Ctrl+K` / `/` cheat-sheet search focus.
- **FR6**: Separate frontend into `index.html`, `css/style.css`, and `js/app.js`.
- **FR7**: Treat `t: "s"` items with multiple correct keys in `a` (`2.8`, `4.8`, `5.9`) as `multi` so every valid key can be selected, and record the preferred single-choice option `p` in `exp_note`.
- **FR8**: Validate all database rows and static bundle parity via `scripts/validate.js`.

## Non-Functional Requirements
- **Zero external npm dependencies** (`dependencies: {}`, Node.js `>=24.0.0`).
- **Security**: All text rendered via `escapeHtml()` before DOM insertion; static server prevents path traversal outside `tel_quiz/`.
- **Performance**: Instant load in both static and API modes; full database export completes in `< 1s`.
- **Math fidelity**: Zero KaTeX errors across all 421 questions in both EN and VI.

## Acceptance Criteria
1. `db/tel_quiz.sqlite` contains 2 subjects (`ice`, `cn`), 17 chapters (12 ICE + 5 CN), **421 questions** (250 ICE + 171 CN; Ch 2 = 20, Ch 3 = 17, Ch 4 = 16, Ch 5 = 12, Ch 6 = 15).
2. `node scripts/validate.js` exits `0` with `0` errors and confirms exact SQLite ↔ `data/qbank.bundle.js` parity.
3. API smoke test passes for all core endpoints with zero synthetic rows left in `attempts`.
4. Both API mode and plain static server fallback load cleanly with `0` console errors and `0` KaTeX errors across all EN + VI math spans.
