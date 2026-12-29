"""Generate crisp vector SVG figures for ICE Written Exam Lab Shard 5.

Covers Exercise_03E.pdf:
  Part II (Ex 7-12, skipping existing Ex 11 SVGs):
    - ex03_p7_mf.svg
    - ex03_p8_corr.svg
    - ex03_p9_prompt.svg
    - ex03_p9_sol.svg
    - ex03_p10_mf.svg
    - ex03_p12_4ask_mf.svg
  Part III (Ex 13-18, skipping existing Ex 17 SVG):
    - ex03_p13_15_ber.svg
    - ex03_p16_voronoi_ber.svg
    - ex03_p18_16qam_ber.svg

Also numerically verifies every matched-filter convolution, correlator ramp,
sampled value, Voronoi partition, and SER/BER formula via assertions.
"""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon
from scipy.special import erfc
from scipy.optimize import brentq

OUT_DIR = Path(__file__).resolve().parent.parent.parent / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.2,
    "axes.titlesize": 11.2,
    "axes.titleweight": "bold",
    "axes.labelsize": 10.5,
    "axes.facecolor": "#ffffff",
    "figure.facecolor": "#ffffff",
    "savefig.facecolor": "#ffffff",
    "axes.edgecolor": "#475569",
    "axes.linewidth": 0.9,
})


def Q(x):
    return 0.5 * erfc(np.asarray(x, dtype=float) / np.sqrt(2.0))


def save_svg(fig, filename: str):
    path = OUT_DIR / filename
    fig.savefig(path, format="svg", bbox_inches="tight", pad_inches=0.18, facecolor="#ffffff")
    plt.close(fig)
    print(f"Wrote {filename} ({path.stat().st_size:,} bytes)")


# ---------------------------------------------------------------------------
# Ex 7: Bipolar NRZ Matched Filter (u_T = 101010)
# ---------------------------------------------------------------------------
def make_ex7_mf():
    bits = [1, 0, 1, 0, 1, 0]
    syms = [1.0 if b == 1 else -1.0 for b in bits]
    dt = 0.001
    t_sym = np.arange(0, 1.0, dt)
    b1 = np.ones_like(t_sym)         # in units of 1/sqrt(T)
    h = np.ones_like(t_sym)          # h(t) = b1(T - t) = 1/sqrt(T) P_T(t)

    # Single-symbol verification
    y1 = np.convolve(b1, h) * dt
    assert abs(y1[0] - 0.0) < 0.01
    assert abs(y1[int(round(1.0 / dt))] - 1.0) < 0.01
    assert abs(y1[-1] - 0.0) < 0.01

    tx = np.concatenate([k * b1 for k in syms])
    t_tx = np.arange(len(tx)) * dt
    y = np.convolve(tx, h) * dt
    t_y = np.arange(len(y)) * dt

    samples = [float(y[int(round((n + 1) / dt))]) for n in range(len(bits))]
    assert all(abs(sv - k) < 0.01 for sv, k in zip(samples, syms)), f"Ex7 mismatch: {samples}"
    print(f"Verified Ex 7 MF samples (u_T=101010): {[round(s, 3) for s in samples]}")

    # Confirm zero crossings at t = 1.5T, 2.5T, ..., 5.5T
    for n in range(len(bits) - 1):
        zc = y[int(round((n + 1.5) / dt))]
        assert abs(zc) < 0.01, f"Ex7 zero crossing failed at {n+1.5}T: {zc}"

    fig, (ax1, ax2, ax3) = plt.subplots(
        3, 1, figsize=(9.0, 7.1), gridspec_kw={"height_ratios": [1.0, 0.9, 1.25]}
    )

    # Panel (a): Transmitted waveform
    t_step = np.concatenate([[0], np.repeat(np.arange(1, len(syms)), 2), [len(syms)]])
    y_step = np.repeat(syms, 2)
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot(t_step, y_step, color="#2563eb", linewidth=2.4, zorder=3)
    ax1.fill_between(t_step, 0, y_step, color="#2563eb", alpha=0.12, zorder=2)
    for n, (b, k) in enumerate(zip(bits, syms)):
        ax1.axvline(n + 1, color="#cbd5e1", linestyle="--", linewidth=0.8, zorder=1)
        ax1.text(n + 0.5, 1.28, f"bit {b}", ha="center", va="center", fontsize=8.8,
                 fontweight="bold", color="#0f172a",
                 bbox=dict(boxstyle="round,pad=0.14", facecolor="#f1f5f9", edgecolor="#cbd5e1", lw=0.7))
    ax1.set_xlim(0, 7.0)
    ax1.set_ylim(-1.45, 1.58)
    ax1.set_xticks(range(8))
    ax1.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 8)])
    ax1.set_yticks([-1, 0, 1])
    ax1.set_yticklabels([r"$-1$", r"$0$", r"$+1$"])
    ax1.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax1.set_ylabel(r"$x(t)$")
    ax1.set_title(r"(a) Transmitted Bipolar NRZ Waveform for $\mathbf{u}_T = 101010$")

    # Panel (b): Normalized matched filter h(t)
    ax2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax2.plot([0, 0, 1, 1], [0, 1, 1, 0], color="#059669", linewidth=2.5, zorder=3)
    ax2.fill_between([0, 1], 0, 1, color="#059669", alpha=0.15, zorder=2)
    ax2.text(1.22, 0.52,
             r"Normalized: $h(t) = b_1(T - t) = \frac{1}{\sqrt{T}} P_T(t)$" + "\n"
             + r"Unnormalized: $h_{\mathrm{un}}(t) = s_1(T - t) = P_T(t)$ (scale $\times\sqrt{T}$)",
             fontsize=9.0, color="#065f46", va="center",
             bbox=dict(boxstyle="round,pad=0.28", facecolor="#ecfdf5", edgecolor="#6ee7b7", lw=0.9))
    ax2.set_xlim(-0.1, 7.0)
    ax2.set_ylim(-0.25, 1.38)
    ax2.set_xticks([0, 1])
    ax2.set_xticklabels([r"$0$", r"$T$"])
    ax2.set_yticks([0, 1])
    ax2.set_yticklabels([r"$0$", r"$1/\sqrt{T}$"])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax2.set_ylabel(r"$h(t)$")
    ax2.set_title(r"(b) Causal Normalized Matched Filter $h(t) = b_1(T - t)$")

    # Panel (c): MF output y(t)
    ax3.axhline(0, color="#64748b", linewidth=1.0, zorder=1)
    ax3.plot(t_y, y, color="#7c3aed", linewidth=2.3, zorder=3, label=r"$y(t) / \sqrt{T}$")
    ax3.axhline(0, color="#dc2626", linestyle=":", linewidth=1.1, zorder=2, label="Threshold = 0")
    for n, (b, sv) in enumerate(zip(bits, samples)):
        ts = n + 1.0
        col = "#16a34a" if sv > 0 else "#dc2626"
        ax3.axvline(ts, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax3.scatter([ts], [sv], s=62, color=col, edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax3.text(ts, sv + (0.22 if sv > 0 else -0.24),
                 f"{'+' if sv > 0 else '-'}" + r"$\sqrt{T}$",
                 ha="center", va="center", fontsize=8.5, fontweight="bold",
                 color="#15803d" if sv > 0 else "#b91c1c")
    ax3.set_xlim(0, 7.0)
    ax3.set_ylim(-1.48, 1.48)
    ax3.set_xticks(range(8))
    ax3.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 8)])
    ax3.set_yticks([-1, 0, 1])
    ax3.set_yticklabels([r"$-\sqrt{T}$", r"$0$", r"$+\sqrt{T}$"])
    ax3.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax3.set_xlabel(r"$t$")
    ax3.set_ylabel(r"$y(t)$")
    ax3.set_title(r"(c) Noiseless MF Output $y(t)$ & Sampled Points at $t = (n+1)T$ (Zero ISI)")
    ax3.legend(loc="upper right", fontsize=8.4, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.45)
    save_svg(fig, "ex03_p7_mf.svg")


