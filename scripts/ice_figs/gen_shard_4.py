"""Generate crisp vector SVG figures & numerically verify Part I (Ex 1-6) of Exercise_03E.pdf.

Outputs under tel_quiz/images/written_ice/:
  - ex03_p1_3d_ml_sol.svg         (Ex 1: 3-D constellation + squared-distance bar chart)
  - ex03_p3_voronoi.svg           (Ex 3: 2-D signal space & Voronoi regions)
  - ex03_p4_const_prompt.svg      (Ex 4: 4-panel QPSK/8-PSK/16-PSK/16-QAM constellations)
  - ex03_p4_voronoi_sol.svg       (Ex 4: 4-panel shaded Voronoi regions)
  - ex03_p5_post_prompt.svg       (Ex 5: 1-D 4-PAM constellation & received rho)
  - ex03_p5_post_sol.svg          (Ex 5: 4-PAM likelihoods & Bayes posteriors bar chart)
  - ex03_p6_post_prompt.svg       (Ex 6: 2-D diamond 4-PSK constellation & received rho)
  - ex03_p6_post_sol.svg          (Ex 6: 2-D distances/Voronoi & Bayes posteriors bar chart)

Note: Does NOT overwrite existing demo SVGs ex03_p1_voronoi_prompt.svg / ex03_p1_voronoi_sol.svg
(reused directly for Ex 2).
"""

from fractions import Fraction
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon, Circle, Rectangle

OUT_DIR = Path(__file__).resolve().parent.parent.parent / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Global crisp vector styling
plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.0,
    "axes.titlesize": 11.2,
    "axes.titleweight": "bold",
    "axes.labelsize": 10.5,
    "axes.facecolor": "#ffffff",
    "figure.facecolor": "#ffffff",
    "savefig.facecolor": "#ffffff",
    "axes.edgecolor": "#475569",
    "axes.linewidth": 0.9,
})


def save_svg(fig, filename: str):
    path = OUT_DIR / filename
    fig.savefig(path, format="svg", bbox_inches="tight", pad_inches=0.18, facecolor="#ffffff")
    plt.close(fig)
    print(f"Wrote {path.name} ({path.stat().st_size:,} bytes)")


