# Data Model — 001: Hybrid SQLite Question Bank

## 1. SQLite Schema (`db/schema.sql`)

### `subjects`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `TEXT` | `PRIMARY KEY` | e.g. `ice`, `cn`, `se`, `es` |
| `sort_order` | `INTEGER` | `NOT NULL` | Display order |
| `name_en` / `name_vi` | `TEXT` | `NOT NULL` | Subject display name |
| `meta_en` / `meta_vi` | `TEXT` | `NOT NULL` | Short description |
| `unit_en` / `unit_vi` | `TEXT` | `NOT NULL` | `Ch`/`Chương`, `Part`/`Phần` |

### `chapters`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | |
| `subject_id` | `TEXT` | `NOT NULL REFERENCES subjects(id) ON DELETE CASCADE` | |
| `chapter_num` | `INTEGER` | `NOT NULL` | Chapter/Part number |
| `title_en` / `title_vi` | `TEXT` | `NOT NULL` | Localized title |
| — | — | `UNIQUE(subject_id, chapter_num)` | |

### `exam_sets`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `TEXT` | `PRIMARY KEY` | e.g. `ice_google_form`, `cn_part1`..`cn_part5`, `se_20252_sample`, `se_gk242`, `se_otn`, `es_final_2025` |
| `subject_id` | `TEXT` | `NOT NULL REFERENCES subjects(id) ON DELETE CASCADE` | |
| `sort_order` | `INTEGER` | `NOT NULL` | Display order |
| `title_en` / `title_vi` | `TEXT` | `NOT NULL` | Original exam paper title |
| `duration_min` | `INTEGER` | `NOT NULL DEFAULT 45` | Suggested timer in minutes |

### `questions`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Surrogate PK for REST CRUD |
| `subject_id` | `TEXT` | `NOT NULL` | FK to `subjects(id)` |
| `chapter_num` | `INTEGER` | `NOT NULL` | Composite FK `(subject_id, chapter_num)` → `chapters` |
| `question_num` | `INTEGER` | `NOT NULL` | Per-chapter order number |
| `type` | `TEXT` | `CHECK(type IN ('single','multi'))` | |
| `flag` | `TEXT` | `CHECK(flag IN ('corrected','typo') OR flag IS NULL)` | Optional quality badge |
| `q_en` / `q_vi` | `TEXT` | `NOT NULL` | Question stem (KaTeX `$...$` supported) |
| `exp_rule_en` / `exp_rule_vi` | `TEXT` | nullable | Solution & rule |
| `exp_wrong_en` / `exp_wrong_vi` | `TEXT` | nullable | Why wrong options fail |
| `exp_note_en` / `exp_note_vi` | `TEXT` | nullable | Exam / PDF / typo notes |
| `image_path` | `TEXT` | nullable | Relative path to official exam UML/PERT diagram PNG (e.g. `images/se/se_20252_q2.png`) |
| `exam_set_id` | `TEXT` | nullable FK → `exam_sets(id)` | Preserved past exam paper grouping (used by Timed Mock) |
| `exam_order` | `INTEGER` | nullable | 1-based original question order inside `exam_set_id` |
| `updated_at` | `TEXT` | `NOT NULL DEFAULT (datetime('now'))` | ISO-like UTC timestamp |
| — | — | `UNIQUE(subject_id, chapter_num, question_num)` | Natural key |

### `options`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | |
| `question_id` | `INTEGER` | `NOT NULL REFERENCES questions(id) ON DELETE CASCADE` | |
| `opt_index` | `INTEGER` | `NOT NULL` | 0-based order (`A=0, B=1, ...`) |
| `text_en` / `text_vi` | `TEXT` | `NOT NULL` | Option text (KaTeX supported) |
| `is_correct` | `INTEGER` | `CHECK(is_correct IN (0,1))` | 1 if correct |
| — | — | `UNIQUE(question_id, opt_index)` | |

> Note: Prose option-letter references (outside math mode) use `{{OPT:<0-based-index>}}` tokens resolved dynamically against the shuffled `optOrder` in the frontend.

