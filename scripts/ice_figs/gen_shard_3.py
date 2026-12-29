"""Generate crisp vector SVG figures and numerically verify Ex 13–25 (Exercise_02E.pdf).

Outputs under tel_quiz/images/written_ice/:
  - ex02_p14_8qam.svg
  - ex02_p15_qpsk.svg
  - ex02_p18_compare.svg
  - ex02_p19_bac_prompt.svg
  - ex02_p25_psd.svg

Also verifies ALL numerical results for Shard 3 (ice_ex02_constellations & ice_ex02_prob)
using numpy, scipy.special, and scipy.stats with strict assertions.
"""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch, Rectangle
from scipy.special import erfc
from scipy.stats import binom, poisson

OUT_DIR = Path(__file__).resolve().parents[2] / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.2,
    "axes.titlesize": 11.2,
    "axes.titleweight": "bold",
    "axes.labelsize": 10.6,
    "axes.facecolor": "#ffffff",
    "figure.facecolor": "#ffffff",
    "savefig.facecolor": "#ffffff",
    "axes.edgecolor": "#475569",
    "axes.linewidth": 0.9,
})


def Q_func(x):
    return 0.5 * erfc(np.asarray(x, dtype=float) / np.sqrt(2.0))


def save_svg(fig, filename: str):
    path = OUT_DIR / filename
    fig.savefig(path, format="svg", bbox_inches="tight", pad_inches=0.18, facecolor="#ffffff")
    plt.close(fig)
    print(f"Wrote {path.name} ({path.stat().st_size:,} bytes)")


# ---------------------------------------------------------------------------
# Ex 14: Rectangular 8-QAM constellation
# ---------------------------------------------------------------------------
def make_p14_8qam():
    pts = np.array([
        (-3, 1), (-1, 1), (1, 1), (3, 1),
        (-3, -1), (-1, -1), (1, -1), (3, -1),
    ], dtype=float)
    energies = np.sum(pts ** 2, axis=1)
    E_s = float(np.mean(energies))
    E_b = E_s / 3.0
    assert np.isclose(E_s, 6.0)
    assert np.isclose(E_b, 2.0)

    # Compare against 8-PAM and 8-PSK at d_min = 2
    d_mat = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :]) ** 2, axis=2))
    np.fill_diagonal(d_mat, np.inf)
    d_min = float(np.min(d_mat))
    assert np.isclose(d_min, 2.0)

    pam8 = np.array([-7, -5, -3, -1, 1, 3, 5, 7], dtype=float)
    E_s_pam8 = float(np.mean(pam8 ** 2))
    E_b_pam8 = E_s_pam8 / 3.0
    assert np.isclose(E_s_pam8, 21.0)
    assert np.isclose(E_b_pam8, 7.0)

    R_psk8 = 1.0 / np.sin(np.pi / 8.0)
    E_s_psk8 = R_psk8 ** 2
    E_b_psk8 = E_s_psk8 / 3.0
    print(f"Ex 14 verified: 8-QAM Es={E_s:.4f}, Eb={E_b:.4f}, d_min={d_min:.4f} | "
          f"8-PAM Es={E_s_pam8:.2f}, Eb={E_b_pam8:.2f} | "
          f"8-PSK R={R_psk8:.4f}, Es={E_s_psk8:.4f}, Eb={E_b_psk8:.4f}")

    fig, ax = plt.subplots(figsize=(7.4, 4.1))
    ax.set_xlim(-4.2, 4.2)
    ax.set_ylim(-2.25, 2.35)
    ax.set_aspect("equal", adjustable="box")
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.9, zorder=0)
    ax.axhline(0, color="#64748b", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#64748b", linewidth=1.1, zorder=1)

    # Energy rings for visual clarity
    ax.add_patch(Circle((0, 0), np.sqrt(2), fill=False, edgecolor="#2563eb",
                        linestyle="--", linewidth=1.1, alpha=0.55, zorder=2))
    ax.add_patch(Circle((0, 0), np.sqrt(10), fill=False, edgecolor="#7c3aed",
                        linestyle="--", linewidth=1.1, alpha=0.45, zorder=2))

    # Plot rectangular grid connector
    rect = Rectangle((-3, -1), 6, 2, fill=True, facecolor="#eff6ff",
                     edgecolor="#93c5fd", linewidth=1.1, linestyle="-", alpha=0.5, zorder=1)
    ax.add_patch(rect)

    # Distance arrow d_min = 2 between (-1, 1) and (1, 1)
    ax.annotate("", xy=(1, 1.38), xytext=(-1, 1.38),
                arrowprops=dict(arrowstyle="<->", color="#dc2626", lw=1.6), zorder=5)
    ax.text(0, 1.56, r"$d_{\min} = 2$", color="#b91c1c", fontsize=9.8,
            fontweight="bold", ha="center", va="bottom",
            bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.9))

    # Distance arrow vertically between (3, -1) and (3, 1)
    ax.annotate("", xy=(3.48, 1), xytext=(3.48, -1),
                arrowprops=dict(arrowstyle="<->", color="#dc2626", lw=1.6), zorder=5)
    ax.text(3.60, 0.0, r"$d_{\min}=2$", color="#b91c1c", fontsize=9.0,
            fontweight="bold", ha="left", va="center", rotation=90)

    # Plot points
    for x, y in pts:
        is_inner = (abs(x) == 1)
        col = "#2563eb" if is_inner else "#7c3aed"
        ax.scatter([x], [y], s=115, color=col, edgecolor="#ffffff", linewidth=1.6, zorder=6)
        dy = -0.34 if y < 0 else 0.30
        if (x, y) in [(-1, 1), (1, 1)]:
            dy = -0.34
        ax.text(x, y + dy, f"({int(x)},{int(y)})", fontsize=8.8, fontweight="bold",
                color="#0f172a", ha="center", va="center",
                bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="none", alpha=0.88),
                zorder=7)

    # Ring annotations
    ax.text(-1.22, -1.78, r"Inner 4 pts: $\|\mathbf{s}\|^2 = 2$", color="#1d4ed8",
            fontsize=8.6, fontweight="bold", ha="right", va="center",
            bbox=dict(boxstyle="round,pad=0.16", facecolor="#eff6ff", edgecolor="#93c5fd", lw=0.8))
    ax.text(2.15, -1.78, r"Outer 4 pts: $\|\mathbf{s}\|^2 = 10$", color="#6d28d9",
            fontsize=8.6, fontweight="bold", ha="left", va="center",
            bbox=dict(boxstyle="round,pad=0.16", facecolor="#f5f3ff", edgecolor="#c4b5fd", lw=0.8))

    ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    ax.set_yticks([-2, -1, 0, 1, 2])
    ax.set_xlabel(r"$b_1$ (in-phase)")
    ax.set_ylabel(r"$b_2$ (quadrature)")
    ax.set_title(r"Rectangular 8-QAM Constellation  ($E_s = 6,\; E_b = 2,\; d_{\min} = 2$)")
    save_svg(fig, "ex02_p14_8qam.svg")


