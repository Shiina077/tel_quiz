"""Extract raw Software Engineering (IT3180/IT4082E) MCQs & real official exam UML/PERT diagrams.

Sources (read-only):
  - Exam/Công nghệ phần mềm - quiz LMS.pdf
  - Exam/Công nghệ phần mềm - ôn tập trắc nghiệm.pdf
  - Exam/Công nghệ phần mềm - giữa kì 20242.pdf
  - Exam/Công nghệ phần mềm - đề mẫu kì 20252.pdf
  - Slide/*.pdf (summary text for grounding explanations)

Outputs:
  - <artifactDir>/scratch/se_raw_extracted.json
  - <artifactDir>/scratch/se_slides_summary.txt
  - tel_quiz/images/se/*.png (ONLY real embedded exam diagrams)
"""
from __future__ import annotations

import json
import os
import re
import unicodedata
from collections import Counter
from pathlib import Path

import pymupdf

SE_ROOT = Path(r"C:\D\Coong\2026.1\Introduction to Software Engineering")
EXAM_DIR = SE_ROOT / "Exam"
SLIDE_DIR = SE_ROOT / "Slide"
REPO_ROOT = Path(__file__).resolve().parent.parent
IMG_OUT_DIR = REPO_ROOT / "images" / "se"
SCRATCH_DIR = Path(r"C:\Users\ADMIN\.gemini\antigravity\brain\0533d0e6-b558-48b1-80df-9fb2c0da49a8\scratch")

IMG_OUT_DIR.mkdir(parents=True, exist_ok=True)
SCRATCH_DIR.mkdir(parents=True, exist_ok=True)

# Clear old extracted images to avoid stale files on re-run
for old in IMG_OUT_DIR.glob("*.png"):
    old.unlink()

CHAPTER_TITLES = {
    1: {"en": "Ch 1: Overview of SE", "vi": "Chương 1: Tổng quan CNPM"},
    2: {"en": "Ch 2: Software Lifecycle", "vi": "Chương 2: Vòng đời phần mềm"},
    3: {"en": "Ch 3: Agile Methodology", "vi": "Chương 3: Phương pháp Agile"},
    4: {"en": "Ch 4: Project Management", "vi": "Chương 4: Quản lý dự án"},
    5: {"en": "Ch 5: Configuration Mgmt", "vi": "Chương 5: Quản lý cấu hình"},
    6: {"en": "Ch 6: Requirements Eng.", "vi": "Chương 6: Kỹ nghệ yêu cầu"},
    7: {"en": "Ch 7: Software Design", "vi": "Chương 7: Thiết kế phần mềm"},
    8: {"en": "Ch 8: Software Construction", "vi": "Chương 8: Xây dựng phần mềm"},
    9: {"en": "Ch 9: Quality Assurance", "vi": "Chương 9: Đảm bảo chất lượng"},
    10: {"en": "Ch 10: 20252 Sample Final", "vi": "Chương 10: Đề mẫu 20252"},
}


def norm_text(s: str) -> str:
    s = unicodedata.normalize("NFC", s or "")
    s = s.lower()
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"[^\w\s]", "", s)
    return s.strip()


def clean_str(s: str) -> str:
    s = unicodedata.normalize("NFC", s or "")
    # Remove private-use FontAwesome glyphs (Moodle checkmarks/icons)
    s = re.sub(r"[\uf000-\uf8ff]", "", s)
    # Remove ASCII control characters except newline/tab
    s = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def save_xref_image(doc: pymupdf.Document, xref: int, fname: str) -> str | None:
    try:
        pix = pymupdf.Pixmap(doc, xref)
        if pix.n - pix.alpha >= 4:  # CMYK -> RGB
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        out = IMG_OUT_DIR / fname
        pix.save(str(out))
        return f"images/se/{fname}"
    except Exception as e:
        print(f"  WARN: failed to save image {fname} (xref={xref}): {e}")
        return None