# ---------------------------------------------------------------------------
# Ex 1: 3-D ML Detection (Exercise_03E.pdf, p. 4)
# ---------------------------------------------------------------------------
def run_ex1():
    print("\n=== Ex 1: 3-D ML Detection ===")
    S_frac = [
        (Fraction(1, 2), Fraction(0), Fraction(1)),       # s1
        (Fraction(1), Fraction(0), Fraction(1)),          # s2
        (Fraction(1), Fraction(1), Fraction(1, 2)),       # s3
        (Fraction(1, 2), Fraction(1, 2), Fraction(0)),    # s4
        (Fraction(0), Fraction(1, 2), Fraction(1, 2)),    # s5
        (Fraction(1, 2), Fraction(1), Fraction(1, 2)),    # s6
        (Fraction(1), Fraction(1, 2), Fraction(1, 2)),    # s7
        (Fraction(1), Fraction(1), Fraction(1)),          # s8
    ]
    rho_frac = (Fraction(1, 2), Fraction(1, 3), Fraction(1, 4))

    d2_fracs = []
    for idx, s in enumerate(S_frac, start=1):
        d2 = sum((rho_frac[k] - s[k]) ** 2 for k in range(3))
        d2_fracs.append(d2)
        print(f"  s{idx} = ({float(s[0]):.2f}, {float(s[1]):.2f}, {float(s[2]):.2f}) | "
              f"d{idx}^2 = {d2} = {float(d2):.6f} | d{idx} = {np.sqrt(float(d2)):.6f}")

    min_d2 = min(d2_fracs)
    winners = [i + 1 for i, v in enumerate(d2_fracs) if v == min_d2]
    print(f"  Minimum d^2 = {min_d2} ({float(min_d2):.6f}), winner(s): s{winners}")
    assert winners == [4], f"Expected unique winner s4, got {winners}"
    assert d2_fracs[3] == Fraction(13, 144)

    # Check exact runner-up
    sorted_idx = np.argsort([float(v) for v in d2_fracs])
    print(f"  Runner-up: s{sorted_idx[1]+1} with d^2 = {d2_fracs[sorted_idx[1]]} ({float(d2_fracs[sorted_idx[1]]):.6f})")
    assert d2_fracs[sorted_idx[1]] == Fraction(49, 144)

    # Verify with numpy too
    S_np = np.array([[float(c) for c in p] for p in S_frac])
    rho_np = np.array([float(c) for c in rho_frac])
    d2_np = np.sum((S_np - rho_np) ** 2, axis=1)
    assert np.allclose(d2_np, [float(v) for v in d2_fracs], atol=1e-12)
    assert int(np.argmin(d2_np)) == 3

    # Plot: 3-D signal cube + squared Euclidean distance bar chart
    fig = plt.figure(figsize=(10.2, 4.6))
    ax3d = fig.add_subplot(1, 2, 1, projection="3d")
    ax3d.set_facecolor("#ffffff")

    # Faint unit cube edges
    cube_edges = [
        ((0, 0, 0), (1, 0, 0)), ((0, 0, 0), (0, 1, 0)), ((0, 0, 0), (0, 0, 1)),
        ((1, 0, 0), (1, 1, 0)), ((1, 0, 0), (1, 0, 1)),
        ((0, 1, 0), (1, 1, 0)), ((0, 1, 0), (0, 1, 1)),
        ((0, 0, 1), (1, 0, 1)), ((0, 0, 1), (0, 1, 1)),
        ((1, 1, 0), (1, 1, 1)), ((1, 0, 1), (1, 1, 1)), ((0, 1, 1), (1, 1, 1)),
    ]
    for p1, p2 in cube_edges:
        ax3d.plot([p1[0], p2[0]], [p1[1], p2[1]], [p1[2], p2[2]],
                  color="#cbd5e1", linestyle="--", linewidth=0.9, zorder=1)

    for idx, pt in enumerate(S_np, start=1):
        is_win = (idx == 4)
        ax3d.scatter([pt[0]], [pt[1]], [pt[2]],
                     s=115 if is_win else 68,
                     color="#16a34a" if is_win else "#2563eb",
                     edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax3d.plot([rho_np[0], pt[0]], [rho_np[1], pt[1]], [rho_np[2], pt[2]],
                  color="#16a34a" if is_win else "#94a3b8",
                  linewidth=2.1 if is_win else 0.75,
                  linestyle="-" if is_win else ":", zorder=2)
        dy_off = -0.09 if idx in (1, 4) else 0.05
        dz_off = 0.05 if idx != 4 else -0.09
        ax3d.text(pt[0] + 0.03, pt[1] + dy_off, pt[2] + dz_off,
                  rf"$\mathbf{{s}}_{idx}$" + (" *" if is_win else ""),
                  fontsize=8.6, fontweight="bold",
                  color="#15803d" if is_win else "#0f172a")

    ax3d.scatter([rho_np[0]], [rho_np[1]], [rho_np[2]], s=110, marker="D",
                 color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=6)
    ax3d.text(rho_np[0] - 0.14, rho_np[1] - 0.11, rho_np[2] + 0.07,
              r"$\boldsymbol{\rho}$", fontsize=10.5, fontweight="bold", color="#b91c1c")

    ax3d.set_xlim(-0.08, 1.15)
    ax3d.set_ylim(-0.08, 1.15)
    ax3d.set_zlim(-0.08, 1.15)
    ax3d.set_xticks([0, 0.5, 1])
    ax3d.set_yticks([0, 0.5, 1])
    ax3d.set_zticks([0, 0.5, 1])
    ax3d.set_xlabel(r"$x$", labelpad=4)
    ax3d.set_ylabel(r"$y$", labelpad=4)
    ax3d.set_zlabel(r"$z$", labelpad=4)
    ax3d.view_init(elev=21, azim=-56)
    ax3d.set_title(r"(a) 3-D Signal Set $M$ and $\boldsymbol{\rho}=(1/2, 1/3, 1/4)$", pad=10)

    # Bar chart of d_i^2
    axb = fig.add_subplot(1, 2, 2)
    labels = [rf"$\mathbf{{s}}_{i}$" for i in range(1, 9)]
    vals = [float(v) for v in d2_fracs]
    bar_cols = ["#16a34a" if i == 3 else "#60a5fa" for i in range(8)]
    bars = axb.bar(labels, vals, color=bar_cols, edgecolor="#1e293b", linewidth=0.7, zorder=3)
    for bar, fval in zip(bars, d2_fracs):
        axb.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 0.025,
                 f"{fval.numerator}/{fval.denominator}\n({float(fval):.3f})",
                 ha="center", va="bottom", fontsize=7.6, fontweight="bold",
                 color="#15803d" if fval == min_d2 else "#334155")

    axb.axhline(float(min_d2), color="#16a34a", linestyle="--", linewidth=1.1, zorder=2)
    axb.set_ylim(0, 1.42)
    axb.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    axb.set_ylabel(r"Squared Euclidean Distance $d_i^2 = \|\boldsymbol{\rho} - \mathbf{s}_i\|^2$")
    axb.set_title(r"(b) ML Distance Comparison (Winner: $\mathbf{s}_4$)")
    axb.text(3.0, 1.24, r"Unique ML min: $d_4^2 = 13/144 \approx 0.0903$",
             ha="center", va="center", fontsize=8.8, fontweight="bold", color="#15803d",
             bbox=dict(boxstyle="round,pad=0.25", facecolor="#ecfdf5", edgecolor="#6ee7b7", lw=0.9))

    fig.tight_layout(w_pad=2.2)
    save_svg(fig, "ex03_p1_3d_ml_sol.svg")