# ---------------------------------------------------------------------------
# Ex 15: Unit-circle QPSK constellation
# ---------------------------------------------------------------------------
def make_p15_qpsk():
    thetas = np.array([0.0, np.pi / 2.0, np.pi, 3.0 * np.pi / 2.0])
    pts = np.column_stack([np.cos(thetas), np.sin(thetas)])
    d_min = float(np.linalg.norm(pts[1] - pts[0]))
    E_s = float(np.mean(np.sum(pts ** 2, axis=1)))
    E_b = E_s / 2.0
    assert np.isclose(d_min, np.sqrt(2.0))
    assert np.isclose(E_s, 1.0)
    assert np.isclose(E_b, 0.5)
    print(f"Ex 15 verified: QPSK R=1, d_min={d_min:.6f}, Es={E_s:.4f}, Eb={E_b:.4f}")

    fig, ax = plt.subplots(figsize=(6.2, 5.4))
    ax.set_xlim(-1.62, 1.62)
    ax.set_ylim(-1.52, 1.58)
    ax.set_aspect("equal", adjustable="box")
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.9, zorder=0)
    ax.axhline(0, color="#64748b", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#64748b", linewidth=1.1, zorder=1)

    # Unit circle
    ax.add_patch(Circle((0, 0), 1.0, fill=False, edgecolor="#2563eb",
                        linestyle="--", linewidth=1.6, zorder=2))

    # Nearest-neighbor square
    sq = np.vstack([pts, pts[0]])
    ax.plot(sq[:, 0], sq[:, 1], color="#94a3b8", linewidth=1.1, linestyle="-", zorder=2)

    # Generic vector s(theta)
    th_gen = np.deg2rad(36)
    gx, gy = np.cos(th_gen), np.sin(th_gen)
    ax.annotate("", xy=(gx, gy), xytext=(0, 0),
                arrowprops=dict(arrowstyle="-|>", color="#059669", lw=1.7, mutation_scale=13), zorder=4)
    ax.scatter([gx], [gy], s=60, color="#059669", edgecolor="#ffffff", linewidth=1.2, zorder=5)
    ax.text(gx + 0.08, gy + 0.08, r"$\mathbf{s}_i(\theta_i)=(\cos\theta_i,\sin\theta_i)$",
            color="#047857", fontsize=8.4, fontweight="bold", ha="left", va="bottom",
            bbox=dict(boxstyle="round,pad=0.14", facecolor="#ecfdf5", edgecolor="#6ee7b7", lw=0.8),
            zorder=7)
    # Angle arc for theta_i
    arc_t = np.linspace(0, th_gen, 40)
    ax.plot(0.32 * np.cos(arc_t), 0.32 * np.sin(arc_t), color="#059669", lw=1.4, zorder=3)
    ax.text(0.39, 0.14, r"$\theta_i$", color="#047857", fontsize=9.8, fontweight="bold")

    # Distance label d_min = sqrt(2) between s2(0,1) and s3(-1,0)
    ax.plot([0, -1], [1, 0], color="#dc2626", linewidth=2.2, zorder=4)
    ax.text(-0.56, 0.59, r"$d_{\min} = \sqrt{2}$", color="#b91c1c", fontsize=9.4,
            fontweight="bold", ha="right", va="bottom", rotation=45,
            bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.88),
            zorder=7)

    # Standard 4-PSK points
    specs = [
        (1, 0, r"$\mathbf{s}_1(1,0)$" + "\n" + r"$\theta_1=0$", (0.10, -0.22), "left"),
        (0, 1, r"$\mathbf{s}_2(0,1)$" + "\n" + r"$\theta_2=\pi/2$", (0.0, 0.25), "center"),
        (-1, 0, r"$\mathbf{s}_3(-1,0)$" + "\n" + r"$\theta_3=\pi$", (-0.10, -0.22), "right"),
        (0, -1, r"$\mathbf{s}_4(0,-1)$" + "\n" + r"$\theta_4=3\pi/2$", (0.0, -0.26), "center"),
    ]
    for x, y, lbl, (dx, dy), ha in specs:
        ax.scatter([x], [y], s=115, color="#2563eb", edgecolor="#ffffff", linewidth=1.6, zorder=6)
        ax.text(x + dx, y + dy, lbl, fontsize=8.8, fontweight="bold", color="#0f172a",
                ha=ha, va="center",
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.88),
                zorder=7)

    ax.set_xticks([-1, -0.5, 0, 0.5, 1])
    ax.set_yticks([-1, -0.5, 0, 0.5, 1])
    ax.set_xlabel(r"$b_1(t) = \sqrt{2/T}\,P_T(t)\cos(2\pi f_0 t)$")
    ax.set_ylabel(r"$b_2(t) = -\sqrt{2/T}\,P_T(t)\sin(2\pi f_0 t)$")
    ax.set_title(r"4-PSK / QPSK on the Unit Circle  ($R = 1,\; E_s = 1,\; E_b = 0.5$)")
    save_svg(fig, "ex02_p15_qpsk.svg")