def page_question_images(page: pymupdf.Page, min_x: float = 0, max_x: float = 9999,
                         min_y: float = 0, max_y: float = 9999,
                         min_w: float = 80, min_h: float = 45) -> list[dict]:
    out = []
    seen_xref = set()
    for info in page.get_image_info(xrefs=True):
        xref = info.get("xref")
        if not xref or xref in seen_xref:
            continue
        bb = info["bbox"]
        w, h = bb[2] - bb[0], bb[3] - bb[1]
        if bb[0] >= min_x and bb[2] <= max_x and bb[1] >= min_y and bb[3] <= max_y and w >= min_w and h >= min_h:
            # Exclude huge full-page background scans if any
            if w > page.rect.width * 0.95 and h > page.rect.height * 0.9:
                continue
            seen_xref.add(xref)
            out.append({"xref": xref, "bbox": bb, "w": w, "h": h})
    return sorted(out, key=lambda d: (d["bbox"][1], d["bbox"][0]))


# ============================================================
# 1. Moodle Parser (quiz LMS.pdf & giữa kì 20242.pdf)
# ============================================================
def parse_moodle_pdf(pdf_path: Path, source_tag: str, default_ch: int = 10) -> tuple[list[dict], list[str]]:
    doc = pymupdf.open(str(pdf_path))
    items: list[dict] = []
    skipped: list[str] = []

    cur_ch = default_ch
    # Gather ordered events (text blocks + question-area images)
    events: list[dict] = []
    for pidx, page in enumerate(doc):
        txt = page.get_text()
        m = re.search(r"Chương\s+(\d+)", txt)
        if m and source_tag == "lms":
            cur_ch = int(m.group(1))

        p_imgs = page_question_images(
            page,
            min_x=115,
            max_x=page.rect.width - 10,
            min_y=45,
            max_y=page.rect.height - 40,
            min_w=95,
            min_h=55,
        )
        # Filter out known Moodle header/footer/avatar noise: usually small square icons <= 105x105 near top or banner
        filtered_imgs = []
        for im in p_imgs:
            # Skip tiny square icons / HUST badges
            if im["w"] <= 105 and im["h"] <= 105 and abs(im["w"] - im["h"]) < 15:
                continue
            filtered_imgs.append(im)

        page_ev = []
        for b in page.get_text("blocks"):
            x0, y0, x1, y1, text, *_ = b
            s = text.strip()
            if not s:
                continue
            if x0 < 120:
                continue
            if y0 < 40 or y1 > page.rect.height - 35:
                continue
            if any(k in s for k in [
                "Hide sidebars", "Copyright ©", "Jump to...", "Started on",
                "State\nFinished", "BL-IT3180", "BL-IT4082", "Dashboard",
                "Home Courses", "Completed on", "Time taken", "Attempt review",
                "Video 0", "BKElearning", "lms.hust.edu.vn"
            ]):
                continue
            page_ev.append({"kind": "text", "y": y0, "x": x0, "ch": cur_ch, "page": pidx + 1, "text": s})

        for im in filtered_imgs:
            page_ev.append({"kind": "img", "y": im["bbox"][1], "x": im["bbox"][0], "ch": cur_ch, "page": pidx + 1, "xref": im["xref"], "w": im["w"], "h": im["h"]})

        page_ev.sort(key=lambda e: (round(e["y"], 1), round(e["x"], 1)))
        events.extend(page_ev)

    # Group into questions ending at "The correct answer"
    cur_blocks: list[dict] = []
    q_counter = 0
    for ev in events:
        cur_blocks.append(ev)
        if ev["kind"] == "text" and "The correct answer" in ev["text"]:
            q_counter += 1
            ch = cur_blocks[0]["ch"]
            full_text = "\n".join(e["text"] for e in cur_blocks if e["kind"] == "text")
            imgs = [e for e in cur_blocks if e["kind"] == "img"]

            # Detect question type
            is_multi = "Select one or more:" in full_text
            q_type = "multi" if is_multi else "single"

            # Split into stem, options block, answer key
            sel_m = re.search(r"Select one(?: or more)?:\s*\n", full_text)
            key_m = re.search(r"The correct answers?\s+(?:is|are):\s*(.+)$", full_text, re.S)
            if not sel_m or not key_m:
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: missing Select/key marker")
                cur_blocks = []
                continue

            stem = clean_str(full_text[:sel_m.start()])
            # Strip trailing stray Moodle quiz nav labels if any
            stem = re.sub(r"^(?:◄.*?\n)+", "", stem).strip()
            opts_raw = full_text[sel_m.end():key_m.start()]
            key_raw = clean_str(key_m.group(1))
            key_raw = re.sub(r"\s+", " ", key_raw).strip()

            # Parse options labeled a. b. c. d. e. f.
            opt_parts = re.split(r"(?:^|\n)\s*([a-h])\.\s+", opts_raw)
            opts: list[str] = []
            if len(opt_parts) >= 5:
                for i in range(1, len(opt_parts), 2):
                    val = clean_str(opt_parts[i + 1])
                    val = re.sub(r"\s+", " ", val).strip()
                    opts.append(val)
            else:
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: could not split options ({stem[:50]})")
                cur_blocks = []
                continue

            # Skip questions with empty options (pure image-based options)
            if len(opts) < 2 or any(not o for o in opts):
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: empty/image-only option ({stem[:50]})")
                cur_blocks = []
                continue

            # Skip questions referencing multiple option images (>= 3 images in question block)
            if len(imgs) >= 3:
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: multiple option images ({len(imgs)}) ({stem[:50]})")
                cur_blocks = []
                continue

            # Match official key text(s) against options
            ans_indices: list[int] = []
            if q_type == "single":
                kn = norm_text(key_raw)
                exact = [i for i, o in enumerate(opts) if norm_text(o) == kn]
                if not exact:
                    exact = [i for i, o in enumerate(opts) if kn and (kn in norm_text(o) or norm_text(o) in kn)]
                if len(exact) >= 1:
                    ans_indices = [exact[0]]
            else:
                # Multi-select: Moodle separates answers by ", " (careful with commas inside options!)
                remaining = norm_text(key_raw)
                matched = []
                # Sort options longest-first so substrings don't greedily eat shorter matches
                for i in sorted(range(len(opts)), key=lambda idx: len(norm_text(opts[idx])), reverse=True):
                    on = norm_text(opts[i])
                    if on and on in remaining:
                        matched.append(i)
                        remaining = remaining.replace(on, " ", 1)
                ans_indices = sorted(set(matched))

            if not ans_indices:
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: unmatched key '{key_raw[:50]}' vs {opts}")
                cur_blocks = []
                continue

            # If a single-choice stem has an image (1 or 2 images -> pick the largest stem diagram)
            img_rel = None
            if len(imgs) >= 1:
                best_im = max(imgs, key=lambda d: d["w"] * d["h"])
                fname = f"se_{source_tag}_ch{ch}_p{best_im['page']}_q{q_counter}.png"
                img_rel = save_xref_image(doc, best_im["xref"], fname)

            if len(stem) < 8:
                skipped.append(f"{source_tag} ch{ch} #{q_counter}: stem too short ({stem!r})")
                cur_blocks = []
                continue

            items.append({
                "source": source_tag,
                "ch": ch,
                "orig_n": q_counter,
                "type": q_type if len(ans_indices) == 1 or q_type == "multi" else "multi",
                "q_raw": stem,
                "opts_raw": opts,
                "ans": ans_indices,
                "key_raw": key_raw,
                "image": img_rel,
            })
            cur_blocks = []

    return items, skipped


