# Spec 005 — ICE 5-Point Written Exam Lab

## Goal
Mirror the real **IT4593 / IT4593E (Introduction to Communications Engineering)** final exam format, which includes **5.00 points of written problems**, inside `tel_quiz`'s generalized Written Lab (`index.html`, `js/app.js`, `scripts/validate.js`).

This phase delivers the **complete Exercise folder bank: 11 cohesive 5.00-point sets (`67` non-MATLAB written exercises)** built with a **6-Solver Wave 1** and independently audited by a **4-Verifier Wave 2** against IT4593 Lecture Notes and official PDFs.

## Data & Asset Pipeline
- **Data file:** `tel_quiz/data/written_ice.js` (`window.WRITTEN_ICE_DATA`, v2.0, generated from verified shard JSONs by `tel_quiz/scripts/build_written_ice.py`).
- **Diagram generators:** `tel_quiz/scripts/generate_written_ice_figs.py` (original 5 demo SVGs) + `tel_quiz/scripts/ice_figs/gen_shard_1.py` .. `gen_shard_6.py` (50 additional SVGs + Python numerical assertions).
- **Output figures:** `tel_quiz/images/written_ice/*.svg` — **55 unique crisp vector SVGs** (`svg.fonttype = "path"`, explicit `#ffffff` background, 0 `<text>` tags, 0 raster images, 0 orphaned files, 0 missing files).
- **Prompt vs Solution diagrams:**
  - `part.promptDiagram`: shown **before** reveal (blank constellations, input waveforms, BAC diagram, Nyquist prompt curves).
  - `part.diagram`: shown **after** reveal (exact shaded Voronoi partitions, transformed waveforms, matched filter outputs, multi-bit sampling, PSD/RRC/RF spectra, semilog SER/BER waterfall curves).

## Complete 11-Set Inventory (67 Exercises · 55.00 Points)
| Set ID | Label | Source PDF | Exercises | Parts | Points |
|---|---|---|---:|---:|---:|
| `ice_ex01_signals` | `Ex 01A` | `Exercise_01E (1).pdf` | Ex 1–6 | 6 | 5.00 |
| `ice_ex01_transforms` | `Ex 01B` | `Exercise_01E (1).pdf` | Ex 7–12 | 6 | 5.00 |
| `ice_ex02_basis` | `Ex 02A` | `Exercise_02E (1).pdf` | Ex 1–7 | 7 | 5.00 |
| `ice_ex02_passband` | `Ex 02B` | `Exercise_02E (1).pdf` | Ex 8–12 | 5 | 5.00 |
| `ice_ex02_constellations` | `Ex 02C` | `Exercise_02E (1).pdf` | Ex 13–18 | 6 | 5.00 |
| `ice_ex02_prob` | `Ex 02D` | `Exercise_02E (1).pdf` | Ex 19–25 | 7 | 5.00 |
| `ice_ex03_voronoi` | `Ex 03A` | `Exercise_03E.pdf` | Ex 1–6 | 6 | 5.00 |
| `ice_ex03_receivers` | `Ex 03B` | `Exercise_03E.pdf` | Ex 7–12 | 6 | 5.00 |
| `ice_ex03_ber` | `Ex 03C` | `Exercise_03E.pdf` | Ex 13–18 | 6 | 5.00 |
| `ice_ex04_isi_nyquist` | `Ex 04.1` | `Exercise_04.1E (1).pdf` | Ex 1–7 | 7 | 5.00 |
| `ice_ex04_pam_ask` | `Ex 04.2` | `Exercise_04.2E (1).pdf` | Ex 1–5 | 5 | 5.00 |

- **Duplicate skipped:** `Exercise_02E (2).pdf` is SHA-256 identical (`9F50B689...`) to `Exercise_02E (1).pdf`.
- **MATLAB coding labs skipped (not written exam problems):** `01E` p15–16 (`Bài tập mô phỏng 1` & `2`), `02E` p30 (2-ASK sim), `03E` p24–28 (QPSK sim).