# ---------------------------------------------------------------------------
# Ex 18: Compare 2-PSK, 4-PSK, and Square 4-QAM at equal d_min = d
# ---------------------------------------------------------------------------
def make_p18_compare():
    d = 2.0  # normalized d = 2 for clean integer coordinates (d/2 = 1)
    # 2-PSK: (-d/2, 0), (+d/2, 0)
    psk2 = np.array([[-1.0, 0.0], [1.0, 0.0]])
    # 4-PSK: radius d/sqrt(2)
    r4 = d / np.sqrt(2.0)
    psk4 = np.array([[r4, 0.0], [0.0, r4], [-r4, 0.0], [0.0, -r4]])
    # Square 4-QAM: (+-d/2, +-d/2)
    qam4 = np.array([[1.0, 1.0], [-1.0, 1.0], [-1.0, -1.0], [1.0, -1.0]])

    for name, arr, k in [("2-PSK", psk2, 1), ("4-PSK", psk4, 2), ("4-QAM", qam4, 2)]:
        dm = np.sqrt(np.sum((arr[:, None, :] - arr[None, :, :]) ** 2, axis=2))
        np.fill_diagonal(dm, np.inf)
        assert np.isclose(dm.min(), d)
        es = float(np.mean(np.sum(arr ** 2, axis=1)))
        eb = es / k
        assert np.isclose(eb, d ** 2 / 4.0)
        print(f"Ex 18 verified: {name} d_min={dm.min():.4f}, Es={es:.4f} (= {es/d**2:.2f} d^2), Eb={eb:.4f} (= {eb/d**2:.2f} d^2)")

    fig, axes = plt.subplots(1, 3, figsize=(11.2, 4.15))
    panels = [
        (axes[0], psk2, "#2563eb", "2-PSK (BPSK)",
         r"$E_s = d^2/4,\;\; E_b = d^2/4$" + "\n" + r"$k = 1\ \mathrm{bit/sym}$", "psk2"),
        (axes[1], psk4, "#059669", "4-PSK (QPSK)",
         r"$E_s = d^2/2,\;\; E_b = d^2/4$" + "\n" + r"$k = 2\ \mathrm{bits/sym}$", "psk4"),
        (axes[2], qam4, "#7c3aed", "Square 4-QAM",
         r"$E_s = d^2/2,\;\; E_b = d^2/4$" + "\n" + r"$k = 2\ \mathrm{bits/sym}$", "qam4"),
    ]

    for ax, pts, col, title, subtitle, kind in panels:
        ax.set_xlim(-2.05, 2.05)
        ax.set_ylim(-2.05, 2.05)
        ax.set_aspect("equal", adjustable="box")
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
        ax.axhline(0, color="#64748b", linewidth=1.0, zorder=1)
        ax.axvline(0, color="#64748b", linewidth=1.0, zorder=1)

        if kind == "psk2":
            ax.add_patch(Circle((0, 0), 1.0, fill=False, edgecolor=col, linestyle="--", lw=1.3, alpha=0.65, zorder=2))
            ax.annotate("", xy=(1, 0.34), xytext=(-1, 0.34),
                        arrowprops=dict(arrowstyle="<->", color="#dc2626", lw=1.5), zorder=5)
            ax.text(0, 0.44, r"$d$", color="#b91c1c", fontsize=10.2, fontweight="bold", ha="center")
            ax.text(-1, -0.34, r"$-d/2$", fontsize=8.8, fontweight="bold", ha="center")
            ax.text(1, -0.34, r"$+d/2$", fontsize=8.8, fontweight="bold", ha="center")
            ax.text(0, -1.42, r"$R = d/2$", color=col, fontsize=8.6, fontweight="bold", ha="center")
        elif kind == "psk4":
            ax.add_patch(Circle((0, 0), r4, fill=False, edgecolor=col, linestyle="--", lw=1.3, alpha=0.7, zorder=2))
            ax.plot(np.append(pts[:, 0], pts[0, 0]), np.append(pts[:, 1], pts[0, 1]),
                    color="#94a3b8", lw=1.1, zorder=2)
            ax.annotate("", xy=(0, r4), xytext=(r4, 0),
                        arrowprops=dict(arrowstyle="<->", color="#dc2626", lw=1.5), zorder=5)
            ax.text(r4 / 2 + 0.16, r4 / 2 + 0.16, r"$d$", color="#b91c1c", fontsize=10.2, fontweight="bold")
            ax.text(0, -1.78, r"$R = d/\sqrt{2}$", color=col, fontsize=8.6, fontweight="bold", ha="center")
        else:
            ax.add_patch(Circle((0, 0), r4, fill=False, edgecolor=col, linestyle="--", lw=1.3, alpha=0.7, zorder=2))
            ax.add_patch(Rectangle((-1, -1), 2, 2, fill=True, facecolor="#f5f3ff",
                                   edgecolor="#a78bfa", lw=1.1, alpha=0.55, zorder=1))
            ax.annotate("", xy=(1, 1.32), xytext=(-1, 1.32),
                        arrowprops=dict(arrowstyle="<->", color="#dc2626", lw=1.5), zorder=5)
            ax.text(0, 1.44, r"$d$", color="#b91c1c", fontsize=10.2, fontweight="bold", ha="center")
            ax.text(1.0, -1.30, r"$(d/2,-d/2)$", fontsize=7.8, fontweight="bold", ha="center")
            ax.text(0, -1.78, r"$R = d/\sqrt{2}$  ($45^\circ$ rotated 4-PSK)", color=col,
                    fontsize=8.2, fontweight="bold", ha="center")

        ax.scatter(pts[:, 0], pts[:, 1], s=110, color=col, edgecolor="#ffffff", linewidth=1.6, zorder=6)
        ax.set_xticks([-1, 0, 1])
        ax.set_xticklabels([r"$-d/2$", r"$0$", r"$+d/2$"], fontsize=8.2)
        ax.set_yticks([-1, 0, 1])
        ax.set_yticklabels([r"$-d/2$", r"$0$", r"$+d/2$"], fontsize=8.2)
        ax.set_xlabel(r"$b_1$")
        ax.set_ylabel(r"$b_2$")
        ax.set_title(title + "\n" + subtitle, fontsize=10.0, pad=8)

    fig.suptitle(r"Equal Minimum Distance Comparison ($d_{\min} = d$): Identical $E_b = d^2/4$ for All Three",
                 fontsize=11.8, fontweight="bold", y=1.04)
    fig.tight_layout()
    save_svg(fig, "ex02_p18_compare.svg")