# ---------------------------------------------------------------------------
# Ex 3: Waveform Set -> 2-D Voronoi Regions (Exercise_03E.pdf, p. 6)
# ---------------------------------------------------------------------------
def run_ex3():
    print("\n=== Ex 3: 3-Symbol Waveform Set Voronoi ===")
    # Basis: b1 = sqrt(2/T) P_T cos(2 pi f0 t), b2 = sqrt(2/T) P_T sin(2 pi f0 t)
    # c = V * sqrt(T/2); s1 = (0, +c), s2 = (-c, 0), s3 = (0, -c)
    s_arr = np.array([[0.0, 1.0], [-1.0, 0.0], [0.0, -1.0]])  # normalized by c
    gx, gy = np.meshgrid(np.linspace(-2.0, 2.0, 401), np.linspace(-2.0, 2.0, 401))
    dists = np.stack([(gx - sx) ** 2 + (gy - sy) ** 2 for sx, sy in s_arr], axis=0)
    nn = np.argmin(dists, axis=0)
    m_v1 = (gy >= 0.0) & (gy >= -gx)
    m_v2 = (gy <= -gx) & (gy >= gx)
    m_v3 = (gy <= 0.0) & (gy <= gx)
    for idx, mask in enumerate([m_v1, m_v2, m_v3]):
        mismatch = mask & (nn != idx)
        if np.any(mismatch):
            d_min = dists.min(axis=0)[mismatch]
            d_idx = dists[idx][mismatch]
            assert np.allclose(d_min, d_idx, atol=1e-9), f"Ex 3 Voronoi mismatch V(s_{idx+1})"
    # Also confirm coverage of entire grid
    assert np.all(m_v1 | m_v2 | m_v3), "Ex 3 regions do not cover plane!"
    print("  Verified Ex 3 Voronoi regions on 401x401 grid (0 mismatches).")

    lim = 1.9
    fig, ax = plt.subplots(figsize=(6.4, 6.0))
    ax.set_xlim(-lim, lim)
    ax.set_ylim(-lim, lim)
    ax.set_aspect("equal", adjustable="box")

    polys = [
        (np.array([[0, 0], [lim, 0], [lim, lim], [-lim, lim]]), "#dbeafe"),
        (np.array([[0, 0], [-lim, lim], [-lim, -lim]]), "#fef3c7"),
        (np.array([[0, 0], [-lim, -lim], [lim, -lim], [lim, 0]]), "#d1fae5"),
    ]
    for verts, fc in polys:
        ax.add_patch(Polygon(verts, closed=True, facecolor=fc, edgecolor="none", alpha=0.84, zorder=1))

    ax.grid(True, linestyle=":", color="#94a3b8", linewidth=0.75, alpha=0.6, zorder=2)
    ax.axhline(0, color="#64748b", linewidth=0.9, zorder=2)
    ax.axvline(0, color="#64748b", linewidth=0.9, zorder=2)

    # Dashed unit circle of radius c = V sqrt(T/2)
    ax.add_patch(Circle((0, 0), 1.0, fill=False, edgecolor="#64748b", linestyle="--", linewidth=1.0, alpha=0.7, zorder=2))

    # Three active Voronoi rays from (0, 0)
    edge_kw = dict(color="#0f172a", linewidth=2.2, zorder=4)
    ax.plot([0, lim], [0, 0], **edge_kw)         # y = 0, x >= 0
    ax.plot([0, -lim], [0, lim], **edge_kw)      # y = -x, x <= 0
    ax.plot([0, -lim], [0, -lim], **edge_kw)     # y = x, x <= 0

    # Vertex P(0, 0)
    ax.scatter([0], [0], s=62, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=6)
    ax.text(0.11, -0.15, r"$P(0, 0)$", color="#b91c1c", fontsize=9.2, fontweight="bold", ha="left", va="center", zorder=7)

    # Signal points
    pts = [
        (0.0, 1.0, "#2563eb", r"$\mathbf{s}_1(0, +c)$", (0.14, 0.14), "left"),
        (-1.0, 0.0, "#d97706", r"$\mathbf{s}_2(-c, 0)$", (-0.08, 0.19), "center"),
        (0.0, -1.0, "#059669", r"$\mathbf{s}_3(0, -c)$", (0.14, -0.14), "left"),
    ]
    for x, y, col, lbl, (dx, dy), ha in pts:
        ax.scatter([x], [y], s=115, color=col, edgecolor="#ffffff", linewidth=1.6, zorder=7)
        ax.text(x + dx, y + dy, lbl, fontsize=10.2, fontweight="bold", color="#0f172a",
                ha=ha, va="center",
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.80),
                zorder=8)

    # Boundary labels
    lbl_bg = dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.85)
    ax.text(1.32, 0.08, r"$y = 0\;(x \geq 0)$", fontsize=8.8, fontweight="bold", color="#0f172a",
            ha="center", va="bottom", bbox=lbl_bg, zorder=6)
    ax.text(-1.12, 1.24, r"$y = -x\;(x \leq 0)$", fontsize=8.8, fontweight="bold", color="#0f172a",
            ha="center", va="center", rotation=-45, bbox=lbl_bg, zorder=6)
    ax.text(-1.12, -1.24, r"$y = x\;(x \leq 0)$", fontsize=8.8, fontweight="bold", color="#0f172a",
            ha="center", va="center", rotation=45, bbox=lbl_bg, zorder=6)

    # Region labels
    ax.text(0.85, 1.18, r"$V(\mathbf{s}_1)$" + "\n" + r"$(135^\circ)$", fontsize=10.5, fontweight="bold",
            color="#1d4ed8", ha="center", va="center", zorder=5)
    ax.text(-1.42, -0.35, r"$V(\mathbf{s}_2)$" + "\n" + r"$(90^\circ)$", fontsize=10.2, fontweight="bold",
            color="#b45309", ha="center", va="center", zorder=5)
    ax.text(0.85, -1.18, r"$V(\mathbf{s}_3)$" + "\n" + r"$(135^\circ)$", fontsize=10.5, fontweight="bold",
            color="#047857", ha="center", va="center", zorder=5)

    ax.set_xticks([-1, 0, 1])
    ax.set_xticklabels([r"$-c$", r"$0$", r"$+c$"])
    ax.set_yticks([-1, 0, 1])
    ax.set_yticklabels([r"$-c$", r"$0$", r"$+c$"])
    ax.set_xlabel(r"$b_1(t) = \sqrt{2/T}\,P_T(t)\cos(2\pi f_0 t)$")
    ax.set_ylabel(r"$b_2(t) = \sqrt{2/T}\,P_T(t)\sin(2\pi f_0 t)$")
    ax.set_title(r"Ex 3: Voronoi Regions ($c = V\sqrt{T/2}$)")
    save_svg(fig, "ex03_p3_voronoi.svg")