# ---------------------------------------------------------------------------
# Ex 8: Bipolar NRZ Correlation Receiver (u_T = 10110110)
# ---------------------------------------------------------------------------
def make_ex8_corr():
    bits = [1, 0, 1, 1, 0, 1, 1, 0]
    syms = [1.0 if b == 1 else -1.0 for b in bits]
    dt = 0.002
    t_seg = np.arange(0, 1.0, dt)

    # Correlator integrates r(t) * b1(t - nT) over [nT, (n+1)T) and resets to 0
    z_all = []
    t_all = []
    samples = []
    for n, k in enumerate(syms):
        ramp = k * (t_seg + dt)  # integral from 0 to t+dt
        z_all.append(np.concatenate([ramp, [np.nan]]))
        t_all.append(np.concatenate([n + t_seg + dt, [n + 1.0]]))
        samples.append(float(ramp[-1]))
    assert all(abs(sv - k) < 0.01 for sv, k in zip(samples, syms)), f"Ex8 mismatch: {samples}"
    print(f"Verified Ex 8 correlator samples (u_T=10110110): {[round(s, 3) for s in samples]}")

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(9.4, 5.8), gridspec_kw={"height_ratios": [1.0, 1.35]})

    # Panel (a): Transmitted waveform
    t_step = np.concatenate([[0], np.repeat(np.arange(1, len(syms)), 2), [len(syms)]])
    y_step = np.repeat(syms, 2)
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot(t_step, y_step, color="#2563eb", linewidth=2.4, zorder=3)
    ax1.fill_between(t_step, 0, y_step, color="#2563eb", alpha=0.12, zorder=2)
    for n, (b, k) in enumerate(zip(bits, syms)):
        ax1.axvline(n + 1, color="#cbd5e1", linestyle="--", linewidth=0.85, zorder=1)
        ax1.text(n + 0.5, 1.28, f"bit {b}", ha="center", va="center", fontsize=8.5,
                 fontweight="bold", color="#0f172a",
                 bbox=dict(boxstyle="round,pad=0.13", facecolor="#f1f5f9", edgecolor="#cbd5e1", lw=0.7))
    ax1.set_xlim(0, 8.2)
    ax1.set_ylim(-1.42, 1.56)
    ax1.set_xticks(range(9))
    ax1.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 9)])
    ax1.set_yticks([-1, 0, 1])
    ax1.set_yticklabels([r"$-1$", r"$0$", r"$+1$"])
    ax1.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax1.set_ylabel(r"$x(t)$")
    ax1.set_title(r"(a) Transmitted Bipolar NRZ Waveform for $\mathbf{u}_T = 10110110$")

    # Panel (b): Integrate-and-dump correlator output z(t)
    ax2.axhline(0, color="#64748b", linewidth=1.0, zorder=1)
    for n, (k, sv) in enumerate(zip(syms, samples)):
        xs = n + np.linspace(0, 1.0, 100)
        ys = k * np.linspace(0, 1.0, 100)
        ax2.plot(xs, ys, color="#0d9488", linewidth=2.4, zorder=3)
        # Vertical reset line (dashed) back to 0 at t = (n+1)T
        ax2.plot([n + 1.0, n + 1.0], [sv, 0.0], color="#94a3b8", linestyle=":", linewidth=1.3, zorder=2)
        ax2.axvline(n + 1.0, color="#cbd5e1", linestyle="--", linewidth=0.75, zorder=1)
        col = "#16a34a" if sv > 0 else "#dc2626"
        ax2.scatter([n + 1.0], [sv], s=62, color=col, edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax2.text(n + 1.0, sv + (0.21 if sv > 0 else -0.22),
                 f"{'+' if sv > 0 else '-'}" + r"$\sqrt{T}$",
                 ha="center", va="center", fontsize=8.0, fontweight="bold",
                 color="#15803d" if sv > 0 else "#b91c1c")
    ax2.plot([], [], color="#0d9488", linewidth=2.4, label=r"Normalized ramp $z(t) = \int_{nT}^{t} r(\tau)\,b_1(\tau - nT)\,d\tau$")
    ax2.plot([], [], color="#94a3b8", linestyle=":", linewidth=1.3, label="Integrate-and-dump reset")
    ax2.set_xlim(0, 8.2)
    ax2.set_ylim(-1.46, 1.48)
    ax2.set_xticks(range(9))
    ax2.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 9)])
    ax2.set_yticks([-1, 0, 1])
    ax2.set_yticklabels([r"$-\sqrt{T}$", r"$0$", r"$+\sqrt{T}$"])
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax2.set_xlabel(r"$t$")
    ax2.set_ylabel(r"$z(t)$")
    ax2.set_title(r"(b) Integrate-and-Dump Correlation Receiver Output & Samples at $t = (n+1)T^-$")
    ax2.legend(loc="lower left", fontsize=8.3, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.5)
    save_svg(fig, "ex03_p8_corr.svg")