# ============================================================
# 2. IT4082E Practice Test (ôn tập trắc nghiệm.pdf, AMC 2-col)
# ============================================================
def parse_otn_pdf(pdf_path: Path) -> tuple[list[dict], list[str]]:
    doc = pymupdf.open(str(pdf_path))
    items: list[dict] = []
    skipped: list[str] = []

    # Collect ordered elements per column across all pages
    col_events: list[dict] = []
    for pidx, page in enumerate(doc):
        if "PHIẾU TRẢ" in page.get_text():
            break
        mid_x = page.rect.width / 2
        # Collect filled black answer bubbles (AMC marks correct answer with solid black circle)
        bubbles = []
        for dr in page.get_drawings():
            if dr.get("fill") == (0.0, 0.0, 0.0):
                r = dr["rect"]
                if 5 <= r.width <= 15 and 5 <= r.height <= 15:
                    col = 0 if r.x0 < mid_x else 1
                    bubbles.append({"col": col, "x": (r.x0 + r.x1) / 2, "y": (r.y0 + r.y1) / 2})

        p_imgs = page_question_images(page, min_y=30, max_y=page.rect.height - 25, min_w=70, min_h=45)

        # Process left column then right column
        for col in [0, 1]:
            c_min_x = 0 if col == 0 else mid_x - 5
            c_max_x = mid_x + 5 if col == 0 else page.rect.width
            c_ev = []
            for b in page.get_text("blocks"):
                x0, y0, x1, y1, text, *_ = b
                cx = (x0 + x1) / 2
                if not (c_min_x <= cx <= c_max_x):
                    continue
                if y0 < 38 or y1 > page.rect.height - 25:
                    continue
                s = text.strip()
                if not s or s.upper() == "CORRECTED":
                    continue
                # Skip top exam header box on page 1
                if pidx == 0 and y0 < 120:
                    continue
                c_ev.append({"kind": "text", "y": y0, "y1": y1, "x": x0, "col": col, "page": pidx + 1, "text": s, "lines": []})
            # Attach exact line Y positions for matching filled bubbles!
            # Rebuild with get_text("dict") for precise option-line Y matching
            line_items = []
            for b in page.get_text("dict")["blocks"]:
                if b["type"] != 0:
                    continue
                for ln in b["lines"]:
                    bb = ln["bbox"]
                    cx = (bb[0] + bb[2]) / 2
                    if not (c_min_x <= cx <= c_max_x):
                        continue
                    if bb[1] < 38 or bb[3] > page.rect.height - 25:
                        continue
                    if pidx == 0 and bb[1] < 120:
                        continue
                    ltxt = "".join(sp["text"] for sp in ln["spans"]).strip()
                    if not ltxt or ltxt.upper() == "CORRECTED":
                        continue
                    line_items.append({
                        "kind": "line",
                        "y": bb[1],
                        "yc": (bb[1] + bb[3]) / 2,
                        "x": bb[0],
                        "col": col,
                        "page": pidx + 1,
                        "text": ltxt,
                    })
            # Match bubbles on this page & column to nearest line starting with A/B/C/D or option text
            col_bubbles = [bu for bu in bubbles if bu["col"] == col]
            for bu in col_bubbles:
                # Find closest line whose x is slightly right of bubble and y aligns
                cands = [li for li in line_items if abs(li["yc"] - bu["y"]) < 10 and li["x"] >= bu["x"] - 12]
                if cands:
                    best = min(cands, key=lambda li: abs(li["yc"] - bu["y"]) + abs(li["x"] - bu["x"]) * 0.1)
                    best["filled"] = True

            for im in p_imgs:
                icx = (im["bbox"][0] + im["bbox"][2]) / 2
                if c_min_x <= icx <= c_max_x:
                    line_items.append({
                        "kind": "img",
                        "y": im["bbox"][1],
                        "yc": (im["bbox"][1] + im["bbox"][3]) / 2,
                        "x": im["bbox"][0],
                        "col": col,
                        "page": pidx + 1,
                        "xref": im["xref"],
                        "w": im["w"],
                        "h": im["h"],
                    })

            line_items.sort(key=lambda e: (e["y"], e["x"]))
            col_events.extend(line_items)

    # Walk column events tracking Chapter & Câu
    cur_ch = 1
    cur_q: dict | None = None
    raw_qs: list[dict] = []

    def flush():
        nonlocal cur_q
        if cur_q:
            raw_qs.append(cur_q)
            cur_q = None

    for ev in col_events:
        if ev["kind"] == "line":
            txt = ev["text"]
            cm = re.match(r"^(?:\d+\s+)?Chapter\s+(\d+)\s*:", txt, re.I)
            if cm:
                cur_ch = int(cm.group(1))
                continue
            qm = re.match(r"^Câu\s+(\d+)\s*:\s*(.*)$", txt)
            if qm:
                flush()
                cur_q = {
                    "ch": cur_ch,
                    "orig_n": int(qm.group(1)),
                    "page": ev["page"],
                    "stem_lines": [qm.group(2)] if qm.group(2).strip() else [],
                    "opts": [],  # list of {letter, lines, filled}
                    "imgs": [],
                }
                continue
            if cur_q is None:
                continue
            # Check if line starts an option: A/B/C/D letter (sometimes AMC strips letter before filled circle!)
            if ev.get("filled"):
                # Remove leading A/B/C/D if present
                om = re.match(r"^([A-D])\s+(.*)$", txt)
                opt_txt = om.group(2) if om else txt
                cur_q["opts"].append({"lines": [opt_txt], "filled": True})
            else:
                om = re.match(r"^([A-D])\s+(.*)$", txt)
                if om and len(cur_q["opts"]) < 4 and (om.group(1) == "ABCD"[len(cur_q["opts"])] or txt.startswith(om.group(1) + " ")):
                    # Check if this is truly option letter matching expected position
                    expected_letter = "ABCD"[len(cur_q["opts"])]
                    # When a bubble is filled, PyMuPDF doesn't emit the letter text inside the bubble, so next option matches expected or later letter
                    if om.group(1) in "ABCD" and ("ABCD".index(om.group(1)) == len(cur_q["opts"])):
                        cur_q["opts"].append({"lines": [om.group(2)], "filled": False})
                    elif len(cur_q["opts"]) == 0:
                        cur_q["stem_lines"].append(txt)
                    else:
                        cur_q["opts"][-1]["lines"].append(txt)
                elif len(cur_q["opts"]) == 0:
                    cur_q["stem_lines"].append(txt)
                else:
                    cur_q["opts"][-1]["lines"].append(txt)
        elif ev["kind"] == "img" and cur_q is not None:
            cur_q["imgs"].append(ev)
    flush()

    for rq in raw_qs:
        stem = clean_str(" ".join(rq["stem_lines"]))
        opts = [clean_str(" ".join(o["lines"])) for o in rq["opts"]]
        ans = [i for i, o in enumerate(rq["opts"]) if o["filled"]]
        if len(opts) != 4 or not ans:
            skipped.append(f"otn ch{rq['ch']} q{rq['orig_n']}: opts={len(opts)} ans={ans} ({stem[:50]})")
            continue
        img_rel = None
        if rq["imgs"]:
            best = max(rq["imgs"], key=lambda d: d["w"] * d["h"])
            img_rel = save_xref_image(doc, best["xref"], f"se_otn_ch{rq['ch']}_q{rq['orig_n']}.png")
        items.append({
            "source": "otn",
            "ch": rq["ch"],
            "orig_n": rq["orig_n"],
            "type": "single" if len(ans) == 1 else "multi",
            "q_raw": stem,
            "opts_raw": opts,
            "ans": ans,
            "image": img_rel,
        })

    return items, skipped