# ---------------------------------------------------------------------------
# Ex 4: QPSK, 8-PSK, 16-PSK, 16-QAM Constellations & Voronoi (p. 7)
# ---------------------------------------------------------------------------
def get_ex4_constellations():
    # Exact Gray labels transcribed from Exercise_03E.pdf page 7
    qpsk_angles = np.deg2rad([45, 135, 225, 315])
    qpsk_pts = np.column_stack([np.cos(qpsk_angles), np.sin(qpsk_angles)])
    qpsk_lbls = ["00", "01", "11", "10"]

    psk8_angles = np.deg2rad([0, 45, 90, 135, 180, 225, 270, 315])
    psk8_pts = np.column_stack([np.cos(psk8_angles), np.sin(psk8_angles)])
    psk8_lbls = ["000", "001", "011", "010", "110", "111", "101", "100"]

    psk16_angles = np.deg2rad(np.arange(16) * 22.5)
    psk16_pts = np.column_stack([np.cos(psk16_angles), np.sin(psk16_angles)])
    psk16_lbls = [
        "0000", "0001", "0011", "0010",
        "0110", "0111", "0101", "0100",
        "1100", "1101", "1111", "1110",
        "1010", "1011", "1001", "1000",
    ]

    # Verify adjacent Gray property on all PSK constellations
    for name, lbls in [("QPSK", qpsk_lbls), ("8-PSK", psk8_lbls), ("16-PSK", psk16_lbls)]:
        n = len(lbls)
        for i in range(n):
            a, b = lbls[i], lbls[(i + 1) % n]
            hd = sum(c1 != c2 for c1, c2 in zip(a, b))
            assert hd == 1, f"{name} Gray violation between {a} and {b} (HD={hd})"

    # 16-QAM: I-bits {-3:01, -1:00, +1:10, +3:11}, Q-bits {-3:01, -1:00, +1:10, +3:11}
    coords = [-3, -1, 1, 3]
    g2 = {-3: "01", -1: "00", 1: "10", 3: "11"}
    qam_pts, qam_lbls = [], []
    for qv in coords:
        for iv in coords:
            qam_pts.append([float(iv), float(qv)])
            qam_lbls.append(g2[iv] + g2[qv])
    qam_pts = np.array(qam_pts)
    # Verify exact match with slide labels row by row (top to bottom)
    expected_top_row = ["0111", "0011", "1011", "1111"]
    expected_bot_row = ["0101", "0001", "1001", "1101"]
    assert qam_lbls[12:16] == expected_top_row
    assert qam_lbls[0:4] == expected_bot_row
    # Verify every orthogonal neighbor has Hamming distance 1
    for i in range(16):
        for j in range(i + 1, 16):
            if np.isclose(np.linalg.norm(qam_pts[i] - qam_pts[j]), 2.0):
                hd = sum(c1 != c2 for c1, c2 in zip(qam_lbls[i], qam_lbls[j]))
                assert hd == 1, f"16-QAM Gray violation {qam_lbls[i]} vs {qam_lbls[j]}"

    return {
        "qpsk": (qpsk_pts, qpsk_lbls, qpsk_angles),
        "psk8": (psk8_pts, psk8_lbls, psk8_angles),
        "psk16": (psk16_pts, psk16_lbls, psk16_angles),
        "qam16": (qam_pts, qam_lbls, None),
    }


