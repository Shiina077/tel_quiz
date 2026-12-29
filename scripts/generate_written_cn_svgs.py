"""Generate 6 crisp standalone vector SVGs for CN Written Problems Lab."""
import os

OUT_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "images", "written_cn"
)
os.makedirs(OUT_DIR, exist_ok=True)


def write_svg(name, content):
    path = os.path.join(OUT_DIR, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content.strip() + "\n")
    print(f"Wrote {path} ({len(content)} bytes)")


def make_waveform_path(levels, x0, y_high, y_low, step_w):
    """Build orthogonal SVG path from list of ('H'|'L'|'M') half-bit or bit levels."""
    def y_of(lv):
        if lv == "H":
            return y_high
        if lv == "L":
            return y_low
        return (y_high + y_low) / 2

    pts = [f"M {x0:.1f} {y_of(levels[0]):.1f}"]
    prev = levels[0]
    for i, lv in enumerate(levels):
        x = x0 + i * step_w
        if i > 0 and lv != prev:
            pts.append(f"L {x:.1f} {y_of(prev):.1f}")
            pts.append(f"L {x:.1f} {y_of(lv):.1f}")
        pts.append(f"L {x + step_w:.1f} {y_of(lv):.1f}")
        prev = lv
    return " ".join(pts)


def gen_ch2_ex1():
    bits = "1100000011001101"
    nb = len(bits)
    x0, bit_w = 135, 50
    half_w = bit_w / 2
    width = x0 + nb * bit_w + 32
    height = 385

    # Per Ch 2 slide p26 convention:
    # NRZ-L: 0 = HIGH, 1 = LOW
    nrz_levels = ["L" if b == "1" else "H" for b in bits]
    # Bipolar AMI: 0 = 0V (M), 1 alternates +V (H) / -V (L), starting +V
    ami_levels = []
    pol = "H"
    for b in bits:
        if b == "0":
            ami_levels.append("M")
        else:
            ami_levels.append(pol)
            pol = "L" if pol == "H" else "H"
    # Manchester (slide p26): 0 = H->L, 1 = L->H
    man_levels = []
    for b in bits:
        man_levels.extend(["L", "H"] if b == "1" else ["H", "L"])

    els = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" font-family="system-ui, -apple-system, Segoe UI, sans-serif">',
        '  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>',
        f'  <text x="{width/2}" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Ch 2 Exercise-01: Line Coding for 11000000 11001101 (Slide p26 convention)</text>',
    ]

    # Bit grid & headers
    for i, b in enumerate(bits):
        x = x0 + i * bit_w
        if i % 2 == 0:
            els.append(f'  <rect x="{x}" y="38" width="{bit_w}" height="{height-60}" fill="#f8fafc"/>')
        els.append(f'  <line x1="{x}" y1="38" x2="{x}" y2="{height-22}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>')
        els.append(f'  <text x="{x + bit_w/2}" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">{b}</text>')
    els.append(f'  <line x1="{x0 + nb*bit_w}" y1="38" x2="{x0 + nb*bit_w}" y2="{height-22}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>')
    # Byte separator
    bx = x0 + 8 * bit_w
    els.append(f'  <line x1="{bx}" y1="38" x2="{bx}" y2="{height-22}" stroke="#94a3b8" stroke-width="1.6"/>')

    tracks = [
        ("NRZ-L", "0 = +V, 1 = −V", 80, 130, nrz_levels, bit_w, "#0284c7"),
        ("Bipolar AMI", "0 = 0V, 1 = ±V", 180, 236, ami_levels, bit_w, "#059669"),
        ("Manchester", "0 = H→L, 1 = L→H", 288, 344, man_levels, half_w, "#7c3aed"),
    ]
    for title, sub, yh, yl, lvls, sw, color in tracks:
        ym = (yh + yl) / 2
        els.append(f'  <text x="16" y="{ym - 3}" font-size="13" font-weight="700" fill="#1e293b">{title}</text>')
        els.append(f'  <text x="16" y="{ym + 13}" font-size="10.5" fill="#64748b">{sub}</text>')
        els.append(f'  <line x1="{x0}" y1="{ym}" x2="{x0 + nb*bit_w}" y2="{ym}" stroke="#e2e8f0" stroke-width="1"/>')
        els.append(f'  <text x="{x0 - 8}" y="{yh + 4}" text-anchor="end" font-size="10" fill="#64748b">+V</text>')
        if title == "Bipolar AMI":
            els.append(f'  <text x="{x0 - 8}" y="{ym + 4}" text-anchor="end" font-size="10" fill="#64748b">0</text>')
        els.append(f'  <text x="{x0 - 8}" y="{yl + 4}" text-anchor="end" font-size="10" fill="#64748b">−V</text>')
        d = make_waveform_path(lvls, x0, yh, yl, sw)
        els.append(f'  <path d="{d}" fill="none" stroke="{color}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>')

    els.append('</svg>')
    write_svg("ch2_ex1_linecodes.svg", "\n".join(els))