# ============================================================
# 3. 20252 Sample Final (đề mẫu kì 20252.pdf, 54 Qs)
# ============================================================
def parse_20252_pdf(pdf_path: Path) -> tuple[list[dict], list[str]]:
    doc = pymupdf.open(str(pdf_path))
    items: list[dict] = []
    skipped: list[str] = []

    # Use PyMuPDF natural reading order (NOT y-re-sorted blocks) so AMC questions stay intact
    full_pages: list[str] = []
    page_imgs: list[tuple[int, dict]] = []  # (page_idx, img_info)
    q_page_y: dict[int, tuple[int, float]] = {}

    for pidx, page in enumerate(doc):
        txt = page.get_text("text")
        if "PHIẾU TRẢ" in txt:
            break
        # Record exact Y of each "Câu N:" on this page for diagram pairing
        for b in page.get_text("blocks"):
            x0, y0, x1, y1, btxt, *_ = b
            for m in re.finditer(r"Câu\s+(\d+)\s*:", re.sub(r"\s+", " ", btxt)):
                qn = int(m.group(1))
                if qn not in q_page_y:
                    q_page_y[qn] = (pidx, y0)
        for im in page_question_images(page, min_y=30, max_y=page.rect.height - 35, min_w=70, min_h=45):
            page_imgs.append((pidx, im))

        # Strip page header/footer lines
        clean_lines = []
        for ln in txt.splitlines():
            s = ln.strip()
            if not s or s == "y":
                continue
            if re.match(r"^\+32/\d+/\d+\+$", s):
                continue
            if any(k in s for k in ["Mã đề:", "Thi cuối kỳ", "IT3180 - Nhập môn", "Công nghệphần mềm", "Công nghệ phần mềm", "Ngày 23/05/2026", "Đềthi gồm có", "phương án, chọn", "Thời gian làm bài", "Thí sinh không được", "các thiết bịđiện tử"]):
                if pidx == 0 and len(clean_lines) < 12:
                    continue
            clean_lines.append(ln)
        full_pages.append("\n".join(clean_lines))

    # Pair each extracted image to the nearest preceding "Câu N:" on the same page
    q_to_imgs: dict[int, list[tuple[int, dict]]] = {}
    for pidx, im in page_imgs:
        iy = im["bbox"][1]
        cands = [(qn, y) for qn, (qp, y) in q_page_y.items() if qp == pidx and y <= iy + 18]
        if not cands:
            cands = [(qn, y) for qn, (qp, y) in q_page_y.items() if qp == pidx]
        if cands:
            best_q = max(cands, key=lambda pair: pair[1])[0]
            q_to_imgs.setdefault(best_q, []).append((pidx, im))

    full_doc_text = "\n".join(full_pages)
    # Normalize "Câu\n8:\n" -> "Câu 8: "
    full_doc_text = re.sub(r"Câu\s+(\d+)\s*:", lambda m: f"\n__Q__{m.group(1)}__:", full_doc_text)
    chunks = re.split(r"(?=__Q__\d+__:)", full_doc_text)

    for ch_txt in chunks:
        qm = re.match(r"^__Q__(\d+)__:\s*(.*)$", ch_txt.strip(), re.S)
        if not qm:
            continue
        qn = int(qm.group(1))
        body = qm.group(2).strip()
        # Normalize vertical single-word lines
        body_flat = re.sub(r"\s+", " ", body).strip()

        # Find option split A ... B ... C ... D ... using the LAST valid A..B..C..D sequence
        # Prefer line-starting A..B..C..D first
        opts = []
        stem = ""
        parts = re.split(r"(?:^|\n)\s*([A-D])\s+", body)
        if len(parts) == 9 and [parts[1], parts[3], parts[5], parts[7]] == ["A", "B", "C", "D"]:
            stem = clean_str(parts[0])
            opts = [clean_str(re.sub(r"\s+", " ", parts[i + 1])) for i in range(1, 9, 2)]
        else:
            # Handle inline "A ... B ... C ... D ..." (search from end)
            m_seq = re.search(r"^(.*)\sA\s+(.+?)\s+B\s+(.+?)\s+C\s+(.+?)\s+D\s+(.+)$", body_flat)
            if m_seq:
                stem = clean_str(m_seq.group(1))
                opts = [clean_str(m_seq.group(i)) for i in range(2, 6)]

        if len(opts) != 4 or any(not o for o in opts):
            skipped.append(f"20252 q{qn}: parsed {len(opts)} opts ({body_flat[:100]!r})")
            continue

        img_rel = None
        if qn in q_to_imgs:
            _, best = max(q_to_imgs[qn], key=lambda pair: pair[1]["w"] * pair[1]["h"])
            img_rel = save_xref_image(doc, best["xref"], f"se_20252_q{qn}.png")

        items.append({
            "source": "20252",
            "ch": 10,
            "orig_n": qn,
            "type": "single",
            "q_raw": stem,
            "opts_raw": opts,
            "ans": [],  # Solved & visually verified in Phase 2
            "image": img_rel,
        })

    items.sort(key=lambda d: d["orig_n"])
    return items, skipped


