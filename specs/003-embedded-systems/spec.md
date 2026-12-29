# Feature Specification — 003: Embedded Systems (IT4210/IT4210E)

## Overview
Add the 4th subject **Embedded Systems (`es`, `sort_order = 4`)** to `tel_quiz`, covering HUST's IT4210 / IT4210E course taught by Lecturer Ngô Lam Trung (`2026.1` EN slides & `2024.2` VN slides).

This feature is split into two phases:
- **Phase 1 (Implemented now):** Import all **30 real 2025 Final Exam LMS MCQs** with full EN/VI bilingual translations, slide-verified ground-truth answer keys, structured `rule` + `wrong` explanations using shuffle-safe `{{OPT:i}}` tokens, and a reproducible self-contained importer (`scripts/import-es.js`).
- **Phase 2 (Implemented):** Expanded the bank with **95 slide-verified AI-generated MCQs** across Chapters 3–7 in a physically separate SQLite database (`db/ai_qbank.sqlite` + `data/ai_qbank.bundle.js`), subtle `✦ AI Generated` badge, Practice & Timed Mock origin filters, and Option B searchable dropdown subject picker. See [AI_generated_question_idea/embedded_systems.md](../AI_generated_question_idea/embedded_systems.md) for the full chapter-by-chapter theory summary and question-generation rationale.

---

## Phase 1: Real 2025 Final Exam Bank (Implemented)

### Subject Metadata
| Field | English (`en`) | Vietnamese (`vi`) |
|---|---|---|
| `id` | `es` | `es` |
| `sort_order` | `4` | `4` |
| `name` | `Embedded Systems (IT4210/IT4210E)` | `Hệ thống nhúng (IT4210/IT4210E)` |
| `meta` | `2025 Final Exam (30 real LMS Qs) · Verified against Ngô Lam Trung 2026.1 slides` | `Đề thi cuối kỳ 2025 (30 câu LMS gốc) · Xác minh theo slide thầy Ngô Lam Trung 2026.1` |
| `unit` | `Ch` | `Chương` |

### Source Materials
- **Exam PDF:** `Embedded/Exam/[studocu.com] - Đề Ôn Nhúng - Câu Hỏi Final Exam (ABC).pdf` (7 pages, image-based LMS export due Jun 12, 2025 — **30 single-choice MCQs**, no figures/diagrams).
- **Ground-Truth Slides:**
  - `Embedded/Slide/Embedded System-2026.1-chap{1..7}-en.pdf` (Ngô Lam Trung, 2026.1)
  - `Embedded/Slide/SlideVn/embedded_system-2024.2-chap{1..7}_*.pdf` (Ngô Lam Trung, 2024.2)

### Chapter Mapping (`2026.1` EN Syllabus Numbering)
Only chapters containing questions are registered in SQLite for Phase 1 so no empty `0`-count pill appears in the UI:

| Chapter | EN Title | VI Title | Phase 1 Qs |
|---:|---|---|---:|
| 1 | `Ch 1: Intro to Embedded Systems` | `Chương 1: Giới thiệu Hệ nhúng` | 1 |
| 2 | `Ch 2: Embedded Hardware` | `Chương 2: Phần cứng Hệ nhúng` | 1 |
| 3 | `Ch 3: ARM Cortex-M4 & STM32F4` | `Chương 3: ARM Cortex-M4 & STM32F4` | 10 |
| 4 | `Ch 4: Serial Communication` | `Chương 4: Truyền thông nối tiếp` | 5 |
| 5 | `Ch 5: Real-World Interfacing` | `Chương 5: Ghép nối thế giới thực` | 8 |
| 6 | *(Reserved for Phase 2 — Power Saving Modes: Sleep / Stop / Standby)* | *(Chế độ tiết kiệm năng lượng — Sleep / Stop / Standby)* | 0 |
| 7 | `Ch 7: Embedded OS & Graphics` | `Chương 7: Hệ điều hành nhúng & Đồ họa` | 5 |
| **Total** | | | **30** |

> Note: In the `2024.2` Vietnamese slides, FreeRTOS & TouchGFX were numbered **Chapter 6** (`embedded_system-2024.2-chap6_2.3m.pdf`). In `2026.1`, **Chapter 6** was introduced for *Power Saving Modes*, shifting *Embedded OS & Graphics* to **Chapter 7**. `tel_quiz` follows the current `2026.1` numbering.

### Functional Requirements (Phase 1)
- **FR1 — Bilingual Parity:** Every question has complete, natural `en` and `vi` stems, 4 options preserving the original exam option order, and structured `exp.rule` + `exp.wrong` explanations.
- **FR2 — Slide-Verified Keys:** Every answer key is verified against the course lecture slides (exact slide references noted in `exp.rule`; `TIM6/TIM7` interrupt frequency and `NEC` pulse-distance periods rendered with KaTeX `$...$`).
- **FR3 — Shuffle-Safe Explanations:** All option references inside `exp.rule` and `exp.wrong` use `{{OPT:0}}`–`{{OPT:3}}` tokens rather than hardcoded `A`/`B`/`C`/`D` letters.
- **FR4 — Self-Contained Reproducible Import:** `scripts/import-es.js` embeds all 30 question records directly (no external scratch files required), idempotently replaces only `subject_id = 'es'`, and leaves `ice`, `cn`, and `se` untouched.
- **FR5 — Existing UI Preserved:** Phase 1 introduces no changes to `js/app.js` or `css/style.css`, keeping `Shiina077`'s clean UI baseline intact.
- **FR6 — Dual-Mode Parity & Validation:** `scripts/export-static.js` updates `data/qbank.bundle.js`, and `scripts/validate.js` verifies SQLite integrity, FKs, bilingual completeness, `{{OPT:i}}` tokens, KaTeX balance, and SQLite ↔ bundle parity (`0` errors).

