# AI-Generated Question Idea & Governance Spec (`specs/AI_generated_question_idea/`)

This folder documents the **theory baseline, real-exam coverage gaps, question-generation rationale, and future ideas** for every AI-generated MCQ batch stored in `tel_quiz`.

> **Core rule:** Real exam / official LMS questions and AI-generated practice questions are **never mixed at the storage layer**. Every AI question documented here lives exclusively in the dedicated AI database (`db/ai_qbank.sqlite`) and static bundle (`data/ai_qbank.bundle.js`).

---

## 1. Dual-Database Architecture & Governance

| Layer | Real Exam / Official LMS | AI-Generated Practice |
|---|---|---|
| Schema | `db/schema.sql` | `db/ai_schema.sql` |
| SQLite DB | `db/tel_quiz.sqlite` | `db/ai_qbank.sqlite` |
| Static Bundle | `data/qbank.bundle.js` (`window.QUIZ_DATA`) | `data/ai_qbank.bundle.js` (`window.AI_QUIZ_DATA`) |
| Runtime `origin` | `"exam"` | `"ai"` |
| Extra Column | `flag` (`corrected` / `typo` / `NULL`) | `slide_ref` (exact lecture slide or lab citation) |
| Card Badge | *(none — clean baseline)* | `✦ AI Generated` (EN) / `✦ AI tạo` (VI) |
| Practice / Mock Filter | Always included unless `AI Only` | Toggleable via `Real Exam` / `✦ AI Generated` pills |

### Authoring Contract (Mandatory for All Subjects)
1. **Mirror real exam template:** Match the target course's LMS/exam phrasing (concise single-choice stems, 4 plausible distractors, realistic edge cases).
2. **Strict slide grounding:** Every AI question MUST cite its exact lecture slide or lab source in `slide_ref` (e.g., `Ch 6 EN p4 / Lab 3 p7`). Zero unverified outside trivia.
3. **Bilingual parity (EN / VI):** Equal option ordering across both languages; Vietnamese terms match HUST course slides while keeping standard technical acronyms (`DMA`, `EXTI`, `I2C`, `RTOS`, `RGB565`, `PERT`, `UML`, etc.).
4. **KaTeX & formatting hygiene:** Math inside `$...$` or `$$...$$`, balanced delimiters and braces, **zero raw markdown backticks** (`` ` ``) or `*italic*` markers (since `js/app.js` HTML-escapes prose literally).
5. **Shuffle-safe option citations:** Always use `{{OPT:0}}`–`{{OPT:3}}` in `exp.rule` and `exp.wrong` — never hardcoded `A`/`B`/`C`/`D` letters.
6. **Zero cross-DB key collisions:** `(subject_id, chapter_num, question_num)` in `db/ai_qbank.sqlite` must never collide with `db/tel_quiz.sqlite`.
7. **Validation gate:** Every batch must pass `node scripts/export-static.js` and `node scripts/validate.js` with `0` errors before committing.

---

## 2. Subject Registry

| Subject | Spec File | Real Exam Qs | AI Qs | Status |
|---|---|---:|---:|---|
| **Embedded Systems (`es`, IT4210/IT4210E)** | [embedded_systems.md](embedded_systems.md) | 30 | **95** | Active (Ch 3–7; Ch 1–2, I2S, Arduino skipped) |
| **Software Engineering (`se`, IT3180/IT4082E)** | [software_engineering.md](software_engineering.md) | 504 (+6 written) | 0 | Blueprint ready — awaiting user approval |
| **Intro to Communication Eng. (`ice`)** | *(future)* | 251 | 0 | Not started |
| **Computer Networks (`cn`, IT3080/E)** | *(future)* | 171 | 0 | Not started |

---

## 3. Further Ideas & Roadmap (Cross-Subject)

1. **Cognitive / Skill Tagging (`skill` column in `ai_qbank.sqlite`):**
   - Tag each AI question as `recall` (fact/spec), `concept` (mechanism/comparison), `calculation` (numeric formula), or `pitfall` (lab/debugging mistake).
   - Enables focused pre-exam drills such as *"Calculations Only"* or *"Lab Pitfalls Only"*.
2. **Short Code / Config Bug-Spotting MCQs (3–6 line snippets):**
   - Mirror common exam traps with minimal C/HAL or CubeMX settings (e.g., forgetting `HAL_SuspendTick()` before Sleep, calling `HAL_Delay()` inside an EXTI ISR, passing unshifted `0x3C` to `HAL_I2C_Master_Transmit()`, or forgetting `osDelay()` in a high-priority FreeRTOS task).
3. **Optional `slide_ref` Citation Chip Inside Checked Explanations:**
   - `slide_ref` is already stored in `db/ai_qbank.sqlite` and exported in `data/ai_qbank.bundle.js` — displaying a subtle `Source: Ch 6 EN p4 / Lab 3 p7` line **only after checking an answer** helps students jump directly back to the right slide when they miss a question.
4. **Weakness-Driven Generation via `/api/stats`:**
   - Read per-chapter accuracy from `GET /api/stats?subject=...` after mock exams and generate small, targeted +10–15 Q drill batches specifically for chapters scoring below 70%.
5. **High-Leverage Calculation Generators Across Other Subjects:**
   - **SE (`se`):** parameterized PERT/CPM critical-path & float, Cyclomatic Complexity $V(G)$, and Black-Box BVA/EP test-case count variants.
   - **ICE (`ice`):** Shannon capacity, Nyquist rate, SNR (dB ↔ linear), link budget, and quantization SQNR numerical variants.
   - **CN (`cn`):** CIDR subnetting/VLSM host ranges, TCP `cwnd`/slow-start/RTT throughput traces, CRC remainder, and distance-vector/Dijkstra step questions.
6. **Optional Difficulty Rating (`basic` / `exam` / `hard`):**
   - Lets students warm up with `basic` recall cards before switching Timed Mock to `exam`/`hard` calculation and pitfall questions.
