"""Generate crisp vector SVG figures for ICE Written Exam Lab (Demo: Exercise 03).

Outputs under tel_quiz/images/written_ice/:
  - ex03_p1_voronoi_prompt.svg
  - ex03_p1_voronoi_sol.svg
  - ex03_p2_mf_prompt.svg
  - ex03_p2_mf_sol.svg
  - ex03_p3_4pam_ber_sol.svg

Also prints exact numerical verification values for written_ice.js.
"""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon, FancyArrowPatch
from scipy.special import erfc
from scipy.optimize import brentq

OUT_DIR = Path(__file__).resolve().parent.parent / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Global styling: crisp vector paths, white backgrounds, clean sans-serif font
plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.5,
    "axes.titlesize": 11.5,
    "axes.titleweight": "bold",
    "axes.labelsize": 11,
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
    print(f"Wrote {path.relative_to(OUT_DIR.parent.parent)} ({path.stat().st_size:,} bytes)")


# ---------------------------------------------------------------------------
# Part 1: Voronoi Regions (Exercise 03E, Ex 2)
# ---------------------------------------------------------------------------
def make_p1_voronoi():
    pts = {
        r"$\mathbf{s}_1(0,1)$": (0.0, 1.0),
        r"$\mathbf{s}_2(1,0)$": (1.0, 0.0),
        r"$\mathbf{s}_3(1,1)$": (1.0, 1.0),
        r"$\mathbf{s}_4(-1,0)$": (-1.0, 0.0),
    }
    colors = ["#2563eb", "#059669", "#7c3aed", "#d97706"]
    xlim = (-2.2, 2.2)
    ylim = (-1.6, 2.2)

    # --- Prompt SVG (points only) ---
    fig, ax = plt.subplots(figsize=(6.4, 5.2))
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    ax.set_aspect("equal", adjustable="box")
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.9, zorder=0)
    ax.axhline(0, color="#64748b", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#64748b", linewidth=1.1, zorder=1)

    offsets = [(-0.08, 0.14), (0.08, -0.22), (0.08, 0.14), (-0.08, -0.22)]
    has = ["center", "left", "left", "center"]
    for (lbl, (x, y)), col, (dx, dy), ha in zip(pts.items(), colors, offsets, has):
        ax.scatter([x], [y], s=110, color=col, edgecolor="#ffffff", linewidth=1.6, zorder=5)
        ax.text(x + dx, y + dy, lbl, color="#0f172a", fontsize=11, fontweight="bold",
                ha=ha, va="center",
                bbox=dict(boxstyle="round,pad=0.18", facecolor="#ffffff", edgecolor="none", alpha=0.88),
                zorder=6)

    ax.set_xticks([-2, -1, 0, 1, 2])
    ax.set_yticks([-1, 0, 1, 2])
    ax.set_xlabel(r"$b_1$")
    ax.set_ylabel(r"$b_2$")
    ax.set_title("Constellation in 2-D Signal Space (Draw Voronoi Regions)")
    save_svg(fig, "ex03_p1_voronoi_prompt.svg")

    # --- Solution SVG (exact analytical Voronoi polygons + verification) ---
    s_arr = np.array([[0.0, 1.0], [1.0, 0.0], [1.0, 1.0], [-1.0, 0.0]])
    # Verify regions on dense grid
    gx, gy = np.meshgrid(np.linspace(-2.2, 2.2, 441), np.linspace(-1.6, 2.2, 381))
    dists = np.stack([(gx - sx) ** 2 + (gy - sy) ** 2 for sx, sy in s_arr], axis=0)
    nn = np.argmin(dists, axis=0)
    m_v1 = (gx <= 0.5) & (gy >= gx) & (gy >= -gx)
    m_v2 = (gx >= 0.0) & (gy <= 0.5) & (gy <= gx)
    m_v3 = (gx >= 0.5) & (gy >= 0.5)
    m_v4 = (gx <= 0.0) & (gy <= -gx)
    for idx, mask in enumerate([m_v1, m_v2, m_v3, m_v4]):
        # Allow tie on boundaries only
        mismatch = mask & (nn != idx)
        if np.any(mismatch):
            d_min = dists.min(axis=0)[mismatch]
            d_idx = dists[idx][mismatch]
            assert np.allclose(d_min, d_idx, atol=1e-9), f"Voronoi mismatch in V(s_{idx+1})"
    print("Verified Part 1 Voronoi analytical regions against 441x381 grid (0 mismatches).")

    fig, ax = plt.subplots(figsize=(6.8, 5.5))
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    ax.set_aspect("equal", adjustable="box")

    polys = [
        # V(s1): (-2.2, 2.2), (0.5, 2.2), (0.5, 0.5), (0, 0)
        (np.array([[-2.2, 2.2], [0.5, 2.2], [0.5, 0.5], [0.0, 0.0]]), "#dbeafe"),
        # V(s2): (0, 0), (0.5, 0.5), (2.2, 0.5), (2.2, -1.6), (0, -1.6)
        (np.array([[0.0, 0.0], [0.5, 0.5], [2.2, 0.5], [2.2, -1.6], [0.0, -1.6]]), "#d1fae5"),
        # V(s3): (0.5, 0.5), (2.2, 0.5), (2.2, 2.2), (0.5, 2.2)
        (np.array([[0.5, 0.5], [2.2, 0.5], [2.2, 2.2], [0.5, 2.2]]), "#ede9fe"),
        # V(s4): (-2.2, 2.2), (0, 0), (0, -1.6), (-2.2, -1.6)
        (np.array([[-2.2, 2.2], [0.0, 0.0], [0.0, -1.6], [-2.2, -1.6]]), "#fef3c7"),
    ]
    for verts, fc in polys:
        ax.add_patch(Polygon(verts, closed=True, facecolor=fc, edgecolor="none", alpha=0.82, zorder=1))

    ax.grid(True, linestyle=":", color="#94a3b8", linewidth=0.7, alpha=0.6, zorder=2)
    ax.axhline(0, color="#64748b", linewidth=0.9, zorder=2)
    ax.axvline(0, color="#64748b", linewidth=0.9, zorder=2)

    # Bold Voronoi edges (5 active segments/rays)
    edge_style = dict(color="#1e293b", linewidth=2.1, zorder=4)
    ax.plot([0.5, 0.5], [0.5, 2.2], **edge_style)      # x = 0.5, y >= 0.5
    ax.plot([0.5, 2.2], [0.5, 0.5], **edge_style)      # y = 0.5, x >= 0.5
    ax.plot([0.0, 0.5], [0.0, 0.5], **edge_style)      # y = x, 0 <= x <= 0.5
    ax.plot([-2.2, 0.0], [2.2, 0.0], **edge_style)     # y = -x, x <= 0
    ax.plot([0.0, 0.0], [-1.6, 0.0], **edge_style)     # x = 0, y <= 0

    # Vertices P1, P2
    for (vx, vy, vlbl, ox, oy, ha) in [
        (0.5, 0.5, r"$P_1(0.5, 0.5)$", 0.08, -0.14, "left"),
        (0.0, 0.0, r"$P_2(0, 0)$", 0.09, -0.14, "left"),
    ]:
        ax.scatter([vx], [vy], s=58, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=6)
        ax.text(vx + ox, vy + oy, vlbl, color="#b91c1c", fontsize=8.8, fontweight="bold",
                ha=ha, va="center", zorder=7)

    # Boundary equation labels (carefully positioned clear of points)
    lbl_bg = dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.82)
    ax.text(0.45, 1.62, r"$x = 0.5$", fontsize=9.2, color="#0f172a", fontweight="bold",
            ha="right", va="center", rotation=90, bbox=lbl_bg, zorder=6)
    ax.text(1.55, 0.56, r"$y = 0.5$", fontsize=9.2, color="#0f172a", fontweight="bold",
            ha="center", va="bottom", bbox=lbl_bg, zorder=6)
    ax.text(0.14, 0.30, r"$y = x$", fontsize=8.8, color="#0f172a", fontweight="bold",
            ha="center", va="bottom", rotation=45, bbox=lbl_bg, zorder=6)
    ax.text(-1.18, 1.24, r"$y = -x$", fontsize=9.2, color="#0f172a", fontweight="bold",
            ha="center", va="bottom", rotation=-45, bbox=lbl_bg, zorder=6)
    ax.text(0.07, -1.05, r"$x = 0$", fontsize=9.2, color="#0f172a", fontweight="bold",
            ha="left", va="center", rotation=90, bbox=lbl_bg, zorder=6)

    # Signal points
    pt_offsets = [(-0.02, 0.16), (0.04, -0.20), (0.04, 0.18), (0.0, 0.18)]
    pt_has = ["center", "center", "center", "center"]
    for (lbl, (x, y)), col, (dx, dy), ha in zip(pts.items(), colors, pt_offsets, pt_has):
        ax.scatter([x], [y], s=105, color=col, edgecolor="#ffffff", linewidth=1.6, zorder=7)
        ax.text(x + dx, y + dy, lbl, color="#0f172a", fontsize=10, fontweight="bold",
                ha=ha, va="center", zorder=8)

    # Region labels
    reg_style = dict(fontsize=10.5, fontweight="bold", alpha=0.92, ha="center", va="center", zorder=5)
    ax.text(-0.52, 1.75, r"$V(\mathbf{s}_1)$", color="#1d4ed8", **reg_style)
    ax.text(1.42, -0.95, r"$V(\mathbf{s}_2)$", color="#047857", **reg_style)
    ax.text(1.52, 1.72, r"$V(\mathbf{s}_3)$", color="#6d28d9", **reg_style)
    ax.text(-1.35, -0.95, r"$V(\mathbf{s}_4)$", color="#b45309", **reg_style)

    ax.set_xticks([-2, -1, 0, 1, 2])
    ax.set_yticks([-1, 0, 1, 2])
    ax.set_xlabel(r"$b_1$")
    ax.set_ylabel(r"$b_2$")
    ax.set_title(r"Exact Voronoi Regions $V(\mathbf{s}_1) \dots V(\mathbf{s}_4)$")
    save_svg(fig, "ex03_p1_voronoi_sol.svg")