---

## Phase 2: Separate AI-Generated Question Bank & UI Enhancements (Implemented)

### Architectural Principle: Physical Separation
Real exam / official LMS questions and AI-generated practice questions are stored in **physically separate SQLite databases and static bundles**:
| Layer | Real Exam / Official LMS | AI-Generated Practice |
|---|---|---|
| Schema | `db/schema.sql` | `db/ai_schema.sql` |
| SQLite DB | `db/tel_quiz.sqlite` | `db/ai_qbank.sqlite` |
| Static Bundle | `data/qbank.bundle.js` (`window.QUIZ_DATA`) | `data/ai_qbank.bundle.js` (`window.AI_QUIZ_DATA`) |
| Runtime `origin` | `"exam"` | `"ai"` |
| Extra metadata | `flag` (`corrected` / `typo`) | `slide_ref` (exact lecture slide/lab citation) |

### Runtime Merging & Parity
- **Live API mode (`server/index.js`):** opens `db/ai_qbank.sqlite` alongside `db/tel_quiz.sqlite`, exposes `aiQuestions` in `GET /api/health`, merges chapter/question counts in `GET /api/subjects`, and supports optional `?origin=exam|ai` on `GET /api/subjects/:id/questions`.
- **Static / GitHub Pages mode (`js/app.js`):** merges `window.AI_QUIZ_DATA` into `window.QUIZ_DATA` via `mergeStaticSubjectWithAi()` with identical sorting (`ch`, real exam first, then AI) and non-colliding `localStorage` keys (`${subj}-ai-${ch}-${n}`).
- **Validation (`scripts/validate.js`):** checks integrity, FKs, bilingual completeness, `{{OPT:i}}` tokens, KaTeX balance, non-empty `slide_ref`, zero literal backticks, **zero cross-DB `(subject_id, chapter_num, question_num)` collisions**, and exact SQLite ↔ bundle parity for **both** databases.

### Phase 2 Scope — Embedded Systems (`es`, Chapters 3–7 Only)
User-approved exclusions: **Chapters 1–2 skipped**, **I2S skipped**, **Arduino/ESP32 skipped**.
| Chapter (`2026.1` numbering) | Real Exam Qs | AI-Generated Qs | Total |
|---|---:|---:|---:|
| Ch 1: Intro to Embedded Systems | 1 | 0 | 1 |
| Ch 2: Embedded Hardware | 1 | 0 | 1 |
| Ch 3: ARM Cortex-M4 & STM32F4 | 10 | 22 | 32 |
| Ch 4: Serial Communication *(no I2S)* | 5 | 20 | 25 |
| Ch 5: Real-World Interfacing | 8 | 17 | 25 |
| Ch 6: Power Saving Modes *(brand-new `2026.1` + Lab 3)* | 0 | 16 | 16 |
| Ch 7: Embedded OS & Graphics *(incl. TouchGFX; no Arduino)* | 5 | 20 | 25 |
| **Total (`es`)** | **30** | **95** | **125** |

Reproducible seed & importer: `scripts/data/es_ai_questions.json` + `scripts/import-es-ai.js`.

### Phase 2 UI Requirements
- **FR7 — Subtle AI Badge:** Cards with `origin === "ai"` display a subtle `✦ AI Generated` (EN) / `✦ AI tạo` (VI) pill in `.q-meta-left`. Real exam cards display no extra badge.
- **FR8 — Practice Origin Filter Pills:** On subjects with `aiCount > 0`, show `Real Exam (N)` and `✦ AI Generated (M)` pills alongside chapter pills (subjects without AI questions stay untouched).
- **FR9 — Timed Mock Source Filter:** Inside `#mockSetupPanel`, on subjects with `aiCount > 0`, display a 3-way pill selector (`All` / `Real Exam Only` / `✦ AI Only`) that live-updates `Unseen pool: X / Y remaining` and filters the non-repeating mock exam pool.
- **FR9b — Preserved Past Exam Paper (`exam_sets`):** All 30 real 2025 Final Exam MCQs are registered as `es_final_2025` (`Final Exam 2025 (IT4210/IT4210E)`, 35 min) in original Jun 12, 2025 LMS PDF page order (`1..30`), accessible under Timed Mock's **`📋 Past Exam Papers (1)`** tab without mixing in AI questions or polluting the chapter pool.
- **FR10 — Option B Searchable Dropdown Subject Picker:** Replace wrapping multi-row subject cards with a compact, accessible searchable dropdown picker (`#subjectPicker`) supporting instant search across EN/VI subject names & descriptions, Light/Dark mode, Escape/outside-click close, and lock during active mock exams — scaling cleanly to 20+ subjects.
