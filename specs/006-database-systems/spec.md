# Feature Specification — Database Systems (`db`) MCQ Question Bank (Phase 1)

Modeled directly on `tel_quiz/specs/003-embedded-systems/spec.md` and `tel_quiz/specs/constitution.md`.

## Subject Metadata
| Field | English (`en`) | Vietnamese (`vi`) |
|---|---|---|
| `id` | `db` | `db` |
| `sort_order` | `5` | `5` |
| `name` | `Database Systems (IT3292/IT3090)` | `Cơ sở dữ liệu (IT3292/IT3090)` |
| `meta` | `9 Past Final Exams (2019.1–2025.2 · 159 unique MCQs) · Deduplicated & verified` | `9 đề thi cuối kỳ (2019.1–2025.2 · 159 câu trắc nghiệm duy nhất) · Đã lọc trùng & kiểm chứng` |
| `unit` | `Ch` | `Chương` |

## Chapter Mapping (`IT3292E` / `IT3090` Syllabus)
| Chapter | EN Title | VI Title | Questions |
|---:|---|---|---:|
| 1 | `Ch 1: Intro & Relational Model` | `Chương 1: Giới thiệu & Mô hình quan hệ` | 11 |
| 2 | `Ch 2: Relational Algebra` | `Chương 2: Đại số quan hệ` | 22 |
| 3 | `Ch 3: SQL, Views, Triggers & Security` | `Chương 3: SQL, Khung nhìn, Trigger & Bảo mật` | 60 |
| 4 | `Ch 4: Entity-Relationship Model` | `Chương 4: Mô hình Thực thể – Liên kết (ER)` | 9 |
| 5 | `Ch 5: FDs & Normalization` | `Chương 5: Phụ thuộc hàm & Chuẩn hóa` | 43 |
| 6 | `Ch 6: Storage & Indexing` | `Chương 6: Lưu trữ & Đánh chỉ mục` | 6 |
| 7 | `Ch 7: Query Processing & Optimization` | `Chương 7: Xử lý & Tối ưu truy vấn` | 2 |
| 8 | `Ch 8: Transactions & Concurrency` | `Chương 8: Giao dịch & Điều khiển đồng thời` | 6 |
| **Total** | | | **159** |

- **Question types:** `152` single-choice (`single`) + `7` multi-select (`multi`).
- **Quality flags:** `7` marked `flag: "typo"` with clear notes explaining typos or SQL dialect nuances in the original exam papers.
- **Diagrams:** `8` questions reference `6` white-background vector SVGs under `mcq/images/db/` (mapped to `images/db/*.svg` inside `tel_quiz`).

## Preserved Past Exam Papers (`exam_sets`)
Only papers retaining `>= 5` unique canonical questions after deduplication are registered in `exam_sets`:

| `id` | `sort_order` | Title (EN) | Canonical Qs | Duration (min) |
|---|---:|---|---:|---:|
| `db_20252_de_c` | 1 | `Final 2025.2 — Đề C (IT3292)` | 39 | 60 |
| `db_20251_de_d` | 2 | `Final 2025.1 — Đề D (IT3090)` | 29 | 60 |
| `db_20241_lms` | 3 | `Final 2024.1 — LMS Bank (IT3090/IT3292)` | 34 | 60 |
| `db_20231_lms` | 4 | `Final 2023.1 — LMS (IT3090)` | 28 | 60 |
| `db_20202_lms` | 5 | `Final 2020.2 — LMS (IT3090)` | 8 | 10 |
| `db_20192_lms` | 6 | `Final 2019.2 — LMS (IT3090)` | 10 | 15 |
| `db_20191_lms` | 7 | `Final 2019.1 — LMS (IT3090)` | 5 | 10 |

*(Papers `2022.2` and `2023.2` retained 4 and 2 unique canonical questions respectively; those questions remain in the chapter pool with full source attribution in `exp.note`.)*