def export_slides_summary() -> None:
    chunks = []
    for p in sorted(SLIDE_DIR.glob("*.pdf")):
        if "Database_Lab_Report" in p.name:
            continue
        doc = pymupdf.open(str(p))
        chunks.append(f"\n==================== {p.name} ({len(doc)} pages) ====================")
        for i, page in enumerate(doc):
            t = clean_str(page.get_text())
            if t:
                chunks.append(f"[p.{i+1}] {t[:500]}")
    out = SCRATCH_DIR / "se_slides_summary.txt"
    out.write_text("\n".join(chunks), encoding="utf-8")
    print(f"Wrote slides summary: {out} ({out.stat().st_size // 1024} KB)")


def assign_gk_chapter(stem: str) -> int:
    s = stem.lower()
    if any(k in s for k in ["kiểm thử", "test", "xác minh", "thẩm định", "verification", "validation", "lỗi", "bug", "chất lượng"]):
        return 9
    if any(k in s for k in ["scrum", "agile", "sprint", "kanban", "xp "]):
        return 3
    if any(k in s for k in ["git", "cấu hình", "phiên bản", "baseline", "nhánh", "branch"]):
        return 5
    if any(k in s for k in ["dự án", "wbs", "đường găng", "pert", "rủi ro", "ước lượng", "lập kế hoạch"]):
        return 4
    if any(k in s for k in ["yêu cầu", "use case", "usecase", "tác nhân", "actor", "kịch bản", "chức năng", "phi chức năng"]):
        return 6
    if any(k in s for k in ["thiết kế", "kiến trúc", "uml", "lớp", "class", "coupling", "cohesion", "giao diện", "dfd"]):
        return 7
    if any(k in s for k in ["thác nước", "waterfall", "xoắn ốc", "spiral", "rad", "vòng đời", "mẫu thử", "prototype", "chữ v"]):
        return 2
    if any(k in s for k in ["xây dựng", "mã nguồn", "ci/cd", "review mã"]):
        return 8
    return 1