# ---------------------------------------------------------------------------
# Part 2: Split-Phase (Manchester) Matched Filter (Exercise 03E, Ex 11)
# ---------------------------------------------------------------------------
def make_p2_mf():
    # --- Prompt SVG: s1(t) and s2(t) ---
    fig, axes = plt.subplots(1, 2, figsize=(8.4, 3.1), sharey=True)
    t_wave = [0, 0, 0.5, 0.5, 1.0, 1.0]
    s1_wave = [0, 1, 1, -1, -1, 0]
    s2_wave = [0, -1, -1, 1, 1, 0]

    for ax, yw, title, col in [
        (axes[0], s1_wave, r"$s_1(t)$ ($k = +1$, bit 1)", "#2563eb"),
        (axes[1], s2_wave, r"$s_2(t)$ ($k = -1$, bit 0)", "#dc2626"),
    ]:
        ax.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
        ax.plot(t_wave, yw, color=col, linewidth=2.6, zorder=3)
        ax.fill_between([0, 0.5], 0, yw[1], color=col, alpha=0.14, zorder=2)
        ax.fill_between([0.5, 1.0], 0, yw[3], color=col, alpha=0.14, zorder=2)
        ax.set_xlim(-0.18, 1.22)
        ax.set_ylim(-1.45, 1.45)
        ax.set_xticks([0, 0.5, 1.0])
        ax.set_xticklabels([r"$0$", r"$T/2$", r"$T$"])
        ax.set_yticks([-1, 0, 1])
        ax.set_yticklabels([r"$-A$", r"$0$", r"$+A$"])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
        ax.set_xlabel(r"$t$")
        ax.set_title(title)

    axes[0].set_ylabel("Amplitude")
    fig.suptitle("Transmitted Split-Phase Signal Set M", fontsize=12, fontweight="bold", y=1.02)
    fig.tight_layout()
    save_svg(fig, "ex03_p2_mf_prompt.svg")

    # --- Solution SVG: 3 panels (h(t), single-symbol y1(t), multi-bit y(t)) ---
    dt = 0.001
    t_sym = np.arange(0, 1.0, dt)
    b1_sym = np.where(t_sym < 0.5, 1.0, -1.0)         # in units of 1/sqrt(T)
    h_sym = np.where(t_sym < 0.5, -1.0, 1.0)          # h(t) = b1(T - t)
    y1 = np.convolve(b1_sym, h_sym) * dt              # in units of A*sqrt(T)
    t_y1 = np.arange(len(y1)) * dt

    # Verify exact key values of y1(t)
    for tv, expected in [(0.0, 0.0), (0.5, -0.5), (1.0, 1.0), (1.5, -0.5), (2.0, 0.0)]:
        idx = min(int(round(tv / dt)), len(y1) - 1)
        assert abs(y1[idx] - expected) < 0.01, f"y1({tv})={y1[idx]} vs {expected}"

    # Multi-bit stream u_T = 10101001
    bits = [1, 0, 1, 0, 1, 0, 0, 1]
    syms = [1 if b == 1 else -1 for b in bits]
    tx = np.concatenate([k * b1_sym for k in syms])
    y_full = np.convolve(tx, h_sym) * dt
    t_full = np.arange(len(y_full)) * dt

    sample_vals = []
    for n in range(len(bits)):
        tv = (n + 1) * 1.0
        idx = int(round(tv / dt))
        sample_vals.append(round(float(y_full[idx]), 4))
    print(f"Verified Part 2 MF samples for u_T=10101001: {sample_vals}")
    assert all(abs(sv - k) < 0.01 for sv, k in zip(sample_vals, syms))

    fig, (ax1, ax2, ax3) = plt.subplots(3, 1, figsize=(9.2, 7.6), gridspec_kw={"height_ratios": [1.0, 1.15, 1.35]})

    # Panel 1: h(t)
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot([0, 0, 0.5, 0.5, 1.0, 1.0], [0, -1, -1, 1, 1, 0], color="#059669", linewidth=2.5, zorder=3)
    ax1.fill_between([0, 0.5], 0, -1, color="#059669", alpha=0.14, zorder=2)
    ax1.fill_between([0.5, 1.0], 0, 1, color="#059669", alpha=0.14, zorder=2)
    ax1.set_xlim(-0.15, 1.25)
    ax1.set_ylim(-1.45, 1.45)
    ax1.set_xticks([0, 0.5, 1.0])
    ax1.set_xticklabels([r"$0$", r"$T/2$", r"$T$"])
    ax1.set_yticks([-1, 0, 1])
    ax1.set_yticklabels([r"$-1/\sqrt{T}$", r"$0$", r"$+1/\sqrt{T}$"])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax1.text(0.25, 0.70, r"Time-reversed $b_1(T-t)$:" + "\n" + "negative half first!", color="#047857",
             fontsize=9.0, fontweight="bold", ha="center", va="center",
             bbox=dict(boxstyle="round,pad=0.22", facecolor="#ecfdf5", edgecolor="#6ee7b7", linewidth=0.9))
    ax1.set_title(r"(a) Causal Normalized Matched Filter $h(t) = b_1(T - t)$")
    ax1.set_ylabel(r"$h(t)$")

    # Panel 2: Single-symbol MF output y1(t)
    ax2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax2.plot(t_y1, y1, color="#2563eb", linewidth=2.5, zorder=3)
    ax2.fill_between(t_y1, 0, y1, color="#2563eb", alpha=0.10, zorder=2)
    ax2.axvline(1.0, color="#dc2626", linestyle="--", linewidth=1.3, zorder=2)
    key_pts = [
        (0.0, 0.0, "0", (0.04, 0.14)),
        (0.5, -0.5, "-0.5", (0.0, -0.22)),
        (1.0, 1.0, "+1.0 (peak)", (0.14, 0.06)),
        (1.5, -0.5, "-0.5", (0.0, -0.22)),
        (2.0, 0.0, "0", (-0.04, 0.14)),
    ]
    for kx, ky, klbl, (dx, dy) in key_pts:
        ax2.scatter([kx], [ky], s=48, color="#dc2626" if abs(kx - 1.0) < 1e-6 else "#1d4ed8", zorder=5)
        ax2.text(kx + dx, ky + dy, klbl, fontsize=8.8, fontweight="bold",
                 color="#b91c1c" if abs(kx - 1.0) < 1e-6 else "#1e293b",
                 ha="center" if dx == 0 else ("left" if dx > 0 else "right"), va="center", zorder=6)
    ax2.set_xlim(-0.1, 2.15)
    ax2.set_ylim(-0.92, 1.32)
    ax2.set_xticks([0, 0.5, 1.0, 1.5, 2.0])
    ax2.set_xticklabels([r"$0$", r"$T/2$", r"$T$", r"$3T/2$", r"$2T$"])
    ax2.set_yticks([-0.5, 0, 0.5, 1.0])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax2.set_title(r"(b) Single-Symbol Noiseless Output $y_1(t) = s_1(t) * h(t)$  [units: $A\sqrt{T}$]")
    ax2.set_ylabel(r"$y_1(t) / (A\sqrt{T})$")

    # Panel 3: Multi-bit output for u_T = 10101001
    ax3.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax3.plot(t_full, y_full, color="#7c3aed", linewidth=2.1, zorder=3)
    ax3.set_xlim(0, 9.0)
    ax3.set_ylim(-1.42, 1.58)
    for n, (b, k) in enumerate(zip(bits, syms)):
        ts = n + 1.0
        ax3.axvline(ts, color="#94a3b8", linestyle="--", linewidth=0.95, zorder=1)
        ax3.scatter([ts], [k], s=60, color="#16a34a" if k > 0 else "#dc2626",
                    edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax3.text(n + 0.5, 1.32, f"bit {b}", fontsize=8.8, fontweight="bold",
                 color="#0f172a", ha="center", va="center",
                 bbox=dict(boxstyle="round,pad=0.14", facecolor="#f1f5f9", edgecolor="#cbd5e1", linewidth=0.7))
        ax3.text(ts, k + (0.20 if k > 0 else -0.22), f"{k:+d}", fontsize=8.8, fontweight="bold",
                 color="#15803d" if k > 0 else "#b91c1c", ha="center", va="center", zorder=6)

    ax3.set_xticks(range(0, 10))
    ax3.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 10)])
    ax3.set_yticks([-1, -0.5, 0, 0.5, 1])
    ax3.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax3.set_title(r"(c) Noiseless MF Output for $\mathbf{u}_T = 10101001$, Sampled at $t = (n+1)T$")
    ax3.set_xlabel(r"$t$")
    ax3.set_ylabel(r"$y(t) / (A\sqrt{T})$")

    fig.tight_layout(h_pad=1.6)
    save_svg(fig, "ex03_p2_mf_sol.svg")


