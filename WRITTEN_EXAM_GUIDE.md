# Written Diagram Lab — Agent Operating Guide

This guide tells any maintainer or AI agent how the **Software Engineering (IT3180/IT4082E) Written Diagrams Lab** and **Full SE Final Exam Mode** work, how to add or update case studies safely, and what provenance rules MUST be preserved.

---

## 1. File Map

| File | Role |
|---|---|
| `data/written_se.js` | Source of truth for all written case studies (`window.WRITTEN_SE_DATA`). Bilingual EN + VI. |
| `images/written/*.svg` | Standalone UML2 vector diagrams (pure SVG, works offline, light white background for Dark Mode clarity). |
| `scripts/generate_written_svgs.py` | Pure Python SVG generator for the 18 initial diagrams (zero matplotlib dependency). |
| `scripts/validate.js` | Automated validator checking schema, provenance enums, EN/VI completeness, rubric point sums, and SVG existence. |
| `js/app.js` | Renders the **Written Diagrams Lab** (`#writtenLab`) and the **Combined Full SE Final Exam** (`Part 1: 30 MCQs` + `Part 2: Written Diagrams`). |
| `css/style.css` | Styles for provenance banners, case-study tabs, scratchpads, checklists, and Dark Mode crisp `.diagram-frame`. |
| `specs/002-se-written-diagrams/spec.md` | Spec Kit document for this feature. |

---

## 2. Mandatory Provenance Rule (`sourceStatus`)

Every case study **MUST** declare `sourceStatus` explicitly:

- `"verified_lecturer"` — **ONLY** when backed by an actual official lecturer solution, classroom chalkboard photo, or official HUST grading barem PDF. Renders with a **green** `✓ Official Lecturer Solution` badge.
- `"unverified_model"` — Whenever the source exam PDF contained **only the prompt** (or a student's unverified answer). Renders with an **amber** `⚠ Reference Solution (Unverified)` badge.

Never mark an AI-generated or student-sourced diagram as `"verified_lecturer"`. Always explain the exact origin in `sourceNote.en` and `sourceNote.vi`.

---

## 3. Data Schema (`data/written_se.js`)

```js
{
  id: "unique_snake_case_id",
  semester: "2026.1",
  sourceStatus: "verified_lecturer", // or "unverified_model"
  totalPoints: 4.0,
  title: { en: "...", vi: "..." },
  sourceNote: { en: "...", vi: "..." },
  prompt: { en: "...", vi: "..." },
  parts: [
    {
      id: "part_id",
      label: { en: "Q1: Use Case", vi: "Câu 1: Use Case" },
      points: 1.5,
      prompt: { en: "...", vi: "..." },
      diagram: "images/written/<id>_usecase.svg", // or null for text-only parts (e.g. BA / UC Spec)
      modelAnswer: { en: "...", vi: "..." },
      commonMistakes: { en: "...", vi: "..." },
      rubric: [
        {
          id: "globally_unique_rubric_item_id",
          pts: 0.5,
          text: { en: "...", vi: "..." }
        }
      ]
    }
  ]
}
```

### Invariants enforced by `scripts/validate.js`
1. `sourceStatus` must be `"verified_lecturer"` or `"unverified_model"`.
2. `title`, `sourceNote`, `prompt`, `part.label`, `part.prompt`, `part.modelAnswer`, and every `rubric[].text` must have non-empty `en` and `vi` strings.
3. For every part, `sum(rubric[].pts)` must equal `part.points` (tolerance `±0.01`).
4. For every case study, `sum(parts[].points)` must equal `totalPoints` (tolerance `±0.01`).
5. Every non-null `part.diagram` must resolve to an existing file under `tel_quiz/`.

---

## 4. How to Add or Update a Case Study

1. **Create or update the SVG(s):**
   - Put clean vector SVGs in `tel_quiz/images/written/<case_id>_<type>.svg`.
   - Use pure white background (`#ffffff`) so diagrams stay crisp in Dark Mode.
   - Follow standard UML2 notation:
     - Use Case: stick-figure actors, hollow triangle generalization, dashed open-arrow `«include»` (base → included) and `«extend»` (extension → base).
     - Component: 3-layer swimlanes where applicable, top-right component icon, lollipop `○─` provided APIs, dashed open-arrow consumers.
     - Deployment: 3D cube nodes (`«device»`, `«server»`).
     - Class: 3-compartment boxes, `«abstract»` / `«interface»`, hollow diamond `◇` aggregation, solid diamond `◆` composition, hollow triangle inheritance, dashed realization for interfaces.
2. **Add the entry to `data/written_se.js`** following the schema above. Set `sourceStatus` honestly.
3. **Bump cache-busting query string** (`?v=...`) in `index.html` if updating CSS/JS/`written_se.js` for GitHub Pages visitors.
4. **Validate:**
   ```powershell
   node scripts/validate.js
   ```
   Fix any reported error before committing.
5. **Run locally:**
   ```powershell
   node server/index.js
   ```
   Open `http://127.0.0.1:3456`, switch to **Software Engineering (IT3180/IT4082E)** → **Written Diagrams Lab**, verify EN/VI toggle, reveal/hide toggle, zoom, Dark Mode, and live self-grading score updates.

---

## 5. How the Combined Full SE Final Exam Works

- Inside SE's **Timed Mock** setup panel, clicking **Full SE Final (1 Case Study + 30 MCQs · 75 min)**:
  - Draws **30 non-repeating MCQs** from the existing `tel_quiz_mock_pool_v1` pool (scaled to **6.00 pts**: `0.20 pts` each).
  - Draws **1 rotating unseen written case study** from `tel_quiz_written_mock_pool_v1` (scaled to **4.00 pts** proportionally from its `totalPoints`).
  - Displays **`Part 1: 30 MCQs (6.0 pts)`** and **`Part 2: Written Diagrams (4.0 pts)`** tabs inside `#mockBar` sharing the 75-minute countdown timer.
  - Keeps Part 2's model diagrams and rubric **locked** while the exam is running (prompt + personal scratchpad only).
  - Upon clicking **Submit Mock** (or when time reaches `00:00`), unlocks Part 2's model diagrams & interactive self-grading rubric and displays the live combined score:
    **`MCQ (X.XX / 6.00) + Written Self-Grade (Y.YY / 4.00) = Z.ZZ / 10.00`**.

---

## 6. Local Storage Keys Used

| Key | Purpose |
|---|---|
| `tel_quiz_written_v1` | Saved scratchpad text & checked self-grading rubric IDs per case study/part |
| `tel_quiz_written_mock_pool_v1` | Tracks which written case studies have been used in Full SE Final mocks (zero immediate repeats) |