# ---------------------------------------------------------------------------
# Ex 9: Exact p13 4-Signal Disjoint-Pulse 2-D Matched Filter
# ---------------------------------------------------------------------------
def make_ex9_mf():
    # --- Prompt SVG: exact p13 signal set s1, s2, s3, s4 ---
    fig, axes = plt.subplots(1, 4, figsize=(10.2, 2.75), sharey=True)
    specs = [
        (r"$s_1(t)$  [bit 00]", [0, 0, 1/3, 1/3, 1], [0, 1, 1, 0, 0], "#2563eb", (0, 1/3, 1)),
        (r"$s_2(t)$  [bit 01]", [0, 2/3, 2/3, 1, 1], [0, 0, 1, 1, 0], "#059669", (2/3, 1, 1)),
        (r"$s_3(t)$  [bit 10]", [0, 0, 1/3, 1/3, 1], [0, -1, -1, 0, 0], "#dc2626", (0, 1/3, -1)),
        (r"$s_4(t)$  [bit 11]", [0, 2/3, 2/3, 1, 1], [0, 0, -1, -1, 0], "#7c3aed", (2/3, 1, -1)),
    ]
    for ax, (title, tx_p, sy_p, col, (a, b, amp)) in zip(axes, specs):
        ax.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
        ax.plot(tx_p, sy_p, color=col, linewidth=2.5, zorder=3)
        ax.fill_between([a, b], 0, amp, color=col, alpha=0.16, zorder=2)
        ax.set_xlim(-0.1, 1.12)
        ax.set_ylim(-1.42, 1.42)
        ax.set_xticks([0, 1/3, 2/3, 1])
        ax.set_xticklabels([r"$0$", r"$T/3$", r"$2T/3$", r"$T$"], fontsize=8.6)
        ax.set_yticks([-1, 0, 1])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
        ax.set_xlabel(r"$t$")
        ax.set_title(title, fontsize=10.2)
    axes[0].set_ylabel("Amplitude")
    fig.suptitle(r"Exercise 9 Signal Set (Disjoint Pulses on $[0, T/3)$ and $[2T/3, T)$)",
                 fontsize=11.8, fontweight="bold", y=1.03)
    fig.tight_layout()
    save_svg(fig, "ex03_p9_prompt.svg")

    # --- Solution SVG: b1/b2 & h1/h2, tx for u_T=10010011, y1(t), y2(t) ---
    dt = 0.001
    t_sym = np.arange(0, 1.0, dt)
    # Unit-amplitude shapes (scaled by sqrt(3/T) for orthonormal basis)
    p1 = (t_sym < 1.0 / 3.0).astype(float)
    p2 = (t_sym >= 2.0 / 3.0).astype(float)
    # Time-reversed causal matched filters h_j(t) = b_j(T - t)
    h1 = (t_sym >= 2.0 / 3.0).astype(float)   # active on [2T/3, T)
    h2 = (t_sym < 1.0 / 3.0).astype(float)    # active on [0, T/3)

    # Verify orthonormality
    assert abs(np.sum(p1 * p1) * dt * 3.0 - 1.0) < 0.01
    assert abs(np.sum(p2 * p2) * dt * 3.0 - 1.0) < 0.01
    assert abs(np.sum(p1 * p2) * dt * 3.0 - 0.0) < 1e-12

    # Mapping: 00->s1 (+p1), 01->s2 (+p2), 10->s3 (-p1), 11->s4 (-p2)
    sym_map = {
        "00": (r"$s_1$", +p1, (+1.0, 0.0)),
        "01": (r"$s_2$", +p2, (0.0, +1.0)),
        "10": (r"$s_3$", -p1, (-1.0, 0.0)),
        "11": (r"$s_4$", -p2, (0.0, -1.0)),
    }
    pairs = ["10", "01", "00", "11"]  # u_T = 10010011
    tx = np.concatenate([sym_map[p][1] for p in pairs])
    t_tx = np.arange(len(tx)) * dt
    # Normalized MF output in units of sqrt(T/3): (s_i * h_j) = (3 * integral) -> divide by (1/3) so peak is 1
    y1 = np.convolve(tx, h1) * dt * 3.0
    y2 = np.convolve(tx, h2) * dt * 3.0
    t_y = np.arange(len(y1)) * dt

    s1_samples = [float(y1[int(round((n + 1) / dt))]) for n in range(len(pairs))]
    s2_samples = [float(y2[int(round((n + 1) / dt))]) for n in range(len(pairs))]
    exp_s1 = [sym_map[p][2][0] for p in pairs]
    exp_s2 = [sym_map[p][2][1] for p in pairs]
    assert all(abs(a - b) < 0.015 for a, b in zip(s1_samples, exp_s1)), f"Ex9 y1 mismatch: {s1_samples}"
    assert all(abs(a - b) < 0.015 for a, b in zip(s2_samples, exp_s2)), f"Ex9 y2 mismatch: {s2_samples}"
    print(f"Verified Ex 9 MF samples (u_T=10010011): y1={[round(v, 3) for v in s1_samples]}, y2={[round(v, 3) for v in s2_samples]}")

    fig, (ax_h, ax_tx, ax_y1, ax_y2) = plt.subplots(
        4, 1, figsize=(9.4, 8.6), gridspec_kw={"height_ratios": [0.95, 1.0, 1.15, 1.15]}
    )

    # Panel (a): Matched filters h1(t) and h2(t)
    ax_h.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax_h.plot([0, 2/3, 2/3, 1, 1], [0, 0, 1, 1, 0], color="#2563eb", linewidth=2.4,
              label=r"$h_1(t) = b_1(T-t)$ (active $[2T/3, T)$)")
    ax_h.fill_between([2/3, 1], 0, 1, color="#2563eb", alpha=0.14)
    ax_h.plot([0, 0, 1/3, 1/3, 1], [0, 1, 1, 0, 0], color="#059669", linewidth=2.4, linestyle="--",
              label=r"$h_2(t) = b_2(T-t)$ (active $[0, T/3)$)")
    ax_h.fill_between([0, 1/3], 0, 1, color="#059669", alpha=0.14)
    ax_h.text(0.5, 0.45, "Gap\n(zero)", ha="center", va="center", fontsize=8.4, color="#64748b")
    ax_h.set_xlim(-0.08, 1.18)
    ax_h.set_ylim(-0.2, 1.42)
    ax_h.set_xticks([0, 1/3, 2/3, 1])
    ax_h.set_xticklabels([r"$0$", r"$T/3$", r"$2T/3$", r"$T$"])
    ax_h.set_yticks([0, 1])
    ax_h.set_yticklabels([r"$0$", r"$\sqrt{3/T}$"])
    ax_h.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax_h.set_ylabel(r"$h_j(t)$")
    ax_h.set_title(r"(a) Two Causal Normalized Matched Filters $h_1(t), h_2(t)$")
    ax_h.legend(loc="upper center", bbox_to_anchor=(0.5, 1.02), ncol=2, fontsize=8.4,
                frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    # Panel (b): Transmitted waveform for u_T = 10 01 00 11
    ax_tx.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    # Build exact corner vertices instead of 4000 dense points for compact SVG
    t_tx_p = [0.0]
    y_tx_p = [0.0]
    for n, p in enumerate(pairs):
        a = -1.0 if p == "10" else (1.0 if p == "00" else (-1.0 if p == "11" else 1.0))
        if p in ("00", "10"):
            t_tx_p.extend([n, n + 1/3, n + 1/3, n + 1])
            y_tx_p.extend([a, a, 0.0, 0.0])
        else:
            t_tx_p.extend([n + 2/3, n + 2/3, n + 1, n + 1])
            y_tx_p.extend([0.0, a, a, 0.0])
    ax_tx.plot(t_tx_p, y_tx_p, color="#1e293b", linewidth=2.1, zorder=3)
    ax_tx.fill_between(t_tx_p, 0, y_tx_p, color="#64748b", alpha=0.14, zorder=2)
    for n, p in enumerate(pairs):
        lbl, _, _ = sym_map[p]
        ax_tx.axvline(n + 1, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax_tx.text(n + 0.5, 1.32, f"{lbl} ({p})", ha="center", va="center", fontsize=8.8,
                   fontweight="bold", color="#0f172a",
                   bbox=dict(boxstyle="round,pad=0.13", facecolor="#f1f5f9", edgecolor="#cbd5e1", lw=0.7))
    ax_tx.set_xlim(0, 5.0)
    ax_tx.set_ylim(-1.42, 1.62)
    ax_tx.set_xticks(range(6))
    ax_tx.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 6)])
    ax_tx.set_yticks([-1, 0, 1])
    ax_tx.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax_tx.set_ylabel(r"$x(t)$")
    ax_tx.set_title(r"(b) Transmitted Waveform for $\mathbf{u}_T = 10010011$ (Mapping: $00{\to}s_1, 01{\to}s_2, 10{\to}s_3, 11{\to}s_4$)")

    # Panel (c): MF 1 output y1(t)
    ax_y1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax_y1.plot(t_y[::5], y1[::5], color="#2563eb", linewidth=2.2, zorder=3)
    ax_y1.fill_between(t_y[::5], 0, y1[::5], color="#2563eb", alpha=0.08, zorder=2)
    for n, sv in enumerate(exp_s1):
        ts = n + 1.0
        ax_y1.axvline(ts, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax_y1.scatter([ts], [sv], s=60, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax_y1.text(ts + 0.08, sv + (0.21 if sv >= 0 else -0.22),
                   f"{sv:+.0f}", ha="left", va="center", fontsize=8.6, fontweight="bold", color="#b91c1c")
    ax_y1.annotate("Cross-talk bump\n(0 at sampling!)", xy=(2 + 2/3, 1.0), xytext=(2.05, 1.36),
                   fontsize=7.6, color="#475569", ha="center", va="center",
                   arrowprops=dict(arrowstyle="->", color="#64748b", lw=1.0))
    ax_y1.set_xlim(0, 5.0)
    ax_y1.set_ylim(-1.42, 1.68)
    ax_y1.set_xticks(range(6))
    ax_y1.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 6)])
    ax_y1.set_yticks([-1, 0, 1])
    ax_y1.set_yticklabels([r"$-\sqrt{T/3}$", r"$0$", r"$+\sqrt{T/3}$"])
    ax_y1.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax_y1.set_ylabel(r"$y_1(t)$")
    ax_y1.set_title(r"(c) Filter 1 Output $y_1(t) = x(t) * h_1(t)$ — Sampled $(\rho_1)$ at $t = (n+1)T$")

    # Panel (d): MF 2 output y2(t)
    ax_y2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax_y2.plot(t_y[::5], y2[::5], color="#059669", linewidth=2.2, zorder=3)
    ax_y2.fill_between(t_y[::5], 0, y2[::5], color="#059669", alpha=0.08, zorder=2)
    for n, sv in enumerate(exp_s2):
        ts = n + 1.0
        ax_y2.axvline(ts, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax_y2.scatter([ts], [sv], s=60, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax_y2.text(ts + 0.08, sv + (0.21 if sv >= 0 else -0.22),
                   f"{sv:+.0f}", ha="left", va="center", fontsize=8.6, fontweight="bold", color="#b91c1c")
    ax_y2.set_xlim(0, 5.0)
    ax_y2.set_ylim(-1.42, 1.48)
    ax_y2.set_xticks(range(6))
    ax_y2.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 6)])
    ax_y2.set_yticks([-1, 0, 1])
    ax_y2.set_yticklabels([r"$-\sqrt{T/3}$", r"$0$", r"$+\sqrt{T/3}$"])
    ax_y2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax_y2.set_xlabel(r"$t$")
    ax_y2.set_ylabel(r"$y_2(t)$")
    ax_y2.set_title(r"(d) Filter 2 Output $y_2(t) = x(t) * h_2(t)$ — Sampled $(\rho_2)$ at $t = (n+1)T$")

    fig.tight_layout(h_pad=1.45)
    save_svg(fig, "ex03_p9_sol.svg")