## Mandatory IT4593E Normalization Standards Enforced
1. **Orthonormal Basis:** Every $b_j(t)$ strictly unit-energy ($\|b_j\|^2 = 1$) and mutually orthogonal ($\langle b_i, b_j \rangle = 0$): baseband $\frac{1}{\sqrt{T}}P_T(t)$, Bi-RZ $\sqrt{\frac{2}{T}}P_{T/2}(t)$, passband $\sqrt{\frac{2}{T}}P_T(t)\cos/\sin(2\pi f_0 t)$. Carrier condition $f_0 = nR_b$ ($f_0 T \in \mathbb{N}^*$) explicitly stated. Parseval identity $\|\mathbf{s}_i\|^2 = \int_0^T |s_i(t)|^2\,dt$ verified numerically.
2. **Matched Filter & Pulses:** Normalized causal $h_j(t) = b_j(T - t)$ preserving noise variance $N_0/2$ (with unnormalized $s_i(T - t)$ scaling noted). Unit-energy pulses $p(t) = q(t) = \frac{1}{\sqrt{T}}P_T(t)$ in `Ex 04.1-4` and `Ex 04.1-7`.
3. **AWGN & Bayes Posteriors:** Projected noise $\sigma^2 = N_0/2$ per orthonormal axis; posteriors normalized strictly so $\sum_i P(s_i \mid \boldsymbol{\rho}) = 1$ (with slide coordinate-scale convention explicitly documented in `Ex 03-5` and `Ex 03-6`).
4. **Power, PSD, Nyquist & SER/BER:** $1\,\Omega$ normalized load; $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ stated; consistent $X_{\text{RC}}(0) = T$ Nyquist scaling; equal-$E_b/N_0$ BER comparisons with both $Q(\cdot)$ and $\operatorname{erfc}(\cdot)$ forms under Gray coding.

## Provenance & Validation Rules
- `sourceStatus: "unverified_model"` on all 11 sets (official prompts from `Exercise_*.pdf` without bundled official lecturer written keys; every solution numerically verified in Python).
- Strictly bilingual **EN + VI** across all fields; KaTeX `$...$` / `$$...$$` required for all math; `validate.js` enforces zero raw backticks, zero `_^{}\` outside math spans, balanced braces, valid SVG existence, and exact `5.00` set / `part.points` rubric sums.

## Independent Verification Summary (Wave 2 — 4 Verifier Agents)
- **Total audited:** 67 / 67 exercises, 55 / 55 SVGs, 505 / 505 EN/VI pairs, 204 / 204 rubric items.
- **CRITICAL errors:** `0`.
- **MINOR findings patched before release:**
  - `Ex 04.2-3`: normalized `G_s(f) = (\sigma_a^2/T) X_{\text{RC}}(f)` with `X_{\text{RC}}(0) = T` matching `Ex 04.1-6`, plus EN/VI parity (`0.25`, `5461.25`).
  - `Ex 04.1-3`: fixed `-0` signed-zero plot label in `ex041_p3_sinc.svg`.
  - `Ex 02-25`: corrected WSCS period to $T_0 = 1/f_c$ (reduces to $1/(2f_c)$ when $\mu_X = 0$) and added $1\,\Omega$ load normalization note.
  - `Ex 02-15`: distinguished $f_0 T = n$ ($k=1$) vs $f_0 T = 2n$ ($k=2$ QPSK) and marked $f_0 \gg 1/T$ orthogonality as approximate.
  - `Ex 02-23`: refined $f_c = 0$ degenerate exception wording.
  - `Ex 03-17`: clarified only SER is exact for 1-D 4-PAM while Gray BER is asymptotic.
  - `Ex 03-15`: added sum-frequency condition ($f_1 + f_2 = k/(2T)$ or $\gg 1/T$) for coherent 2-FSK orthogonality.
  - `Ex 03-14`: tightened $f_0 T = n \in \mathbb{N}^*$.
  - `Ex 02-13`, `02-18`: added equivalent $\operatorname{erfc}(\cdot)$ forms alongside $Q(\cdot)$.
  - `Ex 03-18`, `04.2-4`: restated "equiprobable" explicitly in part prompts.
  - `Ex 04.2-1`: added $1\,\Omega$ load normalization and normalized $\operatorname{sinc}$ convention.
  - `Ex 04.2-5`: added flat-top half-width $1.5\text{ kHz}$ in VI for 1:1 parity.
  - `Ex 02-1, 3, 5` (rubrics): standardized VI term `"hàm cơ sở đơn vị"` → `"hàm cơ sở trực chuẩn"`.
  - `Ex 03-4`: `"open angular wedges"` → `"angular wedges"`.

## Potential Future Expansion
- Supplemental end-of-chapter written problems from `IT4593_LectureNotes-*.pdf` (Ch 2–6) not covered in `Exercise_01E`–`04.2E`.