def run_ex4():
    print("\n=== Ex 4: QPSK / 8-PSK / 16-PSK / 16-QAM Voronoi ===")
    data = get_ex4_constellations()
    print("  Verified exact Gray labeling (all adjacent Hamming distances = 1).")

    # Verify Voronoi sectors/grid numerically on dense grids
    gx_p, gy_p = np.meshgrid(np.linspace(-1.5, 1.5, 251), np.linspace(-1.5, 1.5, 251))
    ang_grid = np.mod(np.arctan2(gy_p, gx_p), 2 * np.pi)
    rad_grid = np.hypot(gx_p, gy_p)
    for key, step_deg in [("qpsk", 90.0), ("psk8", 45.0), ("psk16", 22.5)]:
        pts, _, angs = data[key]
        dists = np.stack([(gx_p - x) ** 2 + (gy_p - y) ** 2 for x, y in pts], axis=0)
        nn = np.argmin(dists, axis=0)
        # Angular sector assignment centered on each angle
        angs_mod = np.mod(angs, 2 * np.pi)
        half = np.deg2rad(step_deg / 2.0)
        for idx, a0 in enumerate(angs_mod):
            diff = np.abs(np.angle(np.exp(1j * (ang_grid - a0))))
            mask = (rad_grid > 1e-6) & (diff < half - 1e-5)
            mismatch = mask & (nn != idx)
            if np.any(mismatch):
                d_min = dists.min(axis=0)[mismatch]
                d_idx = dists[idx][mismatch]
                assert np.allclose(d_min, d_idx, atol=1e-9), (
                    f"Voronoi sector mismatch for {key} symbol {idx}: max err={np.max(np.abs(d_min - d_idx))}"
                )
    # 16-QAM grid verification
    gx_q, gy_q = np.meshgrid(np.linspace(-4.5, 4.5, 301), np.linspace(-4.5, 4.5, 301))
    qam_pts, _, _ = data["qam16"]
    dists_q = np.stack([(gx_q - x) ** 2 + (gy_q - y) ** 2 for x, y in qam_pts], axis=0)
    nn_q = np.argmin(dists_q, axis=0)
    edges = [-np.inf, -2.0, 0.0, 2.0, np.inf]
    for r in range(4):
        for c in range(4):
            idx = r * 4 + c
            mask = (gx_q > edges[c] + 1e-6) & (gx_q < edges[c + 1] - 1e-6) & \
                   (gy_q > edges[r] + 1e-6) & (gy_q < edges[r + 1] - 1e-6)
            assert np.all(nn_q[mask] == idx), f"16-QAM Voronoi mismatch cell ({r},{c})"
    print("  Verified all 4 constellation Voronoi partitions on dense grids (0 mismatches).")

    pastel_palette = [
        "#dbeafe", "#d1fae5", "#ede9fe", "#fef3c7",
        "#fce7f3", "#e0f2fe", "#dcfce7", "#ffedd5",
        "#f3e8ff", "#cffafe", "#ecfccb", "#fee2e2",
        "#e0e7ff", "#ccfbf1", "#fef9c3", "#f1f5f9",
    ]

    # Helper to draw one panel
    def draw_panel(ax, key, title, show_voronoi: bool):
        pts, lbls, angs = data[key]
        if key != "qam16":
            lim = 1.56
            ax.set_xlim(-lim, lim)
            ax.set_ylim(-lim, lim)
            ax.set_aspect("equal", adjustable="box")

            if show_voronoi:
                M = len(pts)
                step = 2 * np.pi / M
                R = 2.4
                for idx, a0 in enumerate(angs):
                    th = np.linspace(a0 - step / 2, a0 + step / 2, 24)
                    verts = np.vstack([[0, 0], np.column_stack([R * np.cos(th), R * np.sin(th)])])
                    ax.add_patch(Polygon(verts, closed=True, facecolor=pastel_palette[idx % len(pastel_palette)],
                                         edgecolor="none", alpha=0.85, zorder=1))
                # Boundary rays
                for idx, a0 in enumerate(angs):
                    ab = a0 + step / 2
                    ax.plot([0, R * np.cos(ab)], [0, R * np.sin(ab)],
                            color="#0f172a", linewidth=1.45 if M <= 8 else 1.15, zorder=3)

            ax.axhline(0, color="#64748b", linewidth=0.9, zorder=2)
            ax.axvline(0, color="#64748b", linewidth=0.9, zorder=2)
            ax.add_patch(Circle((0, 0), 1.0, fill=False, edgecolor="#475569", linewidth=0.95, zorder=2))

            rad_off = 1.24 if key != "psk16" else 1.28
            for (x, y), lbl, a0 in zip(pts, lbls, angs):
                ax.scatter([x], [y], s=56 if key != "psk16" else 36, color="#0f172a",
                           edgecolor="#ffffff", linewidth=1.0, zorder=5)
                tx, ty = rad_off * np.cos(a0), rad_off * np.sin(a0)
                if key == "psk8" and abs(np.sin(a0)) < 0.1:
                    ty += 0.13
                if key == "psk8" and abs(np.cos(a0)) < 0.1:
                    tx += 0.18
                if key == "psk16" and abs(np.sin(a0)) < 0.1:
                    ty += 0.11
                if key == "psk16" and abs(np.cos(a0)) < 0.1:
                    tx += 0.18
                ax.text(tx, ty, lbl, fontsize=8.8 if key == "qpsk" else (8.0 if key == "psk8" else 6.8),
                        fontweight="bold", color="#0f172a", ha="center", va="center", zorder=6)

            ax.set_xticks([])
            ax.set_yticks([])
            ax.set_xlabel(r"$\Re$")
            ax.set_ylabel(r"$\Im$")
        else:
            lim = 4.65
            ax.set_xlim(-lim, lim)
            ax.set_ylim(-lim, lim)
            ax.set_aspect("equal", adjustable="box")

            if show_voronoi:
                b = [-lim, -2.0, 0.0, 2.0, lim]
                for r in range(4):
                    for c in range(4):
                        idx = r * 4 + c
                        ax.add_patch(Rectangle((b[c], b[r]), b[c + 1] - b[c], b[r + 1] - b[r],
                                               facecolor=pastel_palette[idx % len(pastel_palette)],
                                               edgecolor="none", alpha=0.85, zorder=1))
                for v in [-2.0, 0.0, 2.0]:
                    ax.axvline(v, color="#0f172a", linewidth=1.45, zorder=3)
                    ax.axhline(v, color="#0f172a", linewidth=1.45, zorder=3)
            else:
                ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)

            ax.axhline(0, color="#64748b", linewidth=0.9, zorder=2)
            ax.axvline(0, color="#64748b", linewidth=0.9, zorder=2)
            for (x, y), lbl in zip(pts, lbls):
                ax.scatter([x], [y], s=44, color="#0f172a", edgecolor="#ffffff", linewidth=0.9, zorder=5)
                ax.text(x, y + 0.56, lbl, fontsize=7.6, fontweight="bold",
                        color="#0f172a", ha="center", va="center", zorder=6)
            ax.set_xticks([-3, -1, 1, 3])
            ax.set_xticklabels([r"$-3d$", r"$-d$", r"$+d$", r"$+3d$"], fontsize=8.0)
            ax.set_yticks([-3, -1, 1, 3])
            ax.set_yticklabels([r"$-3d$", r"$-d$", r"$+d$", r"$+3d$"], fontsize=8.0)
            ax.set_xlabel(r"$\Re$")
            ax.set_ylabel(r"$\Im$")

        ax.set_title(title, pad=8)

    titles = [
        ("qpsk", "(a) QPSK  (4 regions, 90° sectors)"),
        ("psk8", "(b) 8-PSK  (8 regions, 45° sectors)"),
        ("psk16", "(c) 16-PSK  (16 regions, 22.5° sectors)"),
        ("qam16", "(d) 16-QAM  (4 inner, 8 edge, 4 corner)"),
    ]
    prompt_titles = [
        ("qpsk", "(a) QPSK"),
        ("psk8", "(b) 8-PSK"),
        ("psk16", "(c) 16-PSK"),
        ("qam16", "(d) 16-QAM"),
    ]

    # Prompt 2x2 figure
    fig, axes = plt.subplots(2, 2, figsize=(8.8, 8.6))
    for ax, (k, t) in zip(axes.flat, prompt_titles):
        draw_panel(ax, k, t, show_voronoi=False)
    fig.suptitle("Ex 4: Signal Constellations (Exercise 03E, p. 7)", fontsize=12.5, fontweight="bold", y=0.995)
    fig.tight_layout(rect=[0, 0, 1, 0.975], h_pad=1.6, w_pad=1.4)
    save_svg(fig, "ex03_p4_const_prompt.svg")

    # Solution 2x2 Voronoi figure
    fig, axes = plt.subplots(2, 2, figsize=(8.8, 8.6))
    for ax, (k, t) in zip(axes.flat, titles):
        draw_panel(ax, k, t, show_voronoi=True)
    fig.suptitle("Ex 4: Exact Voronoi Decision Regions (ML / Equiprobable MAP)", fontsize=12.5, fontweight="bold", y=0.995)
    fig.tight_layout(rect=[0, 0, 1, 0.975], h_pad=1.6, w_pad=1.4)
    save_svg(fig, "ex03_p4_voronoi_sol.svg")