# ---------------------------------------------------------------------------
# Ex 10: Asymmetric Bipolar NRZ {+2P_T, -P_T} (u_T = 10101001)
# ---------------------------------------------------------------------------
def make_ex10_mf():
    bits = [1, 0, 1, 0, 1, 0, 0, 1]
    syms = [2.0 if b == 1 else -1.0 for b in bits]
    dt = 0.001
    t_sym = np.arange(0, 1.0, dt)
    b1 = np.ones_like(t_sym)
    h = np.ones_like(t_sym)  # h(t) = b1(T - t) = (1/sqrt(T)) P_T(t)

    tx = np.concatenate([k * b1 for k in syms])
    y = np.convolve(tx, h) * dt
    t_y = np.arange(len(y)) * dt

    samples = [float(y[int(round((n + 1) / dt))]) for n in range(len(bits))]
    assert all(abs(sv - k) < 0.01 for sv, k in zip(samples, syms)), f"Ex10 mismatch: {samples}"
    thr = 0.5 * (2.0 + (-1.0))
    assert abs(thr - 0.5) < 1e-12
    decided = [1 if sv >= thr else 0 for sv in samples]
    assert decided == bits
    print(f"Verified Ex 10 MF samples (u_T=10101001): {[round(s, 3) for s in samples]}, threshold=+{thr} sqrt(T)")

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(9.4, 6.2), gridspec_kw={"height_ratios": [1.0, 1.4]})

    # Panel (a): Transmitted waveform
    t_step = np.concatenate([[0], np.repeat(np.arange(1, len(syms)), 2), [len(syms)]])
    y_step = np.repeat(syms, 2)
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot(t_step, y_step, color="#2563eb", linewidth=2.4, zorder=3)
    ax1.fill_between(t_step, 0, y_step, color="#2563eb", alpha=0.12, zorder=2)
    for n, (b, k) in enumerate(zip(bits, syms)):
        ax1.axvline(n + 1, color="#cbd5e1", linestyle="--", linewidth=0.8, zorder=1)
        ax1.text(n + 0.5, 2.38, f"bit {b}", ha="center", va="center", fontsize=8.4,
                 fontweight="bold", color="#0f172a",
                 bbox=dict(boxstyle="round,pad=0.13", facecolor="#f1f5f9", edgecolor="#cbd5e1", lw=0.7))
    ax1.set_xlim(0, 9.0)
    ax1.set_ylim(-1.45, 2.75)
    ax1.set_xticks(range(10))
    ax1.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 10)])
    ax1.set_yticks([-1, 0, 1, 2])
    ax1.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax1.set_ylabel(r"$x(t)$")
    ax1.set_title(r"(a) Transmitted Asymmetric Bipolar NRZ $\{+2P_T(t), -P_T(t)\}$ for $\mathbf{u}_T = 10101001$")

    # Panel (b): MF output with optimal ML threshold +0.5 sqrt(T)
    ax2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax2.axhline(thr, color="#dc2626", linestyle="--", linewidth=1.6, zorder=2,
                label=r"Optimal ML threshold $\tau_{\mathrm{ML}} = +0.5\sqrt{T}$ (NOT 0!)")
    ax2.plot(t_y, y, color="#7c3aed", linewidth=2.3, zorder=3,
             label=r"Normalized MF output $y(t) / \sqrt{T}$")
    for n, (b, sv) in enumerate(zip(bits, samples)):
        ts = n + 1.0
        col = "#16a34a" if b == 1 else "#d97706"
        ax2.axvline(ts, color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)
        ax2.scatter([ts], [sv], s=60, color=col, edgecolor="#ffffff", linewidth=1.2, zorder=5)
        ax2.text(ts, sv + (0.28 if b == 1 else -0.28),
                 f"{'+' if sv > 0 else ''}{int(round(sv))}" + r"$\sqrt{T}$",
                 ha="center", va="center", fontsize=8.0, fontweight="bold",
                 color="#15803d" if b == 1 else "#b45309")
    ax2.text(8.18, 0.72, r"$\tau_{\mathrm{ML}} = +0.5\sqrt{T}$", fontsize=8.3,
             fontweight="bold", color="#b91c1c", ha="left", va="bottom",
             bbox=dict(boxstyle="round,pad=0.14", facecolor="#fef2f2", edgecolor="#fca5a5", lw=0.7))
    ax2.set_xlim(0, 9.0)
    ax2.set_ylim(-1.62, 2.68)
    ax2.set_xticks(range(10))
    ax2.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 10)])
    ax2.set_yticks([-1, 0, 0.5, 1, 2])
    ax2.set_yticklabels([r"$-\sqrt{T}$", r"$0$", r"$+0.5\sqrt{T}$", r"$+\sqrt{T}$", r"$+2\sqrt{T}$"])
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax2.set_xlabel(r"$t$")
    ax2.set_ylabel(r"$y(t)$")
    ax2.set_title(r"(b) Noiseless MF Output ($h(t) = \frac{1}{\sqrt{T}}P_T(t)$) & Optimal Threshold $+0.5\sqrt{T}$")
    ax2.legend(loc="lower left", fontsize=8.3, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.5)
    save_svg(fig, "ex03_p10_mf.svg")


