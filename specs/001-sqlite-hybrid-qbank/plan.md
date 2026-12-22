# Implementation Plan — 001: Hybrid SQLite Question Bank

## Architecture Summary
```text
tel_quiz/
├── index.html                        # Thin shell linking CSS, KaTeX, bundle, app.js
├── css/style.css                     # Extracted styles + structured explanation cards
├── js/app.js                         # Hybrid API/static loader + quiz UI
├── data/qbank.bundle.js              # Generated static export (window.QUIZ_DATA)
├── db/
│   ├── schema.sql                    # Normalized SQLite schema
│   └── tel_quiz.sqlite               # Source-of-truth SQLite database
├── server/index.js                   # Zero-dep Node 24 REST API + static server
├── scripts/
│   ├── migrate-from-legacy.js        # One-time migration from legacy 4 JS files
│   ├── import-qbank.js               # Reusable bilingual JSON importer (Ch 2–6 merge)
│   ├── export-static.js              # Exports SQLite -> data/qbank.bundle.js
│   └── validate.js                   # DB integrity, parity, & LaTeX hygiene validator
├── specs/                            # Spec Kit docs
│   ├── constitution.md
│   └── 001-sqlite-hybrid-qbank/
│       ├── spec.md
│       ├── data-model.md
│       ├── contracts/api.md
│       ├── plan.md
│       └── tasks.md
├── package.json
└── README.md
```

## Phases
1. **Spec Kit & Source Staging** — Copy `it4593_ch2_6_bilingual_qbank.json` to scratch; write constitution, spec, data-model, API contract, plan, tasks.
2. **Database & Tooling** — Implement `db/schema.sql`, `migrate-from-legacy.js`, `import-qbank.js`, `export-static.js`, `validate.js`, `package.json`.
3. **REST API Server** — Implement `server/index.js` using `node:http` and `node:sqlite`.
4. **Frontend Refactor** — Split `index.html` into `index.html`, `css/style.css`, `js/app.js` with hybrid API/static loading and structured explanation blocks (`rule`, `wrong`, `note`).
5. **Migration, Merge & Cleanup** — Migrate legacy 418 Qs → merge Ch 2–6 extended answers (→ 421 Qs) → export static bundle → validate → remove legacy 4 monolithic JS files → update `README.md`.
6. **Verification** — Smoke test REST API endpoints (clean up synthetic attempts), verify live UI + exhaustive KaTeX rendering across all 421 EN + VI questions, and verify plain static fallback (`Static Bundle` mode).

## Key Merge Safeguards (Ch 2–6)
- Preserve valid legacy `2.14` stem/options/answer while adding rich bilingual `rule` + `wrong` explanation (JSON `2.14` is garbled with `[MISSING_IN_PDF]`).
- Convert `t: "s"` items with multiple correct keys (`2.8`, `4.8`, `5.9`) to `type = 'multi'` and note preferred key `p` in `exp_note`.
- Upgrade piecewise expressions (`2.11`, `6.6`, `6.14`, `6.15`) to clean `\displaystyle \begin{cases}` and tall integrals/limits/fractions to `\displaystyle`.
- Fall back to legacy `exp` when JSON omits both `e` and `w` (`6.4`, `6.8`).
- Normalize prose `->` (outside `$...$`) to `→`.