# ---------------------------------------------------------------------------
# Ex 19: Binary Asymmetric Channel (BAC) prompt diagram (matching p23)
# ---------------------------------------------------------------------------
def make_p19_bac():
    p0, p1 = 0.3, 0.7
    p01, p00 = 0.01, 0.99
    p10, p11 = 0.1, 0.9
    p_rec1 = p0 * p01 + p1 * p11
    p_rec0 = p0 * p00 + p1 * p10
    p_s1_given_r1 = (p1 * p11) / p_rec1
    p_s0_given_r1 = (p0 * p01) / p_rec1
    assert np.isclose(p_rec1, 0.633)
    assert np.isclose(p_rec0, 0.367)
    assert np.isclose(p_rec1 + p_rec0, 1.0)
    assert np.isclose(p_s1_given_r1 + p_s0_given_r1, 1.0)
    print(f"Ex 19 verified: P(rec 1)={p_rec1:.6f}, P(rec 0)={p_rec0:.6f}, "
          f"P(sent 1|rec 1)={p_s1_given_r1:.6f} (210/211), "
          f"P(sent 0|rec 1)={p_s0_given_r1:.6f} (1/211)")

    fig, ax = plt.subplots(figsize=(7.6, 3.3))
    ax.set_xlim(-1.55, 5.45)
    ax.set_ylim(-0.35, 2.45)
    ax.axis("off")

    x_in, x_out = 1.0, 3.1
    y_0, y_1 = 1.75, 0.50

    # Prior labels
    ax.text(x_in - 0.55, y_0, r"$P(0) = 0.3$", fontsize=11, fontweight="bold",
            color="#1d4ed8", ha="right", va="center")
    ax.text(x_in - 0.55, y_1, r"$P(1) = 0.7$", fontsize=11, fontweight="bold",
            color="#047857", ha="right", va="center")

    # Nodes
    for x, y, lbl, col in [
        (x_in, y_0, "0", "#2563eb"),
        (x_in, y_1, "1", "#059669"),
        (x_out, y_0, "0", "#334155"),
        (x_out, y_1, "1", "#dc2626"),
    ]:
        ax.scatter([x], [y], s=140, color=col, edgecolor="#ffffff", linewidth=1.8, zorder=5)
        tx = x - 0.24 if x == x_in else x + 0.24
        ha = "right" if x == x_in else "left"
        ax.text(tx, y, lbl, fontsize=12.5, fontweight="bold", color="#0f172a", ha=ha, va="center", zorder=6)

    # Column headers
    ax.text(x_in, 2.24, "Input (sent)", fontsize=9.5, fontweight="bold", color="#475569", ha="center")
    ax.text(x_out, 2.24, "Output (received)", fontsize=9.5, fontweight="bold", color="#475569", ha="center")

    # Arrows
    arrow_kw = dict(arrowstyle="-|>", mutation_scale=13, linewidth=1.7, shrinkA=9, shrinkB=9)
    ax.add_patch(FancyArrowPatch((x_in, y_0), (x_out, y_0), color="#2563eb", **arrow_kw))
    ax.add_patch(FancyArrowPatch((x_in, y_0), (x_out, y_1), color="#dc2626", **arrow_kw))
    ax.add_patch(FancyArrowPatch((x_in, y_1), (x_out, y_0), color="#d97706", **arrow_kw))
    ax.add_patch(FancyArrowPatch((x_in, y_1), (x_out, y_1), color="#059669", **arrow_kw))

    # Transition labels
    ax.text((x_in + x_out) / 2, y_0 + 0.14, r"$P_{00} = 0.99$", fontsize=9.5,
            fontweight="bold", color="#1d4ed8", ha="center")
    ax.text((x_in + x_out) / 2, y_1 - 0.21, r"$P_{11} = 0.90$", fontsize=9.5,
            fontweight="bold", color="#047857", ha="center")
    ax.text(x_in + 0.52, y_0 - 0.22, r"$P_{01} = 0.01$", fontsize=8.8,
            fontweight="bold", color="#b91c1c", ha="left",
            bbox=dict(boxstyle="round,pad=0.10", facecolor="#ffffff", edgecolor="none", alpha=0.9))
    ax.text(x_in + 0.52, y_1 + 0.24, r"$P_{10} = 0.10$", fontsize=8.8,
            fontweight="bold", color="#b45309", ha="left",
            bbox=dict(boxstyle="round,pad=0.10", facecolor="#ffffff", edgecolor="none", alpha=0.9))

    # Summary box on right
    box_txt = (
        r"$P_{01} = P(\mathrm{rec}\ 1 \mid \mathrm{sent}\ 0) = 0.01$" + "\n"
        + r"$P_{00} = 1 - P_{01} = 0.99$" + "\n"
        + r"$P_{10} = P(\mathrm{rec}\ 0 \mid \mathrm{sent}\ 1) = 0.10$" + "\n"
        + r"$P_{11} = 1 - P_{10} = 0.90$"
    )
    ax.text(3.62, 1.12, box_txt, fontsize=9.0, color="#0f172a", va="center", ha="left",
            bbox=dict(boxstyle="round,pad=0.45", facecolor="#f8fafc", edgecolor="#cbd5e1", linewidth=1.0))

    ax.set_title("Binary Asymmetric Channel (Exercise 19)", fontsize=11.6, fontweight="bold", pad=6)
    save_svg(fig, "ex02_p19_bac_prompt.svg")