def gen_ch2_ex2():
    # Verified visually from Ch 2 p27 crop (22 half-bits):
    # leading H | LH LH LH HL HL LH LH HL LH HL | trailing H
    seq = list("HLHLHLHHLHLLHLHHHLLHHHLH"[:0])  # placeholder
    seq = list("H" + "LH" + "LH" + "LH" + "HL" + "HL" + "LH" + "LH" + "HL" + "LH" + "HL" + "H")
    assert len(seq) == 22, len(seq)
    x0, hw = 55, 34
    width = x0 + len(seq) * hw + 55
    yh, yl = 66, 130

    # Prompt SVG (unlabeled, pure signal redraw)
    p = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 175" width="{width}" height="175" font-family="system-ui, -apple-system, Segoe UI, sans-serif">',
        '  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>',
        f'  <text x="{width/2}" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Received Manchester Signal (Slide p27 — Exercise-02)</text>',
        f'  <line x1="{x0-10}" y1="{(yh+yl)/2}" x2="{x0+len(seq)*hw+10}" y2="{(yh+yl)/2}" stroke="#e2e8f0" stroke-width="1"/>',
        f'  <text x="{x0-14}" y="{yh+4}" text-anchor="end" font-size="10.5" fill="#64748b">+V</text>',
        f'  <text x="{x0-14}" y="{yl+4}" text-anchor="end" font-size="10.5" fill="#64748b">−V</text>',
        f'  <path d="{make_waveform_path(seq, x0, yh, yl, hw)}" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>',
        f'  <text x="{width/2}" y="158" text-anchor="middle" font-size="11" fill="#64748b">Use double-width flat intervals (full bit period T) to lock onto the bit boundaries.</text>',
        '</svg>'
    ]
    write_svg("ch2_ex2_prompt.svg", "\n".join(p))

    # Solution SVG (boundaries, double-width highlights, decoded bits)
    bits = "1110011010"
    s = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 225" width="{width}" height="225" font-family="system-ui, -apple-system, Segoe UI, sans-serif">',
        '  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>',
        f'  <text x="{width/2}" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Manchester Decoding Solution: 1110011010 (Slide p26 rule: L→H = 1, H→L = 0)</text>',
    ]
    # Highlight double-width (no-transition) regions centered at boundaries: (6,7), (10,11), (12,13), (14,15)
    for start_idx in [6, 10, 12, 14]:
        rx = x0 + start_idx * hw
        s.append(f'  <rect x="{rx}" y="{yh-12}" width="{2*hw}" height="{yl-yh+24}" fill="#fef3c7" rx="4"/>')
        s.append(f'  <text x="{rx+hw}" y="{yh-18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">width T</text>')

    # Vertical dashed bit boundaries at indices 1, 3, 5, ..., 21
    for idx in range(1, 22, 2):
        bx = x0 + idx * hw
        s.append(f'  <line x1="{bx}" y1="{yh-10}" x2="{bx}" y2="{yl+40}" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4,3"/>')

    # Leading/trailing partial labels
    s.append(f'  <text x="{x0 + hw/2}" y="{yl+28}" text-anchor="middle" font-size="10" fill="#94a3b8">½ bit</text>')
    s.append(f'  <text x="{x0 + 21*hw + hw/2}" y="{yl+28}" text-anchor="middle" font-size="10" fill="#94a3b8">½ bit</text>')

    # Decoded bit labels
    for i, b in enumerate(bits):
        cx = x0 + (1 + 2 * i + 1) * hw
        color = "#059669" if b == "1" else "#7c3aed"
        trans = "L→H" if b == "1" else "H→L"
        s.append(f'  <text x="{cx}" y="{yl+28}" text-anchor="middle" font-size="15" font-weight="800" fill="{color}">{b}</text>')
        s.append(f'  <text x="{cx}" y="{yl+44}" text-anchor="middle" font-size="9.5" fill="#64748b">{trans}</text>')

    s.append(f'  <line x1="{x0-10}" y1="{(yh+yl)/2}" x2="{x0+len(seq)*hw+10}" y2="{(yh+yl)/2}" stroke="#cbd5e1" stroke-width="1"/>')
    s.append(f'  <text x="{x0-14}" y="{yh+4}" text-anchor="end" font-size="10.5" fill="#64748b">+V</text>')
    s.append(f'  <text x="{x0-14}" y="{yl+4}" text-anchor="end" font-size="10.5" fill="#64748b">−V</text>')
    s.append(f'  <path d="{make_waveform_path(seq, x0, yh, yl, hw)}" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>')
    s.append(f'  <text x="{width/2}" y="206" text-anchor="middle" font-size="11" fill="#475569">Decoded 10 bits (Slide p26): 1110011010  ·  (If inverted IEEE 802.3 convention H→L=1: 0001100101)</text>')
    s.append('</svg>')
    write_svg("ch2_ex2_solution.svg", "\n".join(s))