# ---------------------------------------------------------------------------
# Part 3: 4-PAM Constellation & Asymptotic SER/BER (Exercise 03E, Ex 17)
# ---------------------------------------------------------------------------
def make_p3_4pam():
    ebn0_db = np.linspace(0, 16, 400)
    gb = 10 ** (ebn0_db / 10.0)
    ser_4pam = 0.75 * erfc(np.sqrt(0.4 * gb))
    ber_4pam = 0.375 * erfc(np.sqrt(0.4 * gb))
    ber_2pam = 0.5 * erfc(np.sqrt(gb))

    # Numerical check points
    gb10 = 10.0
    ser_10 = 0.75 * erfc(np.sqrt(0.4 * gb10))
    ber_10 = 0.375 * erfc(np.sqrt(0.4 * gb10))
    ber2_10 = 0.5 * erfc(np.sqrt(gb10))
    print(f"Verified Part 3 at Eb/N0=10 dB: SER_4PAM={ser_10:.4e}, BER_4PAM={ber_10:.4e}, BER_2PAM={ber2_10:.4e}")

    # Exact dB penalty at BER = 1e-4
    target = 1e-4
    db_2 = brentq(lambda d: 0.5 * erfc(np.sqrt(10 ** (d / 10))) - target, 0, 20)
    db_4 = brentq(lambda d: 0.375 * erfc(np.sqrt(0.4 * 10 ** (d / 10))) - target, 0, 20)
    asymp_pen = 10 * np.log10(2.5)
    print(f"Verified Part 3 at BER=1e-4: 2-PAM={db_2:.2f} dB, 4-PAM={db_4:.2f} dB, diff={db_4 - db_2:.2f} dB (asymp={asymp_pen:.2f} dB)")

    fig, (ax_c, ax_p) = plt.subplots(2, 1, figsize=(8.8, 6.4), gridspec_kw={"height_ratios": [1.0, 2.6]})

    # Top panel: 1-D Gray-labeled 4-PAM constellation
    ax_c.axhline(0, color="#64748b", linewidth=1.2, zorder=1)
    levels = [-3, -1, 1, 3]
    syms = [r"$s_4$", r"$s_3$", r"$s_2$", r"$s_1$"]
    grays = ["00", "01", "11", "10"]
    coords = [r"$-3V\sqrt{T}$", r"$-V\sqrt{T}$", r"$+V\sqrt{T}$", r"$+3V\sqrt{T}$"]
    for lv, s, g, c in zip(levels, syms, grays, coords):
        ax_c.scatter([lv], [0], s=140, color="#2563eb", edgecolor="#ffffff", linewidth=1.8, zorder=4)
        ax_c.text(lv, 0.38, f"{s}  [{g}]", ha="center", va="bottom", fontsize=9.8, fontweight="bold", color="#0f172a")
        ax_c.text(lv, -0.34, c, ha="center", va="top", fontsize=9.2, color="#334155")

    for thr in [-2, 0, 2]:
        ax_c.plot([thr, thr], [-0.62, 0.72], color="#dc2626", linestyle="--", linewidth=1.25, zorder=2)
        ax_c.text(thr, -0.76, f"{thr:+d}" if thr != 0 else "0", ha="center", va="top",
                  fontsize=8.2, fontweight="bold", color="#b91c1c")

    # d_min bracket between -1 and +1
    ax_c.annotate("", xy=(1, 0.19), xytext=(-1, 0.19),
                  arrowprops=dict(arrowstyle="<->", color="#059669", lw=1.8))
    ax_c.text(0, 0.23, r"$d_{\min} = 2V\sqrt{T}$", ha="center", va="bottom",
              fontsize=9.2, fontweight="bold", color="#047857",
              bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="none", alpha=0.85))

    ax_c.set_xlim(-4.1, 4.1)
    ax_c.set_ylim(-1.08, 0.98)
    ax_c.set_yticks([])
    ax_c.set_xticks([])
    for sp in ["top", "right", "left", "bottom"]:
        ax_c.spines[sp].set_visible(False)
    ax_c.set_title(r"Gray-Labeled 4-PAM Constellation & Optimal Decision Thresholds ($\pm 2V\sqrt{T}, 0$)")

    # Bottom panel: SER / BER waterfall curves
    ax_p.semilogy(ebn0_db, ser_4pam, color="#d97706", linewidth=2.3,
                  label=r"4-PAM SER $= \frac{3}{4}\,\mathrm{erfc}\!\left(\sqrt{0.4\,\gamma_b}\right)$")
    ax_p.semilogy(ebn0_db, ber_4pam, color="#2563eb", linewidth=2.5,
                  label=r"4-PAM Gray BER $\approx \frac{3}{8}\,\mathrm{erfc}\!\left(\sqrt{0.4\,\gamma_b}\right)$")
    ax_p.semilogy(ebn0_db, ber_2pam, color="#059669", linewidth=2.0, linestyle="--",
                  label=r"2-PAM / BPSK BER $= \frac{1}{2}\,\mathrm{erfc}\!\left(\sqrt{\gamma_b}\right)$")

    # Marker at Eb/N0 = 10 dB
    ax_p.scatter([10.0], [ber_10], s=68, color="#dc2626", edgecolor="#ffffff", linewidth=1.3, zorder=6)
    ax_p.annotate(f"10 dB: {ber_10:.2e}", xy=(10.0, ber_10), xytext=(11.3, 4.8e-3),
                  fontsize=9.0, fontweight="bold", color="#b91c1c",
                  arrowprops=dict(arrowstyle="->", color="#b91c1c", lw=1.2),
                  bbox=dict(boxstyle="round,pad=0.18", facecolor="#fef2f2", edgecolor="#fca5a5", lw=0.8))

    # Penalty arrow at BER = 1e-4
    ax_p.axhline(target, color="#94a3b8", linestyle=":", linewidth=1.0, zorder=1)
    ax_p.annotate("", xy=(db_4, target), xytext=(db_2, target),
                  arrowprops=dict(arrowstyle="<->", color="#475569", lw=1.6))
    ax_p.text((db_2 + db_4) / 2, target * 0.50,
              f"≈ {db_4 - db_2:.2f} dB penalty\n(asymp. 3.98 dB)",
              ha="center", va="top", fontsize=8.3, color="#334155", fontweight="bold",
              bbox=dict(boxstyle="round,pad=0.16", facecolor="#f8fafc", edgecolor="#cbd5e1", lw=0.7))

    ax_p.set_xlim(0, 16)
    ax_p.set_ylim(1e-6, 1.0)
    ax_p.grid(True, which="major", linestyle="-", color="#cbd5e1", linewidth=0.85)
    ax_p.grid(True, which="minor", linestyle=":", color="#e2e8f0", linewidth=0.6)
    ax_p.set_xlabel(r"$E_b / N_0$  [dB]")
    ax_p.set_ylabel("Error Probability (SER / BER)")
    ax_p.set_title("Asymptotic Error Probability over AWGN Channel")
    ax_p.legend(loc="lower left", frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1", fontsize=9.2)

    fig.tight_layout(h_pad=1.6)
    save_svg(fig, "ex03_p3_4pam_ber_sol.svg")


if __name__ == "__main__":
    make_p1_voronoi()
    make_p2_mf()
    make_p3_4pam()
    print("All ICE demo SVGs generated successfully.")
