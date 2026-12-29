# Feature Specification — 004: Computer Networks Chapters 1–6, Past Exam Timed Mock & Written Problems Lab

## Overview
Refactor **Computer Networks (`cn`, IT3080/IT3080E)** so its default browsing mode organizes all **171 verified MCQs** into the 6 course chapters from `Computer Network/Slide/New Slide` (Ch 1–5) and `Old Slide/Chapter 6 - Application layer` (Ch 6), preserve all **5 original past exam papers** as a sub-option inside **Timed Mock**, and extract every slide/theory written problem into a bilingual **Written Problems Lab** matching the SE Written Lab UX.

## Functional Requirements
- **FR1 — Chapter-First Default Mode (`cn`):**
  - Reclassify all 171 existing `cn` MCQs deterministically via `scripts/refactor-cn-chapters.js`:
    - `Ch 1: Concept of Computer Networks` (32 Qs)
    - `Ch 2: Physical Layer` (11 Qs)
    - `Ch 3: Data Link Layer` (43 Qs)
    - `Ch 4: Network Layer` (62 Qs)
    - `Ch 5: Transport Layer` (12 Qs)
    - `Ch 6: Application Layer` (11 Qs)
  - Preserves all stems, options, answer keys, explanations, and flags verbatim.
- **FR2 — Preserved Past Exam Sets (`exam_sets` table):**
  - New `exam_sets` table + `questions.exam_set_id` / `questions.exam_order` columns preserve all 5 exact past exam papers (`cn_part1` = 45 Qs, `cn_part2` = 31 Qs, `cn_part3` = 35 Qs, `cn_part4` = 20 Qs, `cn_part5` = 40 Qs).
  - Inside **Timed Mock**, subjects with `examSets` display a 2-tab switcher: **`🎲 Mixed from Chapters`** (non-repeating stratified chapter pool) vs **`📋 Past Exam Papers (5)`** (exact original question order, editable duration, does not mutate the mixed mock pool).
- **FR3 — CN Written Problems Lab (`data/written_cn.js` + `images/written_cn/`):**
  - Generalized Written Lab toggle shows `📐 Written Problems Lab (8)` on `cn` (while keeping `Full SE Final` strictly on `se`).
  - **8 slide-sourced problem sets (17 parts total, all `verified_lecturer`):**
    1. Ch 1: Delay, Pipe Capacity & Addressing (p29, p73)
    2. Ch 2: Line Coding & Manchester Decoding (p26, p27 — with `ch2_ex1_linecodes.svg`, `ch2_ex2_prompt.svg`, `ch2_ex2_solution.svg`)
    3. Ch 3: Checksum, CRC & Link-Layer ARQ (p09, p12, p23)
    4. Ch 4: IPv4 Classes, CIDR Masks & Subnetting (p09, p11, p13)
    5. Ch 4: Fragmentation, CIDR LPM & Static Routing (p20, p58 — with `ch4_static_routing.svg`)
    6. Ch 4: Dijkstra & Distance-Vector Routing (p67, p73–74 — with `ch4_dijkstra.svg`, `ch4_dv_grid.svg`)
    7. Ch 5: Selective Repeat Dilemma & TCP Window Timing (p25, p43 — flags slide #92 `100 ms` vs `3 ms` typo)
    8. Ch 6: Web Caching Utilization & Delay (Old Slide s52–s55)
  - Supports `part.promptDiagram` (visible before reveal), `part.diagram` (solution SVG revealed on demand), KaTeX math rendering inside the Written Lab, persistent scratchpads, and interactive self-grading rubrics.
- **FR4 — Validation:** `scripts/validate.js` verifies `examSets` counts & unique ordering, both `written_se.js` and `written_cn.js` (including KaTeX balance & SVG disk existence), and exact SQLite ↔ bundle parity.