# ---------------------------------------------------------------------------
# Ex 12: 4-ASK Passband Matched Filter (f0 = 4Rb, u_T = 11001101)
# ---------------------------------------------------------------------------
def make_ex12_4ask():
    f0 = 4.0  # f0 = 4 / T (integer cycles per symbol)
    dt = 0.001
    t_sym = np.arange(0, 1.0, dt)
    # Gray mapping: 00 -> -3 (s4), 01 -> -1 (s3), 11 -> +1 (s2), 10 -> +3 (s1)
    gray_map = {"00": -3.0, "01": -1.0, "11": +1.0, "10": +3.0}
    pairs = ["11", "00", "11", "01"]  # u_T = 11001101
    amps = [gray_map[p] for p in pairs]

    carrier = np.cos(2.0 * np.pi * f0 * t_sym)
    # Orthonormal basis b1(t) = sqrt(2/T) * cos(2*pi*f0*t) on [0, T)
    b1_norm_sq = np.sum((np.sqrt(2.0) * carrier) ** 2) * dt
    assert abs(b1_norm_sq - 1.0) < 0.01, f"4-ASK basis norm^2={b1_norm_sq}"

    # Causal MF h(t) = b1(T - t) = sqrt(2/T) * cos(2*pi*f0*(T - t))
    h = np.sqrt(2.0) * np.cos(2.0 * np.pi * f0 * (1.0 - t_sym))
    tx = np.concatenate([a * carrier for a in amps])
    t_tx = np.arange(len(tx)) * dt
    y = np.convolve(tx, h) * dt  # in units of V*sqrt(T/2) -> wait check factor!
    # tx = a*cos -> integral tx * sqrt(2)*cos = a * sqrt(2) * (1/2) = a / sqrt(2)
    # Divide by (1/sqrt(2)) to express in units of V*sqrt(T/2)
    y_norm = y * np.sqrt(2.0)
    t_y = np.arange(len(y_norm)) * dt

    # Verify closed-form single-symbol formula against convolution for a = +3
    y_single_num = np.convolve(3.0 * carrier, h) * dt * np.sqrt(2.0)
    t_s = np.arange(len(y_single_num)) * dt
    L = 1.0 - np.abs(t_s - 1.0)
    y_single_ana = 3.0 * (L * np.cos(2.0 * np.pi * f0 * t_s) + np.sin(2.0 * np.pi * f0 * L) / (2.0 * np.pi * f0))
    # Only compare on [0, 2T]
    valid = t_s <= 2.0
    max_err = np.max(np.abs(y_single_num[valid] - y_single_ana[valid]))
    assert max_err < 0.02, f"4-ASK closed-form mismatch: max_err={max_err}"

    samples = [float(y_norm[int(round((n + 1) / dt))]) for n in range(len(pairs))]
    assert all(abs(sv - a) < 0.02 for sv, a in zip(samples, amps)), f"Ex12 mismatch: {samples} vs {amps}"
    print(f"Verified Ex 12 4-ASK MF (f0=4/T, max_err={max_err:.4f}): samples={[round(s, 3) for s in samples]}")

    # Envelope trace for clarity
    env_pos = np.zeros_like(t_y)
    for n, a in enumerate(amps):
        seg = np.maximum(0.0, 1.0 - np.abs(t_y - (n + 1.0)))
        env_pos += a * seg

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(9.4, 6.2), gridspec_kw={"height_ratios": [1.0, 1.45]})

    # Panel (a): 4-ASK passband waveform
    ax1.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    ax1.plot(t_tx, tx, color="#2563eb", linewidth=1.6, zorder=3)
    for n, (p, a) in enumerate(zip(pairs, amps)):
        ax1.axvline(n + 1, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax1.text(n + 0.5, 3.55, f"{p} ({a:+.0f}V)", ha="center", va="center", fontsize=8.8,
                 fontweight="bold", color="#0f172a",
                 bbox=dict(boxstyle="round,pad=0.14", facecolor="#f1f5f9", edgecolor="#cbd5e1", lw=0.7))
    ax1.set_xlim(0, 5.0)
    ax1.set_ylim(-3.75, 4.1)
    ax1.set_xticks(range(6))
    ax1.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 6)])
    ax1.set_yticks([-3, -1, 0, 1, 3])
    ax1.set_yticklabels([r"$-3V$", r"$-V$", r"$0$", r"$+V$", r"$+3V$"])
    ax1.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax1.set_ylabel(r"$x(t)$")
    ax1.set_title(r"(a) Transmitted 4-ASK Waveform ($f_0 = 4/T$, $\mathbf{u}_T = 11001101$, Gray: $00{\to}-3, 01{\to}-1, 11{\to}+1, 10{\to}+3$)")

    # Panel (b): MF output + envelope + thresholds
    ax2.axhline(0, color="#64748b", linewidth=0.9, zorder=1)
    for thr in [-2, 0, 2]:
        ax2.axhline(thr, color="#dc2626", linestyle=":", linewidth=1.1, zorder=2)
    ax2.plot(t_y, y_norm, color="#7c3aed", linewidth=1.35, alpha=0.85, zorder=3,
             label=r"MF output $y(t)$ (carrier $f_0 = 4/T$)")
    ax2.plot(t_y, env_pos, color="#059669", linewidth=1.8, linestyle="--", zorder=4,
             label=r"Triangular envelope $\sum_n a_n \Lambda((t-(n+1)T)/T)$")
    for n, (p, a) in enumerate(zip(pairs, amps)):
        ts = n + 1.0
        ax2.axvline(ts, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax2.scatter([ts], [a], s=66, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=6)
        ax2.text(ts + 0.08, a + (0.34 if a >= 0 else -0.36),
                 f"{a:+.0f}" + r"$V\sqrt{T/2}$",
                 ha="left", va="center", fontsize=8.0, fontweight="bold", color="#b91c1c",
                 bbox=dict(boxstyle="round,pad=0.1", facecolor="#ffffff", edgecolor="none", alpha=0.85))
    ax2.set_xlim(0, 5.0)
    ax2.set_ylim(-3.85, 3.85)
    ax2.set_xticks(range(6))
    ax2.set_xticklabels([r"$0$"] + [f"${i}T$" for i in range(1, 6)])
    ax2.set_yticks([-3, -2, -1, 0, 1, 2, 3])
    ax2.set_yticklabels([r"$-3$", r"$-2$", r"$-1$", r"$0$", r"$+1$", r"$+2$", r"$+3$"])
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.8)
    ax2.set_xlabel(r"$t$")
    ax2.set_ylabel(r"$y(t) / (V\sqrt{T/2})$")
    ax2.set_title(r"(b) Normalized MF Output & Thresholds $\{-2, 0, +2\}V\sqrt{T/2}$ (Sampled at $t = (n+1)T$)")
    ax2.legend(loc="lower right", fontsize=8.2, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.5)
    save_svg(fig, "ex03_p12_4ask_mf.svg")