# ---------------------------------------------------------------------------
# Ex 5: 1-D 4-PAM Bayes Posteriori Probabilities (Exercise_03E.pdf, p. 8)
# ---------------------------------------------------------------------------
def run_ex5():
    print("\n=== Ex 5: 4-PAM Bayes Posteriors ===")
    c = np.array([-3.0, -1.0, 1.0, 3.0])
    rho = 2.5
    ebn0_db = 1.0
    gb = 10 ** (ebn0_db / 10.0)
    print(f"  Eb/N0 = {ebn0_db} dB -> gamma_b = {gb:.7f}")

    # Slide formula: p(rho|si) propto exp(-(rho_n - c_i)^2 * gamma_b)
    d2 = (rho - c) ** 2
    exponents = -d2 * gb
    unnorm = np.exp(exponents)
    post = unnorm / np.sum(unnorm)
    assert np.isclose(np.sum(post), 1.0, atol=1e-15), "Ex 5 posteriors do not sum to 1!"
    for i in range(4):
        print(f"  s{i+1} ({c[i]:+.0f}√Eb): d^2={d2[i]:.2f}, exp={exponents[i]:.6f}, "
              f"w={unnorm[i]:.6e}, P(s{i+1}|rho)={post[i]:.6f} ({post[i]*100:.4f}%)")
    print(f"  Sum of posteriors = {np.sum(post):.12f}")

    # Also compute true-Eb normalization note (Es = 5A^2 => Eb = 2.5 A^2 => A^2 = 0.4 Eb)
    unnorm_true = np.exp(-d2 * 0.4 * gb)
    post_true = unnorm_true / np.sum(unnorm_true)
    print("  [Note: under true Eb = Es/2 = 2.5 A^2]: " +
          ", ".join(f"P(s{i+1}|rho)={post_true[i]*100:.2f}%" for i in range(4)))

    # --- Prompt SVG ---
    fig, ax = plt.subplots(figsize=(7.8, 2.55))
    ax.axhline(0, color="#64748b", linewidth=1.2, zorder=1)
    for lv, s_lbl in zip(c, [r"$\mathbf{s}_1$", r"$\mathbf{s}_2$", r"$\mathbf{s}_3$", r"$\mathbf{s}_4$"]):
        ax.scatter([lv], [0], s=145, color="#2563eb", edgecolor="#ffffff", linewidth=1.8, zorder=4)
        ax.text(lv, 0.30, rf"${lv:+.0f}\sqrt{{E_b}}$" if lv > 0 else rf"${lv:.0f}\sqrt{{E_b}}$",
                ha="center", va="bottom", fontsize=10.2, color="#0f172a", fontweight="bold")
        ax.text(lv, -0.32, s_lbl, ha="center", va="top", fontsize=10.2, color="#0f172a", fontweight="bold")
    ax.scatter([rho], [0], s=145, marker="D", color="#ea580c", edgecolor="#ffffff", linewidth=1.5, zorder=5)
    ax.text(rho, -0.32, r"$\boldsymbol{\rho}$", ha="center", va="top", fontsize=10.5, color="#c2410c", fontweight="bold")
    ax.text(rho, 0.56, r"$2.5\sqrt{E_b}$", ha="center", va="bottom", fontsize=8.8, color="#c2410c", fontweight="bold")
    ax.plot([rho, rho], [0.06, 0.52], color="#ea580c", linestyle="--", linewidth=1.0)
    ax.set_xlim(-4.0, 4.0)
    ax.set_ylim(-0.78, 0.90)
    ax.set_xticks([])
    ax.set_yticks([])
    for sp in ["top", "right", "left", "bottom"]:
        ax.spines[sp].set_visible(False)
    ax.set_title(r"Ex 5: 4-PAM Constellation with Received Vector $\rho = 2.5\sqrt{E_b}$ ($E_b/N_0 = 1$ dB)")
    save_svg(fig, "ex03_p5_post_prompt.svg")

    # --- Solution SVG: Gaussian likelihood curves + Posterior bar chart ---
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.2, 4.1), gridspec_kw={"width_ratios": [1.35, 1.0]})

    x = np.linspace(-5.0, 5.0, 600)
    prefac = np.sqrt(gb / np.pi)
    cols = ["#64748b", "#7c3aed", "#059669", "#2563eb"]
    for idx, (ci, col) in enumerate(zip(c, cols), start=1):
        pdf = prefac * np.exp(-((x - ci) ** 2) * gb)
        ax1.plot(x, pdf, color=col, linewidth=2.0, label=rf"$p(\rho \mid s_{idx})$")
        y_at_rho = prefac * np.exp(-((rho - ci) ** 2) * gb)
        ax1.scatter([rho], [y_at_rho], s=48, color=col, edgecolor="#ffffff", linewidth=1.0, zorder=5)

    ax1.axvline(rho, color="#ea580c", linestyle="--", linewidth=1.5, zorder=3)
    ax1.text(rho - 0.12, prefac * 1.05, r"$\rho = 2.5\sqrt{E_b}$", ha="right", va="bottom",
             fontsize=8.6, fontweight="bold", color="#c2410c")
    ax1.set_xlim(-4.8, 4.8)
    ax1.set_ylim(0, prefac * 1.24)
    ax1.set_xlabel(r"Normalized Received Value $\rho / \sqrt{E_b}$")
    ax1.set_ylabel(r"Conditional PDF $\sqrt{E_b}\,p(\rho \mid s_i)$")
    ax1.set_title(r"(a) AWGN Likelihoods ($\sigma^2 = N_0/2$, $\gamma_b = 10^{0.1}$)")
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.legend(loc="upper left", fontsize=8.4, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    labels = [r"$s_1$", r"$s_2$", r"$s_3$", r"$s_4$"]
    bars = ax2.bar(labels, post * 100.0, color=cols, edgecolor="#1e293b", linewidth=0.75, zorder=3)
    for bar, pv in zip(bars, post):
        txt = f"{pv*100:.2f}%" if pv >= 1e-4 else f"{pv:.2e}"
        ax2.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 2.0, txt,
                 ha="center", va="bottom", fontsize=8.4, fontweight="bold", color="#0f172a")
    ax2.set_ylim(0, 108)
    ax2.set_ylabel(r"Posterior Probability $P(s_i \mid \rho)$  [%]")
    ax2.set_title(r"(b) Normalized Bayes Posteriors ($\sum = 1$)")
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax2.text(1.4, 91, r"MAP winner: $s_4$ ($+3\sqrt{E_b}$)", ha="center", va="center",
             fontsize=8.8, fontweight="bold", color="#1d4ed8",
             bbox=dict(boxstyle="round,pad=0.24", facecolor="#eff6ff", edgecolor="#93c5fd", lw=0.8))

    fig.tight_layout(w_pad=2.0)
    save_svg(fig, "ex03_p5_post_sol.svg")