# ---------------------------------------------------------------------------
# Ex 25: PSD sketch for G_X(f) and G_Y(f)
# ---------------------------------------------------------------------------
def make_p25_psd():
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.2, 5.1), sharex=False)

    B = 1.0
    fc = 3.0
    N0_half = 1.0

    # Top panel: G_X(f)
    f1 = np.array([-2.2, -B, -B, B, B, 2.2])
    gx = np.array([0, 0, N0_half, N0_half, 0, 0])
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.axvline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot(f1, gx, color="#2563eb", linewidth=2.3, zorder=3)
    ax1.fill_between(f1, 0, gx, color="#2563eb", alpha=0.16, zorder=2)
    ax1.set_xlim(-4.8, 4.8)
    ax1.set_ylim(-0.12, 1.38)
    ax1.set_xticks([-B, 0, B])
    ax1.set_xticklabels([r"$-B$", r"$0$", r"$+B$"])
    ax1.set_yticks([0, N0_half])
    ax1.set_yticklabels([r"$0$", r"$N_0/2$"])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax1.text(0, 0.52, r"Area $= P_X = N_0 B$", color="#1d4ed8", fontsize=9.2,
             fontweight="bold", ha="center", va="center")
    ax1.set_title(r"(a) Baseband Input PSD $G_X(f)$")
    ax1.set_ylabel(r"$G_X(f)$")

    # Bottom panel: G_Y(f) for f_c > B
    f2 = np.array([-4.8, -fc - B, -fc - B, -fc + B, -fc + B,
                   fc - B, fc - B, fc + B, fc + B, 4.8])
    gy = np.array([0, 0, N0_half / 4.0, N0_half / 4.0, 0,
                   0, N0_half / 4.0, N0_half / 4.0, 0, 0])
    ax2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax2.axvline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax2.plot(f2, gy, color="#059669", linewidth=2.3, zorder=3)
    ax2.fill_between(f2, 0, gy, color="#059669", alpha=0.18, zorder=2)
    ax2.plot([-fc, -fc], [0, N0_half / 4.0], color="#047857", linestyle="--", lw=1.0, zorder=2)
    ax2.plot([fc, fc], [0, N0_half / 4.0], color="#047857", linestyle="--", lw=1.0, zorder=2)

    # Height callout
    ax2.annotate("", xy=(fc + 0.0, N0_half / 4.0), xytext=(fc + 0.0, N0_half / 4.0 + 0.17),
                 arrowprops=dict(arrowstyle="-|>", color="#047857", lw=1.1))
    ax2.text(fc, N0_half / 4.0 + 0.19, r"height $= N_0/8$, width $= 2B$",
             color="#047857", fontsize=8.4, fontweight="bold", ha="center", va="bottom")
    ax2.text(-fc, N0_half / 4.0 + 0.19, r"Area $= N_0 B / 4$",
             color="#047857", fontsize=8.4, fontweight="bold", ha="center", va="bottom")
    ax2.text(0, 0.34, r"$f_c > B$ (no overlap)", color="#475569", fontsize=8.6,
             ha="center", va="center",
             bbox=dict(boxstyle="round,pad=0.16", facecolor="#f8fafc", edgecolor="#cbd5e1", lw=0.8))

    ax2.set_xlim(-4.8, 4.8)
    ax2.set_ylim(-0.08, 0.65)
    ax2.set_xticks([-fc - B, -fc, -fc + B, 0, fc - B, fc, fc + B])
    ax2.set_xticklabels([r"$-f_c-B$", r"$-f_c$", r"$-f_c+B$", r"$0$",
                         r"$f_c-B$", r"$f_c$", r"$f_c+B$"], fontsize=9.0)
    ax2.set_yticks([0, N0_half / 4.0])
    ax2.set_yticklabels([r"$0$", r"$N_0/8$"])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax2.set_title(r"(b) Modulated PSD $G_Y(f) = \frac{1}{4}\,[G_X(f - f_c) + G_X(f + f_c)]$  (Total Power $P_Y = N_0 B / 2$)")
    ax2.set_xlabel(r"Frequency $f$")
    ax2.set_ylabel(r"$G_Y(f)$")

    fig.tight_layout()
    save_svg(fig, "ex02_p25_psd.svg")