### `attempts`
| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | |
| `subject_id` | `TEXT` | `NOT NULL REFERENCES subjects(id) ON DELETE CASCADE` | |
| `chapter_num` | `INTEGER` | `NOT NULL` | |
| `question_num` | `INTEGER` | `NOT NULL` | |
| `selected_json` | `TEXT` | `NOT NULL` | JSON array of selected 0-based indices |
| `is_correct` | `INTEGER` | `CHECK(is_correct IN (0,1))` | |
| `mode` | `TEXT` | `CHECK(mode IN ('practice','exam'))` | |
| `created_at` | `TEXT` | `NOT NULL DEFAULT (datetime('now'))` | |

## 2. Bilingual JSON Import Format (`it4593_ch2_6_bilingual_qbank.json`)
- Value convention: `string` (shared for both VI and EN, e.g., pure math) or `[vi, en]`.
- `ch`: map of `chapter_num` string → `[vi_title, en_title]`.
- `items[]`:
  - `id`: `"<chapter>.<question>"`
  - `t`: `"s"` (single) or `"m"` (multi)
  - `q`: question stem
  - `o`: `{ "A": ..., "B": ..., "C": ..., "D": ... }`
  - `a`: array of correct letter keys (e.g., `["B"]` or `["A","C"]`)
  - `p`: optional preferred key if single-choice UI
  - `e`: optional solution & rule
  - `w`: optional why wrong options fail
  - `n`: optional PDF typo / ambiguity note

## 3. Static Bundle Format (`data/qbank.bundle.js`)
```js
window.QUIZ_DATA = {
  generatedAt: "2026-12-22T01:00:00.000Z",
  subjects: [
    {
      id: "ice",
      name: { en: "ICE", vi: "Kỹ thuật truyền thông (ICE)" },
      meta: { en: "...", vi: "..." },
      unit: { en: "Ch", vi: "Chương" },
      chapters: [{ id: 1, title: { en: "...", vi: "..." }, count: 18 }],
      questions: [
        {
          id: 1,
          ch: 1,
          n: 1,
          type: "single",
          origin: "exam",
          flag: null,
          q: { en: "...", vi: "..." },
          opts: [{ en: "...", vi: "..." }],
          ans: [2],
          exp: {
            rule: { en: "...", vi: "..." },
            wrong: { en: null, vi: null },
            note: { en: null, vi: null }
          }
        }
      ]
    }
  ]
};
```

## 4. Separate AI-Generated Question Bank (`db/ai_qbank.sqlite` / `db/ai_schema.sql`)
AI-generated practice MCQs are stored **physically separate** from real exam questions (`db/tel_quiz.sqlite`):
- **`chapters`**: `(id, subject_id, chapter_num, title_en, title_vi)` with `UNIQUE(subject_id, chapter_num)`.
- **`questions`**: `(id, subject_id, chapter_num, question_num, type, q_en, q_vi, exp_rule_en, exp_rule_vi, exp_wrong_en, exp_wrong_vi, slide_ref, image_path, updated_at)` with `UNIQUE(subject_id, chapter_num, question_num)` — must not collide with `(subject_id, chapter_num, question_num)` in `tel_quiz.sqlite`.
- **`options`**: `(id, question_id, opt_index, text_en, text_vi, is_correct)`.
- **Static Bundle (`data/ai_qbank.bundle.js`)**:
```js
window.AI_QUIZ_DATA = {
  generatedAt: "2026-12-29T02:30:00.000Z",
  subjects: {
    es: {
      chapters: [{ id: 6, title: { en: "Ch 6: Power Saving Modes", vi: "Chương 6: Chế độ tiết kiệm năng lượng" }, count: 16 }],
      questions: [{ id: 1, ch: 3, n: 11, type: "single", origin: "ai", slideRef: "Ch 3 EN p2 / VN p2", q: {...}, opts: [...], ans: [...], exp: {...}, image: null }]
    }
  }
};
```