# ---------------------------------------------------------------------------
# Ex 6: 2-D Cross/Diamond 4-PSK Bayes Posteriors (Exercise_03E.pdf, p. 9)
# ---------------------------------------------------------------------------
def run_ex6():
    print("\n=== Ex 6: Diamond 4-PSK Bayes Posteriors ===")
    S = np.array([
        [1.0, 0.0],    # s1
        [0.0, 1.0],    # s2
        [-1.0, 0.0],   # s3
        [0.0, -1.0],   # s4
    ])
    rho = np.array([0.75, -0.25])
    ebn0_db = 1.0
    gb = 10 ** (ebn0_db / 10.0)

    d2 = np.sum((S - rho) ** 2, axis=1)
    exponents = -d2 * gb
    unnorm = np.exp(exponents)
    post = unnorm / np.sum(unnorm)
    assert np.isclose(np.sum(post), 1.0, atol=1e-15), "Ex 6 posteriors do not sum to 1!"
    for i in range(4):
        print(f"  s{i+1} ({S[i,0]:+.0f}, {S[i,1]:+.0f})√Eb: d^2={d2[i]:.4f}, exp={exponents[i]:.6f}, "
              f"w={unnorm[i]:.6e}, P(s{i+1}|rho)={post[i]:.6f} ({post[i]*100:.4f}%)")
    print(f"  Sum of posteriors = {np.sum(post):.12f}")

    # Exact rational squared distances
    assert np.allclose(d2, [0.125, 2.125, 3.125, 1.125], atol=1e-12)

    # Note if true Eb for QPSK (k=2 => Es = 2Eb)
    unnorm_qpsk = np.exp(-2.0 * d2 * gb)
    post_qpsk = unnorm_qpsk / np.sum(unnorm_qpsk)
    print("  [Note: if true Eb with k=2, Es=2Eb]: " +
          ", ".join(f"P(s{i+1}|rho)={post_qpsk[i]*100:.2f}%" for i in range(4)))

    # --- Prompt SVG ---
    fig, ax = plt.subplots(figsize=(5.8, 5.4))
    lim = 1.55
    ax.set_xlim(-lim, lim)
    ax.set_ylim(-lim, lim)
    ax.set_aspect("equal", adjustable="box")
    ax.axhline(0, color="#64748b", linewidth=1.0, zorder=1)
    ax.axvline(0, color="#64748b", linewidth=1.0, zorder=1)
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)

    # Diamond outline matching p. 9
    diamond = np.vstack([S, S[0]])
    ax.plot(diamond[:, 0], diamond[:, 1], color="#475569", linestyle="--", linewidth=1.2, zorder=2)

    offsets = [(0.06, -0.20), (0.14, 0.12), (-0.06, -0.20), (0.14, -0.10)]
    has = ["center", "left", "center", "left"]
    for i, ((x, y), (dx, dy), ha) in enumerate(zip(S, offsets, has), start=1):
        ax.scatter([x], [y], s=125, color="#2563eb", edgecolor="#ffffff", linewidth=1.6, zorder=4)
        ax.text(x + dx, y + dy, rf"$\mathbf{{s}}_{i}$", fontsize=10.5, fontweight="bold",
                color="#0f172a", ha=ha, va="center", zorder=5)

    ax.scatter([rho[0]], [rho[1]], s=125, marker="D", color="#ea580c", edgecolor="#ffffff", linewidth=1.4, zorder=6)
    ax.text(rho[0] - 0.10, rho[1] - 0.16, r"$\boldsymbol{\rho}(0.75, -0.25)$",
            fontsize=9.2, fontweight="bold", color="#c2410c", ha="right", va="top",
            bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.85), zorder=7)

    ax.set_xticks([-1, 0, 1])
    ax.set_xticklabels([r"$-\sqrt{E_b}$", r"$0$", r"$+\sqrt{E_b}$"])
    ax.set_yticks([-1, 0, 1])
    ax.set_yticklabels([r"$-\sqrt{E_b}$", r"$0$", r"$+\sqrt{E_b}$"])
    ax.set_xlabel(r"$b_1$")
    ax.set_ylabel(r"$b_2$")
    ax.set_title(r"Ex 6: Diamond 4-PSK & Received $\boldsymbol{\rho}$ ($E_b/N_0 = 1$ dB)")
    save_svg(fig, "ex03_p6_post_prompt.svg")

    # --- Solution SVG: 2-D Voronoi + Distances + Posterior Bar Chart ---
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.2, 4.6), gridspec_kw={"width_ratios": [1.18, 1.0]})

    ax1.set_xlim(-lim, lim)
    ax1.set_ylim(-lim, lim)
    ax1.set_aspect("equal", adjustable="box")

    # Shaded Voronoi regions (diagonals y = x and y = -x)
    polys = [
        (np.array([[0, 0], [lim, -lim], [lim, lim]]), "#dbeafe"),
        (np.array([[0, 0], [lim, lim], [-lim, lim]]), "#d1fae5"),
        (np.array([[0, 0], [-lim, lim], [-lim, -lim]]), "#ede9fe"),
        (np.array([[0, 0], [-lim, -lim], [lim, -lim]]), "#fef3c7"),
    ]
    for verts, fc in polys:
        ax1.add_patch(Polygon(verts, closed=True, facecolor=fc, edgecolor="none", alpha=0.72, zorder=1))

    ax1.plot([-lim, lim], [-lim, lim], color="#1e293b", linewidth=1.35, linestyle="-", zorder=2)
    ax1.plot([-lim, lim], [lim, -lim], color="#1e293b", linewidth=1.35, linestyle="-", zorder=2)
    ax1.grid(True, linestyle=":", color="#94a3b8", linewidth=0.7, alpha=0.6, zorder=1)
    ax1.add_patch(Circle((0, 0), 1.0, fill=False, edgecolor="#64748b", linestyle="--", linewidth=0.95, zorder=2))

    cols = ["#2563eb", "#059669", "#7c3aed", "#d97706"]
    d_lbls = ["1/8", "17/8", "25/8", "9/8"]
    for i, ((x, y), col, dl) in enumerate(zip(S, cols, d_lbls), start=1):
        ax1.plot([rho[0], x], [rho[1], y], color=col, linewidth=2.0 if i == 1 else 1.2,
                 linestyle="-" if i == 1 else "--", zorder=3)
        mx, my = (rho[0] + x) / 2, (rho[1] + y) / 2
        if i == 1:
            ax1.text(mx + 0.08, my + 0.09, rf"$d_1^2={dl}$", fontsize=7.6, fontweight="bold", color="#1d4ed8",
                     bbox=dict(boxstyle="round,pad=0.1", facecolor="#ffffff", edgecolor="none", alpha=0.85))
        elif i == 2:
            ax1.text(mx + 0.14, my + 0.06, rf"$d_2^2={dl}$", fontsize=7.6, fontweight="bold", color="#047857")
        elif i == 3:
            ax1.text(mx - 0.15, my + 0.14, rf"$d_3^2={dl}$", fontsize=7.6, fontweight="bold", color="#6d28d9")
        else:
            ax1.text(mx + 0.16, my - 0.08, rf"$d_4^2={dl}$", fontsize=7.6, fontweight="bold", color="#b45309")

        ax1.scatter([x], [y], s=105, color=col, edgecolor="#ffffff", linewidth=1.4, zorder=5)
        ox = 0.14 if i == 1 else (-0.14 if i == 3 else 0.0)
        oy = 0.15 if i == 2 else (-0.16 if i == 4 else 0.0)
        ax1.text(x + ox, y + oy, rf"$\mathbf{{s}}_{i}$", fontsize=9.8, fontweight="bold",
                 color="#0f172a", ha="center", va="center", zorder=6)

    ax1.scatter([rho[0]], [rho[1]], s=110, marker="D", color="#ea580c", edgecolor="#ffffff", linewidth=1.3, zorder=6)
    ax1.set_xticks([-1, 0, 1])
    ax1.set_xticklabels([r"$-\sqrt{E_b}$", r"$0$", r"$+\sqrt{E_b}$"])
    ax1.set_yticks([-1, 0, 1])
    ax1.set_yticklabels([r"$-\sqrt{E_b}$", r"$0$", r"$+\sqrt{E_b}$"])
    ax1.set_xlabel(r"$b_1$")
    ax1.set_ylabel(r"$b_2$")
    ax1.set_title(r"(a) Voronoi Regions & Normalized $d_i^2 / E_b$")

    # Posterior bar chart
    labels = [rf"$\mathbf{{s}}_{i}$" for i in range(1, 5)]
    bars = ax2.bar(labels, post * 100.0, color=cols, edgecolor="#1e293b", linewidth=0.75, zorder=3)
    for bar, pv in zip(bars, post):
        ax2.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 2.0,
                 f"{pv*100:.2f}%", ha="center", va="bottom", fontsize=8.8, fontweight="bold", color="#0f172a")
    ax2.set_ylim(0, 96)
    ax2.set_ylabel(r"Posterior Probability $P(\mathbf{s}_i \mid \boldsymbol{\rho})$  [%]")
    ax2.set_title(r"(b) Normalized Bayes Posteriors ($\sum = 1$)")
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax2.text(1.75, 81, r"MAP winner: $\mathbf{s}_1$ ($+\sqrt{E_b}, 0$)", ha="center", va="center",
             fontsize=8.8, fontweight="bold", color="#1d4ed8",
             bbox=dict(boxstyle="round,pad=0.24", facecolor="#eff6ff", edgecolor="#93c5fd", lw=0.8))

    fig.tight_layout(w_pad=2.0)
    save_svg(fig, "ex03_p6_post_sol.svg")


if __name__ == "__main__":
    run_ex1()
    run_ex3()
    run_ex4()
    run_ex5()
    run_ex6()
    print("\nAll shard 4 SVGs generated and numerical checks passed!")