def main() -> None:
    print("Parsing quiz LMS.pdf...")
    lms_items, lms_skip = parse_moodle_pdf(EXAM_DIR / "Công nghệ phần mềm - quiz LMS.pdf", "lms")
    print(f"  LMS extracted: {len(lms_items)}, skipped: {len(lms_skip)}")
    if lms_skip:
        print("  LMS skipped sample:", lms_skip[:10])

    print("Parsing ôn tập trắc nghiệm.pdf...")
    otn_items, otn_skip = parse_otn_pdf(EXAM_DIR / "Công nghệ phần mềm - ôn tập trắc nghiệm.pdf")
    print(f"  OTN extracted: {len(otn_items)}, skipped: {len(otn_skip)}")
    if otn_skip:
        print("  OTN skipped sample:", otn_skip[:10])

    print("Parsing giữa kì 20242.pdf...")
    gk_items, gk_skip = parse_moodle_pdf(EXAM_DIR / "Công nghệ phần mềm - giữa kì 20242.pdf", "gk242", default_ch=1)
    for it in gk_items:
        it["ch"] = assign_gk_chapter(it["q_raw"])
    print(f"  GK242 extracted: {len(gk_items)}, skipped: {len(gk_skip)}")
    if gk_skip:
        print("  GK242 skipped sample:", gk_skip[:10])

    print("Parsing đề mẫu kì 20252.pdf...")
    s252_items, s252_skip = parse_20252_pdf(EXAM_DIR / "Công nghệ phần mềm - đề mẫu kì 20252.pdf")
    print(f"  20252 extracted: {len(s252_items)}, skipped: {len(s252_skip)}")
    if s252_skip:
        print("  20252 skipped sample:", s252_skip[:10])

    # Deduplicate Ch 1–9 (prefer OTN bilingual > LMS > GK242)
    seen: set[str] = set()
    final_items: list[dict] = []
    dups = 0
    for it in (otn_items + lms_items + gk_items):
        key = norm_text(it["q_raw"])
        # Keep diagram questions separate from text-only duplicates if image differs
        if it.get("image"):
            key = key + "::img::" + it["source"] + str(it["orig_n"])
        if key in seen:
            dups += 1
            continue
        seen.add(key)
        final_items.append(it)

    # Keep all 20252 sample final questions cleanly in Ch 10
    final_items.extend(s252_items)

    # Sort by chapter, then assign sequential n per chapter
    by_ch: dict[int, list[dict]] = {c: [] for c in range(1, 11)}
    for it in final_items:
        ch = it["ch"] if 1 <= it["ch"] <= 10 else 10
        by_ch[ch].append(it)

    numbered = []
    for ch in range(1, 11):
        for idx, it in enumerate(by_ch[ch], start=1):
            it["ch"] = ch
            it["n"] = idx
            numbered.append(it)

    ch_counts = dict(sorted(Counter(it["ch"] for it in numbered).items()))
    img_count = sum(1 for it in numbered if it.get("image"))
    print(f"\n=== FINAL DEDUPLICATED SE BANK ===")
    print(f"Total: {len(numbered)} Qs (removed {dups} duplicates)")
    print(f"By chapter: {ch_counts}")
    print(f"Questions with official exam diagram PNGs: {img_count}")

    out_json = SCRATCH_DIR / "se_raw_extracted.json"
    out_json.write_text(json.dumps({
        "chapters": CHAPTER_TITLES,
        "items": numbered,
        "skipped": {"lms": lms_skip, "otn": otn_skip, "gk242": gk_skip, "20252": s252_skip},
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {out_json}")

    export_slides_summary()


if __name__ == "__main__":
    main()