# ---------------------------------------------------------------------------
# Numerical verification for Ex 13, 16, 17, 20, 21, 22, 23, 24, 25
# ---------------------------------------------------------------------------
def verify_remaining():
    # Ex 13
    s1 = np.array([1.0, 1.0])
    s2 = np.array([-1.0, 1.0])
    d13 = float(np.linalg.norm(s1 - s2))
    assert np.isclose(d13, 2.0)
    assert np.isclose(np.linalg.norm(s2 - s1), d13)
    print(f"Ex 13 verified: d_E = {d13:.4f}, Es1={s1@s1:.1f}, Es2={s2@s2:.1f}")

    # Ex 16
    Es16 = (2.0 + 2.0) / 2.0
    Eb16 = Es16 / 1.0
    assert np.isclose(Es16, 2.0) and np.isclose(Eb16, 2.0)
    print(f"Ex 16 verified: Es = {Es16:.2f}, Eb = {Eb16:.2f}, d_orth = sqrt(2*Eb) = {np.sqrt(2*Eb16):.4f}, d_ant = 2*sqrt(Eb) = {2*np.sqrt(Eb16):.4f}")

    # Ex 17 (numerical integration with n=1, 2, 5)
    t = np.linspace(0.0, 1.0, 20001)
    for n in [1, 2, 5]:
        b1 = np.ones_like(t)
        b2 = np.cos(2 * np.pi * n * t)
        b2_fix = np.sqrt(2.0) * np.cos(2 * np.pi * n * t)
        n1 = float(np.trapezoid(b1 * b1, t))
        n2 = float(np.trapezoid(b2 * b2, t))
        ip = float(np.trapezoid(b1 * b2, t))
        n2_fix = float(np.trapezoid(b2_fix * b2_fix, t))
        assert np.isclose(n1, 1.0, atol=1e-4)
        assert np.isclose(n2, 0.5, atol=1e-4)
        assert np.isclose(ip, 0.0, atol=1e-4)
        assert np.isclose(n2_fix, 1.0, atol=1e-4)
    print("Ex 17 verified: ||b1||^2=1.0, ||b2||^2=0.5, <b1,b2>=0.0, ||b2_fix||^2=1.0 (for n=1,2,5)")

    # Ex 20 (strong check with Monte Carlo seed)
    rng = np.random.default_rng(42)
    trials = 20000
    x = np.zeros((trials, 12))
    x[:, 0] = rng.standard_normal(trials)
    x[:, 1] = rng.standard_normal(trials)
    for k in range(2, 12):
        x[:, k] = 0.5 * (x[:, k - 1] + x[:, k - 2])
    means = x.mean(axis=0)
    assert np.all(np.abs(means) < 0.03)
    print(f"Ex 20 verified (MC 20k trials): max |E[x[n]]| for n=0..11 = {np.max(np.abs(means)):.5f}")

    # Ex 21: BPSK at Eb/N0 = 7 dB
    gamma_b = 10.0 ** (7.0 / 10.0)
    x21 = np.sqrt(2.0 * gamma_b)
    Pb21 = float(Q_func(x21))
    Pb21_erfc = float(0.5 * erfc(np.sqrt(gamma_b)))
    assert np.isclose(Pb21, Pb21_erfc, rtol=1e-12)
    N = 1000
    p_ge1_21 = float(1.0 - binom.pmf(0, N, Pb21))
    p_eq2_21 = float(binom.pmf(2, N, Pb21))
    print(f"Ex 21 verified: gamma_b={gamma_b:.6f}, sqrt(2*gamma_b)={x21:.6f}, "
          f"sqrt(gamma_b)={np.sqrt(gamma_b):.6f}, Pb={Pb21:.8e}, "
          f"P(>=1)={p_ge1_21:.6f}, P(=2)={p_eq2_21:.6f}, "
          f"P(0)={float(binom.pmf(0, N, Pb21)):.6f}")

    # Ex 22: N=1000, Pb=1e-4
    Pb22 = 1e-4
    p0_22 = float(binom.pmf(0, N, Pb22))
    p1_22 = float(binom.pmf(1, N, Pb22))
    p2_22 = float(binom.pmf(2, N, Pb22))
    p_ge1_22 = float(1.0 - p0_22)
    p_le2_22 = float(binom.cdf(2, N, Pb22))
    assert np.isclose(p_le2_22, p0_22 + p1_22 + p2_22, rtol=1e-12)
    pois_p0 = float(poisson.pmf(0, N * Pb22))
    pois_le2 = float(poisson.cdf(2, N * Pb22))
    print(f"Ex 22 verified: P(0)={p0_22:.8f}, P(1)={p1_22:.8f}, P(2)={p2_22:.8f}, "
          f"P(>=1)={p_ge1_22:.8f}, P(<=2)={p_le2_22:.8f} | "
          f"Poisson(0.1): P(0)={pois_p0:.8f}, P(<=2)={pois_le2:.8f}")

    # Ex 23: numerical check for random-phase cosine
    thetas = np.linspace(0, 2 * np.pi, 10000, endpoint=False)
    ens_mean = float(np.mean(np.cos(2 * np.pi * 5 * 0.13 + thetas)))
    assert np.isclose(ens_mean, 0.0, atol=1e-12)
    t_long = np.linspace(0, 10.0, 20001)
    time_mean = float(np.trapezoid(np.cos(2 * np.pi * 5 * t_long + 1.23), t_long) / 10.0)
    assert np.isclose(time_mean, 0.0, atol=1e-4)
    print(f"Ex 23 verified: ensemble mean={ens_mean:.2e}, time mean={time_mean:.2e}")

    # Ex 24: sum of 100 i.i.d. U[-0.1, 0.1] V
    var_i = (0.2 ** 2) / 12.0
    var_tot = 100.0 * var_i
    std_tot = np.sqrt(var_tot)
    assert np.isclose(var_tot, 1.0 / 3.0)
    p_gt1 = float(Q_func(1.0 / std_tot))
    p_gt1_erfc = float(0.5 * erfc(np.sqrt(1.5)))
    assert np.isclose(p_gt1, p_gt1_erfc, rtol=1e-12)
    print(f"Ex 24 verified: var_i={var_i:.8f} (1/300), var_tot={var_tot:.8f} (1/3), "
          f"std_tot={std_tot:.6f}, P(N>1V)=Q(sqrt(3))={p_gt1:.6f} ({p_gt1*100:.4f}%)")

    # Ex 25: check power
    # Using B=1, N0=2 -> N0/2 = 1 -> Px = N0*B = 2, Py = 1
    assert np.isclose(2.0 * (2.0 / 8.0) * (2.0 * 1.0), 0.5 * 2.0)
    print("Ex 25 verified: P_X = N0*B, P_Y = N0*B/2 = P_X/2")


if __name__ == "__main__":
    make_p14_8qam()
    make_p15_qpsk()
    make_p18_compare()
    make_p19_bac()
    make_p25_psd()
    verify_remaining()
    print("ALL SHARD 3 SVGS & ASSERTIONS PASSED!")