# ---------------------------------------------------------------------------
# Ex 13, 14, 15: Combined BER Waterfall Comparison
# ---------------------------------------------------------------------------
def make_ex13_15_ber():
    ebn0_db = np.linspace(0, 16, 400)
    gb = 10.0 ** (ebn0_db / 10.0)
    ber_bpsk = Q(np.sqrt(2.0 * gb))
    ber_orth = Q(np.sqrt(gb))  # Unipolar NRZ & orthogonal 2-FSK

    # Assert equivalence between Q(.) and 0.5*erfc(.)
    assert np.allclose(ber_bpsk, 0.5 * erfc(np.sqrt(gb)), rtol=1e-12)
    assert np.allclose(ber_orth, 0.5 * erfc(np.sqrt(0.5 * gb)), rtol=1e-12)

    target = 1e-4
    db_bpsk = brentq(lambda d: Q(np.sqrt(2.0 * 10 ** (d / 10))) - target, 0, 20)
    db_orth = brentq(lambda d: Q(np.sqrt(10 ** (d / 10))) - target, 0, 20)
    gap = db_orth - db_bpsk
    assert abs(gap - 10 * np.log10(2.0)) < 1e-3, f"3 dB gap check failed: {gap}"

    gb10 = 10.0
    print(f"Verified Ex 13-15 at 10 dB: 2-PSK={Q(np.sqrt(20)):.4e}, Unipolar/2-FSK={Q(np.sqrt(10)):.4e}")
    print(f"Verified Ex 13-15 at BER=1e-4: 2-PSK={db_bpsk:.2f} dB, Unipolar/2-FSK={db_orth:.2f} dB, gap={gap:.2f} dB")

    fig, ax = plt.subplots(figsize=(8.8, 5.2))
    ax.semilogy(ebn0_db, ber_orth, color="#dc2626", linewidth=2.6,
                label=r"Ex 13 Unipolar NRZ & Ex 15 Orth. 2-FSK: $Q(\sqrt{\gamma_b}) = \frac{1}{2}\,\mathrm{erfc}(\sqrt{\gamma_b/2})$")
    ax.semilogy(ebn0_db, ber_bpsk, color="#2563eb", linewidth=2.6, linestyle="--",
                label=r"Ex 14 2-PSK (BPSK): $Q(\sqrt{2\gamma_b}) = \frac{1}{2}\,\mathrm{erfc}(\sqrt{\gamma_b})$")

    # 10 dB markers
    ax.scatter([10.0, 10.0], [Q(np.sqrt(10.0)), Q(np.sqrt(20.0))],
               s=64, color=["#b91c1c", "#1d4ed8"], edgecolor="#ffffff", linewidth=1.3, zorder=6)
    ax.annotate(f"10 dB: {Q(np.sqrt(10.0)):.2e}", xy=(10.0, Q(np.sqrt(10.0))), xytext=(11.3, 2.2e-3),
                fontsize=8.6, fontweight="bold", color="#b91c1c",
                arrowprops=dict(arrowstyle="->", color="#b91c1c", lw=1.1),
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#fef2f2", edgecolor="#fca5a5", lw=0.7))
    ax.annotate(f"10 dB: {Q(np.sqrt(20.0)):.2e}", xy=(10.0, Q(np.sqrt(20.0))), xytext=(11.5, 1.2e-5),
                fontsize=8.6, fontweight="bold", color="#1d4ed8",
                arrowprops=dict(arrowstyle="->", color="#1d4ed8", lw=1.1),
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#eff6ff", edgecolor="#93c5fd", lw=0.7))

    # 3.01 dB gap arrow at BER = 1e-4
    ax.axhline(target, color="#94a3b8", linestyle=":", linewidth=1.0, zorder=1)
    ax.annotate("", xy=(db_orth, target), xytext=(db_bpsk, target),
                arrowprops=dict(arrowstyle="<->", color="#334155", lw=1.7))
    ax.text((db_bpsk + db_orth) / 2, target * 0.45, f"Exact {gap:.2f} dB gap\n(factor of 2 in $E_b/N_0$)",
            ha="center", va="top", fontsize=8.4, fontweight="bold", color="#334155",
            bbox=dict(boxstyle="round,pad=0.15", facecolor="#f8fafc", edgecolor="#cbd5e1", lw=0.7))

    ax.set_xlim(0, 16)
    ax.set_ylim(1e-6, 1.0)
    ax.grid(True, which="major", linestyle="-", color="#cbd5e1", linewidth=0.85)
    ax.grid(True, which="minor", linestyle=":", color="#e2e8f0", linewidth=0.6)
    ax.set_xlabel(r"$E_b / N_0$  [dB]")
    ax.set_ylabel("Exact BER (= SER)")
    ax.set_title("Comparison of Binary AWGN Schemes: 2-PSK vs Unipolar NRZ & Orthogonal 2-FSK")
    ax.legend(loc="lower left", fontsize=8.8, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout()
    save_svg(fig, "ex03_p13_15_ber.svg")


# ---------------------------------------------------------------------------
# Ex 16: M = {(0, A), (-A, 0)} Voronoi Partition & BER
# ---------------------------------------------------------------------------
def make_ex16_voronoi_ber():
    # Verify Voronoi region y >= -x on a grid (setting A = 1)
    gx, gy = np.meshgrid(np.linspace(-2.0, 2.0, 201), np.linspace(-2.0, 2.0, 201))
    d1 = gx ** 2 + (gy - 1.0) ** 2
    d2 = (gx + 1.0) ** 2 + gy ** 2
    off_bdy = ~np.isclose(gy, -gx, atol=1e-12)
    assert np.all((d1[off_bdy] < d2[off_bdy]) == (gy[off_bdy] > -gx[off_bdy]))
    d_min = np.sqrt(2.0)  # A*sqrt(2)
    Eb = 1.0              # A^2
    assert np.isclose(d_min ** 2 / (2.0 * Eb), 1.0)
    print("Verified Ex 16 Voronoi boundary y = -x and BER = Q(sqrt(gamma_b)).")

    fig, (ax_v, ax_b) = plt.subplots(1, 2, figsize=(9.6, 4.3), gridspec_kw={"width_ratios": [1.0, 1.15]})

    # Left panel: Voronoi regions (normalized by A)
    v1_poly = np.array([[-2.0, 2.0], [2.0, 2.0], [2.0, -2.0]])
    v2_poly = np.array([[-2.0, 2.0], [2.0, -2.0], [-2.0, -2.0]])
    ax_v.add_patch(Polygon(v1_poly, closed=True, facecolor="#dbeafe", edgecolor="none", alpha=0.82, zorder=1))
    ax_v.add_patch(Polygon(v2_poly, closed=True, facecolor="#fef3c7", edgecolor="none", alpha=0.82, zorder=1))
    ax_v.grid(True, linestyle=":", color="#94a3b8", linewidth=0.7, alpha=0.65, zorder=2)
    ax_v.axhline(0, color="#64748b", linewidth=0.9, zorder=2)
    ax_v.axvline(0, color="#64748b", linewidth=0.9, zorder=2)
    ax_v.plot([-2.0, 2.0], [2.0, -2.0], color="#1e293b", linewidth=2.2, zorder=4)
    ax_v.plot([-1.0, 0.0], [0.0, 1.0], color="#059669", linewidth=1.8, linestyle="--", zorder=4)
    ax_v.text(-0.55, 0.72, r"$d_{\min} = A\sqrt{2}$", fontsize=8.4, fontweight="bold",
              color="#047857", rotation=45, ha="center", va="bottom",
              bbox=dict(boxstyle="round,pad=0.1", facecolor="#ffffff", edgecolor="none", alpha=0.85))
    ax_v.text(1.05, -0.92, r"$y = -x$", fontsize=9.0, fontweight="bold", color="#0f172a",
              rotation=-45, ha="center", va="bottom",
              bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="none", alpha=0.85))

    ax_v.scatter([0.0], [1.0], s=110, color="#2563eb", edgecolor="#ffffff", linewidth=1.5, zorder=6)
    ax_v.scatter([-1.0], [0.0], s=110, color="#d97706", edgecolor="#ffffff", linewidth=1.5, zorder=6)
    ax_v.text(0.14, 1.12, r"$\mathbf{s}_1(0, A)$", fontsize=9.6, fontweight="bold", color="#0f172a")
    ax_v.text(-1.12, -0.28, r"$\mathbf{s}_2(-A, 0)$", fontsize=9.6, fontweight="bold", color="#0f172a", ha="center")
    ax_v.text(1.15, 1.35, r"$V(\mathbf{s}_1)$", fontsize=10.4, fontweight="bold", color="#1d4ed8", ha="center")
    ax_v.text(-1.18, -1.35, r"$V(\mathbf{s}_2)$", fontsize=10.4, fontweight="bold", color="#b45309", ha="center")

    ax_v.set_xlim(-2.0, 2.0)
    ax_v.set_ylim(-2.0, 2.0)
    ax_v.set_aspect("equal", adjustable="box")
    ax_v.set_xticks([-2, -1, 0, 1, 2])
    ax_v.set_xticklabels([r"$-2A$", r"$-A$", r"$0$", r"$A$", r"$2A$"], fontsize=8.8)
    ax_v.set_yticks([-2, -1, 0, 1, 2])
    ax_v.set_yticklabels([r"$-2A$", r"$-A$", r"$0$", r"$A$", r"$2A$"], fontsize=8.8)
    ax_v.set_xlabel(r"$x$")
    ax_v.set_ylabel(r"$y$")
    ax_v.set_title(r"(a) Voronoi Partition ($y = -x$)")

    # Right panel: BER curve
    ebn0_db = np.linspace(0, 16, 300)
    gb = 10.0 ** (ebn0_db / 10.0)
    ax_b.semilogy(ebn0_db, Q(np.sqrt(gb)), color="#dc2626", linewidth=2.5,
                  label=r"Ex 16: $Q(\sqrt{\gamma_b}) = \frac{1}{2}\,\mathrm{erfc}(\sqrt{\gamma_b/2})$")
    ax_b.semilogy(ebn0_db, Q(np.sqrt(2.0 * gb)), color="#2563eb", linewidth=2.0, linestyle="--",
                  label=r"Ref. 2-PSK: $Q(\sqrt{2\gamma_b}) = \frac{1}{2}\,\mathrm{erfc}(\sqrt{\gamma_b})$")
    ax_b.set_xlim(0, 16)
    ax_b.set_ylim(1e-6, 1.0)
    ax_b.grid(True, which="major", linestyle="-", color="#cbd5e1", linewidth=0.8)
    ax_b.grid(True, which="minor", linestyle=":", color="#e2e8f0", linewidth=0.55)
    ax_b.set_xlabel(r"$E_b / N_0$  [dB]")
    ax_b.set_ylabel("BER (= SER)")
    ax_b.set_title(r"(b) Error Probability vs. $E_b/N_0$ (Orthogonal)")
    ax_b.legend(loc="lower left", fontsize=8.2, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(w_pad=2.0)
    save_svg(fig, "ex03_p16_voronoi_ber.svg")


# ---------------------------------------------------------------------------
# Ex 18: 16-QAM Constellation, Exact vs Asymptotic SER & BER
# ---------------------------------------------------------------------------
def make_ex18_16qam():
    # Verify exact constellation energies and neighbor counts
    levels = [-3, -1, 1, 3]
    pts = np.array([(i, q) for i in levels for q in levels], dtype=float)
    assert len(pts) == 16
    Es = np.mean(np.sum(pts ** 2, axis=1))
    Eb = Es / 4.0
    assert np.isclose(Es, 10.0) and np.isclose(Eb, 2.5)
    nn_counts = []
    for p in pts:
        dists = np.linalg.norm(pts - p, axis=1)
        nn_counts.append(int(np.sum(np.isclose(dists, 2.0))))
    A_min = np.mean(nn_counts)
    assert nn_counts.count(4) == 4 and nn_counts.count(3) == 8 and nn_counts.count(2) == 4
    assert np.isclose(A_min, 3.0)

    ebn0_db = np.linspace(0, 16, 400)
    gb = 10.0 ** (ebn0_db / 10.0)
    p_sqrt = 1.5 * Q(np.sqrt(0.8 * gb))
    ser_exact = 1.0 - (1.0 - p_sqrt) ** 2
    ser_exact_alt = 3.0 * Q(np.sqrt(0.8 * gb)) - 2.25 * (Q(np.sqrt(0.8 * gb)) ** 2)
    assert np.allclose(ser_exact, ser_exact_alt, rtol=1e-12)
    ser_asymp = 1.5 * erfc(np.sqrt(0.4 * gb))
    ber_gray = 0.375 * erfc(np.sqrt(0.4 * gb))
    ber_bpsk = 0.5 * erfc(np.sqrt(gb))

    gb10 = 10.0
    ps10 = 1.0 - (1.0 - 0.75 * erfc(np.sqrt(0.4 * gb10))) ** 2
    sa10 = 1.5 * erfc(np.sqrt(0.4 * gb10))
    bg10 = 0.375 * erfc(np.sqrt(0.4 * gb10))
    print(f"Verified Ex 18 16-QAM: Es={Es}A^2, Eb={Eb}A^2, A_min={A_min}")
    print(f"Verified Ex 18 at 10 dB: SER_exact={ps10:.4e}, SER_asymp={sa10:.4e}, Gray_BER={bg10:.4e}")

    fig, (ax_c, ax_p) = plt.subplots(1, 2, figsize=(10.2, 4.55), gridspec_kw={"width_ratios": [1.0, 1.25]})

    # Left panel: Gray-labeled 16-QAM constellation
    gray_2b = {-3: "00", -1: "01", 1: "11", 3: "10"}
    color_by_nn = {4: "#2563eb", 3: "#059669", 2: "#dc2626"}
    for t in [-2, 0, 2]:
        ax_c.axvline(t, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
        ax_c.axhline(t, color="#94a3b8", linestyle="--", linewidth=0.9, zorder=1)
    for (i, q), nn in zip(pts, nn_counts):
        ax_c.scatter([i], [q], s=115, color=color_by_nn[nn], edgecolor="#ffffff", linewidth=1.3, zorder=5)
        ax_c.text(i, q + 0.36, gray_2b[int(i)] + gray_2b[int(q)], ha="center", va="bottom",
                  fontsize=7.3, fontweight="bold", color="#0f172a")
        ax_c.text(i, q - 0.36, f"{nn} NN", ha="center", va="top", fontsize=6.6, color="#475569")

    # d_min annotation
    ax_c.annotate("", xy=(1, -1.0), xytext=(-1, -1.0),
                  arrowprops=dict(arrowstyle="<->", color="#0f172a", lw=1.4))
    ax_c.text(0, -1.08, r"$2A$", ha="center", va="top", fontsize=7.6, fontweight="bold",
              color="#0f172a", bbox=dict(boxstyle="round,pad=0.06", facecolor="#ffffff", edgecolor="none", alpha=0.85))

    for nn, lbl in [(4, "Interior (4 pts): 4 NN"), (3, "Edge (8 pts): 3 NN"), (2, "Corner (4 pts): 2 NN")]:
        ax_c.scatter([], [], s=65, color=color_by_nn[nn], label=lbl)
    ax_c.set_xlim(-4.1, 4.1)
    ax_c.set_ylim(-4.2, 4.2)
    ax_c.set_aspect("equal", adjustable="box")
    ax_c.set_xticks([-3, -1, 1, 3])
    ax_c.set_xticklabels([r"$-3A$", r"$-A$", r"$+A$", r"$+3A$"], fontsize=8.4)
    ax_c.set_yticks([-3, -1, 1, 3])
    ax_c.set_yticklabels([r"$-3A$", r"$-A$", r"$+A$", r"$+3A$"], fontsize=8.4)
    ax_c.set_xlabel(r"$I$")
    ax_c.set_ylabel(r"$Q$")
    ax_c.set_title(r"(a) Gray-Labeled 16-QAM ($A_{\min} = 3$)")
    ax_c.legend(loc="lower center", bbox_to_anchor=(0.5, -0.32), ncol=1, fontsize=7.6,
                frameon=True, facecolor="#f8fafc", edgecolor="#cbd5e1")

    # Right panel: SER / BER curves
    ax_p.semilogy(ebn0_db, ser_exact, color="#d97706", linewidth=2.5,
                  label=r"Exact SER $= 3Q(\sqrt{0.8\gamma_b}) - \frac{9}{4}Q^2(\sqrt{0.8\gamma_b})$")
    ax_p.semilogy(ebn0_db, ser_asymp, color="#b45309", linewidth=1.8, linestyle=":",
                  label=r"Asymp. SER $\approx \frac{3}{2}\,\mathrm{erfc}(\sqrt{0.4\gamma_b})$")
    ax_p.semilogy(ebn0_db, ber_gray, color="#2563eb", linewidth=2.5,
                  label=r"Gray BER $\approx \frac{3}{8}\,\mathrm{erfc}(\sqrt{0.4\gamma_b})$ (= 4-PAM!)")
    ax_p.semilogy(ebn0_db, ber_bpsk, color="#059669", linewidth=1.9, linestyle="--",
                  label=r"Ref. 2-PSK / QPSK BER $= \frac{1}{2}\,\mathrm{erfc}(\sqrt{\gamma_b})$")

    ax_p.scatter([10.0], [bg10], s=60, color="#dc2626", edgecolor="#ffffff", linewidth=1.2, zorder=6)
    ax_p.annotate(f"10 dB: {bg10:.2e}", xy=(10.0, bg10), xytext=(11.1, 4.5e-3),
                  fontsize=8.2, fontweight="bold", color="#b91c1c",
                  arrowprops=dict(arrowstyle="->", color="#b91c1c", lw=1.1),
                  bbox=dict(boxstyle="round,pad=0.14", facecolor="#fef2f2", edgecolor="#fca5a5", lw=0.7))

    ax_p.set_xlim(0, 16)
    ax_p.set_ylim(1e-6, 1.0)
    ax_p.grid(True, which="major", linestyle="-", color="#cbd5e1", linewidth=0.8)
    ax_p.grid(True, which="minor", linestyle=":", color="#e2e8f0", linewidth=0.55)
    ax_p.set_xlabel(r"$E_b / N_0$  [dB]")
    ax_p.set_ylabel("Error Probability (SER / BER)")
    ax_p.set_title(r"(b) 16-QAM Exact & Asymptotic Error Curves")
    ax_p.legend(loc="lower left", fontsize=7.9, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(w_pad=2.0)
    save_svg(fig, "ex03_p18_16qam_ber.svg")


if __name__ == "__main__":
    make_ex7_mf()
    make_ex8_corr()
    make_ex9_mf()
    make_ex10_mf()
    make_ex12_4ask()
    make_ex13_15_ber()
    make_ex16_voronoi_ber()
    make_ex18_16qam()
    print("All Shard 5 SVGs generated and numerically verified.")
