# Feature Specification — 002: Software Engineering Written Diagrams Lab & Full Final Exam

## Overview
Add a bilingual **Written Diagrams Lab** inside the **Software Engineering (IT3180/IT4082E)** subject containing 6 real past-exam case studies redrawn as crisp standalone UML2 vector SVGs (`images/written/*.svg`), interactive point-by-point self-grading rubrics, personal scratchpads, strict provenance badges (`verified_lecturer` vs `unverified_model`), and a **Combined Full SE Final Exam** mode (`30 non-repeating MCQs + 1 written case study · 75 min`).

## Functional Requirements
- **FR1 — Sub-mode Switcher (SE only)**: When `subject === "se"` and no mock is active, show a compact toggle between **MCQ Quiz** and **Written Diagrams Lab (6)**.
- **FR2 — Strict Provenance Badges**: Every case study MUST display either:
  - Green `✓ Official Lecturer Solution` (`sourceStatus: "verified_lecturer"`) for Smart Library (`Exam with ans/`), VCB Mobile Banking (`20242` barem), and News Reader (`20251` barem).
  - Amber `⚠ Unverified Reference Solution` (`sourceStatus: "unverified_model"`) for Hanoi Metro (`2024II`), Company Payroll (`2024II`), and AIMS Media Store (`20232`).
- **FR3 — Active-Recall Written Practice**: Per-part tabs (`Q1`, `Q2`, ...) with prompt, point value, persistent `<textarea>` scratchpad (`tel_quiz_written_v1`), hidden-by-default `"Reveal Model Diagram & Answer"` button, click-to-zoom crisp white `.diagram-frame` SVG, textual walkthrough, Common Mistakes callout, and persistent interactive self-grading rubric checkboxes with live part/total score calculation.
- **FR4 — Combined Full SE Final Exam**: Inside SE's Timed Mock setup panel, allow launching a 75-minute exam pairing 30 non-repeating MCQs (`6.0 pts`) with 1 rotating unseen written case study (`4.0 pts`, tracked in `tel_quiz_written_mock_pool_v1`). Lock Part 2 model diagrams/rubrics until submitted; display combined `/ 10.00` score afterward.
- **FR5 — Automated Validation**: Extend `scripts/validate.js` to verify `data/written_se.js` schema, provenance enums, EN/VI completeness, rubric sums matching `part.points` & `totalPoints`, and existence of every referenced SVG file.
- **FR6 — Friend-Agent Guide**: Provide `WRITTEN_EXAM_GUIDE.md` documenting how future agents add/edit case studies and operate the Full Exam mode.

## Non-Functional Requirements
- Works identically in both live `SQLite API` mode and offline/GitHub Pages `Static Bundle` mode (zero external diagram CDN dependencies).
- Preserves Shiina077's clean `e6c4f65` UI simplifications (redesigned Dark Mode pill switch, no formula sheet, no dev badges on MCQ cards).