def gen_ch4_static_routing():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 300" width="680" height="300" font-family="system-ui, -apple-system, Segoe UI, sans-serif">
  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Ch 4 Static Routing Topology (Slide p58 / #118)</text>

  <!-- Links between routers -->
  <line x1="150" y1="190" x2="350" y2="90" stroke="#334155" stroke-width="2.5"/>
  <line x1="150" y1="190" x2="350" y2="190" stroke="#334155" stroke-width="2.5"/>
  <line x1="350" y1="90" x2="350" y2="190" stroke="#334155" stroke-width="2.5"/>
  <line x1="350" y1="190" x2="500" y2="145" stroke="#334155" stroke-width="2.5"/>
  <line x1="500" y1="145" x2="585" y2="145" stroke="#0284c7" stroke-width="2.5"/>

  <!-- Subnet buses -->
  <line x1="70" y1="242" x2="230" y2="242" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
  <line x1="150" y1="214" x2="150" y2="242" stroke="#0284c7" stroke-width="2.5"/>
  <line x1="100" y1="242" x2="100" y2="262" stroke="#64748b" stroke-width="2"/>
  <line x1="200" y1="242" x2="200" y2="262" stroke="#64748b" stroke-width="2"/>
  <text x="150" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">155.0.0.0/8</text>

  <line x1="270" y1="44" x2="430" y2="44" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
  <line x1="350" y1="66" x2="350" y2="44" stroke="#059669" stroke-width="2.5"/>
  <text x="442" y="49" font-size="12.5" font-weight="700" fill="#047857">133.133.0.0/16</text>

  <line x1="275" y1="242" x2="425" y2="242" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
  <line x1="350" y1="214" x2="350" y2="242" stroke="#7c3aed" stroke-width="2.5"/>
  <line x1="305" y1="242" x2="305" y2="262" stroke="#64748b" stroke-width="2"/>
  <line x1="395" y1="242" x2="395" y2="262" stroke="#64748b" stroke-width="2"/>
  <text x="350" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6d28d9">203.203.203.0/24</text>

  <!-- Internet cloud -->
  <ellipse cx="600" cy="145" rx="52" ry="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
  <text x="600" y="149" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">Internet</text>

  <!-- Routers -->
  <g transform="translate(150,190)">
    <circle r="24" fill="#1d4ed8" stroke="#0f172a" stroke-width="1.8"/>
    <text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">B</text>
  </g>
  <g transform="translate(350,90)">
    <circle r="24" fill="#047857" stroke="#0f172a" stroke-width="1.8"/>
    <text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">C</text>
  </g>
  <g transform="translate(350,190)">
    <circle r="24" fill="#6d28d9" stroke="#0f172a" stroke-width="1.8"/>
    <text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">D</text>
  </g>
  <g transform="translate(500,145)">
    <circle r="22" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
    <text y="6" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">X</text>
  </g>
</svg>'''
    write_svg("ch4_static_routing.svg", svg)


def gen_ch4_dijkstra():
    nodes = {
        "u": (90, 175),
        "x": (245, 70),
        "w": (245, 175),
        "v": (245, 275),
        "y": (420, 175),
        "z": (560, 175),
    }
    edges = [
        ("u", "x", 5, -14, -8),
        ("u", "w", 3, 0, -10),
        ("u", "v", 7, -14, 14),
        ("x", "w", 4, 14, 0),
        ("w", "v", 3, 14, 0),
        ("w", "y", 8, 0, -10),
        ("x", "y", 7, 12, -8),
        ("x", "z", 9, 10, -12),
        ("v", "y", 4, 12, 14),
        ("y", "z", 2, 0, -10),
    ]
    els = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 325" width="650" height="325" font-family="system-ui, -apple-system, Segoe UI, sans-serif">',
        '  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>',
        '  <text x="325" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Ch 4 Dijkstra Graph (Slide p67 / #137) — Source Node: u</text>',
    ]
    for a, b, w, ox, oy in edges:
        x1, y1 = nodes[a]
        x2, y2 = nodes[b]
        mx, my = (x1 + x2) / 2 + ox, (y1 + y2) / 2 + oy
        els.append(f'  <line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#475569" stroke-width="2.2"/>')
        els.append(f'  <circle cx="{mx}" cy="{my}" r="11" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>')
        els.append(f'  <text x="{mx}" y="{my+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">{w}</text>')
    for name, (x, y) in nodes.items():
        fill = "#0284c7" if name == "u" else "#f1f5f9"
        tc = "#ffffff" if name == "u" else "#0f172a"
        stroke = "#0369a1" if name == "u" else "#334155"
        els.append(f'  <circle cx="{x}" cy="{y}" r="22" fill="{fill}" stroke="{stroke}" stroke-width="2.2"/>')
        els.append(f'  <text x="{x}" y="{y+5}" text-anchor="middle" font-size="15" font-weight="800" fill="{tc}">{name}</text>')
    els.append('</svg>')
    write_svg("ch4_dijkstra.svg", "\n".join(els))


def gen_ch4_dv_grid():
    xs = [120, 300, 480]
    ys = [95, 190, 285]
    labels = [["a", "b", "c"], ["d", "e", "f"], ["g", "h", "i"]]
    pos = {}
    for r in range(3):
        for c in range(3):
            pos[labels[r][c]] = (xs[c], ys[r])
    edges = [
        ("a", "b", 8), ("b", "c", 1),
        ("d", "e", 1), ("e", "f", 1),
        ("g", "h", 1), ("h", "i", 1),
        ("a", "d", 1), ("d", "g", 1),
        ("b", "e", 1), ("e", "h", 1),
        ("c", "f", 1), ("f", "i", 1),
    ]
    els = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" width="600" height="340" font-family="system-ui, -apple-system, Segoe UI, sans-serif">',
        '  <rect width="100%" height="100%" fill="#ffffff" rx="8"/>',
        '  <text x="300" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Ch 4 Distance-Vector Grid (Slide p73–74 / #149–150)</text>',
        '  <text x="300" y="45" text-anchor="middle" font-size="11.5" fill="#64748b">At t = 1, node b receives initial DVs from neighbors a, c, and e</text>',
    ]
    for a, b, w in edges:
        x1, y1 = pos[a]
        x2, y2 = pos[b]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        stroke = "#dc2626" if (a, b) == ("a", "b") else "#475569"
        els.append(f'  <line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="2.4"/>')
        ox, oy = (0, -10) if y1 == y2 else (13, 4)
        els.append(f'  <text x="{mx+ox}" y="{my+oy}" text-anchor="middle" font-size="12" font-weight="700" fill="{stroke}">{w}</text>')
    for n, (x, y) in pos.items():
        fill = "#f59e0b" if n == "b" else ("#e0f2fe" if n in ("a", "c", "e") else "#f1f5f9")
        stroke = "#b45309" if n == "b" else ("#0284c7" if n in ("a", "c", "e") else "#334155")
        els.append(f'  <circle cx="{x}" cy="{y}" r="22" fill="{fill}" stroke="{stroke}" stroke-width="2.2"/>')
        els.append(f'  <text x="{x}" y="{y+5}" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">{n}</text>')
    els.append('</svg>')
    write_svg("ch4_dv_grid.svg", "\n".join(els))


if __name__ == "__main__":
    gen_ch2_ex1()
    gen_ch2_ex2()
    gen_ch4_static_routing()
    gen_ch4_dijkstra()
    gen_ch4_dv_grid()