## Source PDFs & Verification Guarantees
- Source directory: `C:\D\Coong\2026.1\Database\Theory\Exam` (read-only).
- **9 MCQ PDFs processed:** `2025.2`, `2025.1`, `2024.1`, `2023.2`, `2023.1`, `2022.2` (Part II), `2020.2`, `2019.2`, `2019.1`. See `mcq/skipped_log.md` for all unreadable/cut-off items and deduplication notes.
- **Independent Answer Verification:** Every student marking / pen circle / selected radio button in scanned exams was **ignored**. Every FD closure, minimal key, canonical cover, FD equivalence, Chase lossless-join tableau, dependency-preservation projection, normal form classification, and relational algebra table operation was **verified programmatically in Python**, and definitions were cross-checked against `C:\D\Coong\2026.1\Database\Theory\Slides-20261129T083459Z-1-001\Slides`.
- **ER Diagram Cross-Check:** The `TaiKhoan`/`Doituong` ERD (`db_er_taikhoan.svg`) was visually verified at high resolution on `2020.2` p.19 confirming `Email` is a **double oval** (multivalued attribute → separate `TK_Email` table → **4 tables total**).

## `tel_quiz` Compatibility & Formatting Compliance
- **Strict Bilingual Parity:** Non-empty EN & VI for subject, chapters, exam_sets, `q`, all `opts`, `exp.rule`, `exp.wrong`, and `exp.note`.
- **Shuffle-Safe Option References:** Every option reference in `exp.rule`, `exp.wrong`, and `exp.note` uses `{{OPT:0}}`..`{{OPT:k-1}}` tokens.
- **KaTeX Hygiene:** All math uses balanced `$...$` / `$$...$$`, small relation tables use `$$\begin{array}{c|c|...}...\end{array}$$`, prose arrows use Unicode `→`, and zero literal backticks `` ` `` or `[MISSING_IN_PDF]` markers exist.
- **Single-Line Stems & Options:** Because `tel_quiz/css/style.css` does not set `white-space: pre-line` on `.q-text` or `.opt-text`, all stems and options avoid newline-dependent formatting.
- **Zero-Dependency Node.js 24 Runtime:** `mcq/import-db.js` and `mcq/validate-standalone.js` use only built-in `node:sqlite`, `node:fs`, `node:os`, `node:path`.

## Phase 2 Roadmap (`written/`)
Deferred to a future phase: 5 written midterms/finals, `cuoiki20222.pdf` Part I/III, and 6 practical/lab exams (see `written/README.md`).

## Independent 4-Agent Verification Audit (Inside `tel_quiz`)
All **159 MCQs + 6 SVGs** were re-audited by 4 independent verification agents using Python RA execution, `sqlite3` query tests, automated FD/key/Chase/dependency-preservation algorithms, and SVG XML/geometry inspection:
- **Answer keys (`ans`) & question types (`single`/`multi`):** **159 / 159 PASS** (`0` wrong answer keys!).
- **Patched explanation/SVG findings before import:**
  - `Ch 5 Q38` (**CRITICAL explanation**): fixed impossible `AB → D` Chase step (actual trace: `CB → E` then `E → D`).
  - `Ch 5 Q41` (**CRITICAL explanation**): fixed closure `A^+ = ACD` → `A^+ = ABCD`.
  - `Ch 5 Q37, Q40`: added prerequisite Chase steps (`A → B` and `C → B`).
  - `Ch 2 Q12`: fixed inverted EN wording (`duplicate C` → `merge the duplicate C columns`).
  - `Ch 3 Q44`: strengthened runtime `ambiguous column name: NV` disclaimer.
  - `Ch 3 Q27, Q28`: added `NOT NULL` precondition caveat for `NOT IN` and EN/VI `{{OPT:i}}` parity.
  - `Ch 1 Q5, Ch 2 Q6/Q22, Ch 3 Q15/Q42, Ch 4 Q8/Q9, Ch 5 Q7/Q10/Q32/Q35, Ch 6 Q1/Q3, Ch 7 Q1`: minor wording, EN/VI parity, KaTeX spacing, and identifier casing fixes (`Doituong`/`DTuongID`).
  - SVGs (`db_op_tree_product.svg`, `db_er_taikhoan.svg`, `db_er_factory_choices.svg`, `db_hash_buckets.svg`): moved overriding presentation colors into inline `style="..."` and resolved label/oval overlaps (`ThoiHan` note, `n`/`1` edges, `Part# (PK)` stub, `CAR MANUFACTURER` box width).
