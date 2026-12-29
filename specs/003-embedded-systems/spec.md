# Feature Specification — 003: Embedded Systems (IT4210/IT4210E)

## Overview
Add the 4th subject **Embedded Systems (`es`, `sort_order = 4`)** to `tel_quiz`, covering HUST's IT4210 / IT4210E course taught by Lecturer Ngô Lam Trung (`2026.1` EN slides & `2024.2` VN slides).

This feature is split into two phases:
- **Phase 1 (Implemented now):** Import all **30 real 2025 Final Exam LMS MCQs** with full EN/VI bilingual translations, slide-verified ground-truth answer keys, structured `rule` + `wrong` explanations using shuffle-safe `{{OPT:i}}` tokens, and a reproducible self-contained importer (`scripts/import-es.js`).
- **Phase 2 (Proposed — awaiting user discussion):** Expand the bank with template-matched **AI-generated MCQs** across all 7 syllabus chapters (including Chapter 6: Power Saving Modes), marked with an explicit provenance field and subtle UI badge.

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

## Phase 2: Proposed AI-Generated MCQ Expansion (Design for Discussion — Not Yet Implemented)

Because Phase 1 contains only 30 real exam questions (with Ch 1 = 1 Q, Ch 2 = 1 Q, Ch 6 = 0 Qs), Phase 2 will generate additional MCQs modeled strictly on the **style and scope of the 30 real LMS questions** and grounded solely in the `2026.1` EN + `2024.2` VN slides.

### Proposed Schema Change (`db/schema.sql`)
Add an explicit provenance column to `questions`:
```sql
origin TEXT NOT NULL DEFAULT 'exam' CHECK(origin IN ('exam', 'ai'))
```
- Existing questions across all subjects (`ice`, `cn`, `se`, and the 30 real `es` questions) default to `'exam'`.
- Newly generated template-matched questions use `'ai'`.
- Exported in `data/qbank.bundle.js` as `q.origin` (`"exam"` | `"ai"`).

### Proposed UI Behavior (Minimal, Respecting `Shiina077`'s Clean Layout)
- **Real exam questions (`origin === 'exam'`):** Rendered cleanly with **no** extra badge.
- **AI-generated questions (`origin === 'ai'`):** Display a compact, unobtrusive badge in the question metadata header: `✦ AI Generated` (EN) / `✦ AI tạo` (VI).
- **Optional Filter Pills / Mock Exam Control:**
  - Filter toggle or pills: `All` / `Real Exam (30)` / `AI Generated (N)`
  - Checkbox inside Timed Mock setup panel: `Include AI-generated questions` (default configurable).

### Proposed Content & Verification Guardrails
- **Template Match:** Concise single-choice stems with 4 plausible distractors matching HUST LMS style (definitions, STM32F429 specs, register/HAL function names, serial protocol signals/addresses, ADC/Timer/NEC math, FreeRTOS/TouchGFX behavior, and Sleep/Stop/Standby low-power modes).
- **Strict Grounding:** Every AI question must be verifiable against an exact slide/topic in `2026.1` EN or `2024.2` VN slides (no invented specs or unrelated trivia).
- **Balanced Coverage:** Target volume (e.g., +90–120 Qs) balancing all 7 `2026.1` chapters, with dedicated coverage for Ch 6 (Power Saving Modes).
