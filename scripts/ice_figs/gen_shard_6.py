"""Generate crisp vector SVG figures and numerically verify all answers for
IT4593E ICE Written Exam Lab — Shard 6 (Exercise 04.1E & Exercise 04.2E).

Outputs under tel_quiz/images/written_ice/:
  Exercise 04.1E (ISI & Nyquist Criterion):
    - ex041_p1_isi_seq.svg
    - ex041_p2_tri_prompt.svg
    - ex041_p2_tri_sol.svg
    - ex041_p3_sinc.svg
    - ex041_p4_prompt.svg
    - ex041_p4_sol.svg
    - ex041_p5_conv_sol.svg
    - ex041_p6_nyquist_freq.svg
    - ex041_p7_timing.svg

  Exercise 04.2E (PAM & ASK):
    - ex042_p1_psd.svg
    - ex042_p2_const.svg
    - ex042_p3_rrc.svg
    - ex042_p4_ber.svg
    - ex042_p5_rf.svg
"""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from scipy.special import erfc
from scipy.optimize import brentq
from scipy.integrate import quad

OUT_DIR = Path(__file__).resolve().parents[2] / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Global styling: crisp vector paths, white background, clean sans-serif font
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


def save_svg(fig, filename: str):
    path = OUT_DIR / filename
    fig.savefig(path, format="svg", bbox_inches="tight", pad_inches=0.18, facecolor="#ffffff")
    plt.close(fig)
    print(f"Wrote {filename} ({path.stat().st_size:,} bytes)")


def rrc_rc_spectrum(f, R, alpha):
    """Ideal raised-cosine spectrum X_RC(f) with peak 1/R (unity area over f)."""
    f_abs = np.abs(f)
    f1 = (1.0 - alpha) * R / 2.0
    f2 = (1.0 + alpha) * R / 2.0
    out = np.zeros_like(f_abs, dtype=float)
    out[f_abs <= f1] = 1.0 / R
    mid = (f_abs > f1) & (f_abs < f2)
    out[mid] = (0.5 / R) * (1.0 + np.cos(np.pi / (alpha * R) * (f_abs[mid] - f1)))
    return out


# ===========================================================================
# EXERCISE 04.1E — ISI & NYQUIST CRITERION
# ===========================================================================

# --- Ex 04.1-1: Discrete ISI sequence detection ---
def make_ex041_p1():
    a = np.array([1, 1, -1, 1, -1], dtype=float)
    # x[-1] = 0.6, x[0] = 1.0, x[+1] = 0.6
    x = np.array([0.6, 1.0, 0.6], dtype=float)
    rho_full = np.convolve(a, x)  # indices n = -1, 0, 1, 2, 3, 4, 5
    n_full = np.arange(-1, 6)
    rho_main = rho_full[1:6]      # n = 0..4
    expected_full = np.array([0.6, 1.6, 1.0, 0.2, -0.2, -0.4, -0.6])
    assert np.allclose(rho_full, expected_full, atol=1e-12), f"Ex04.1-1 mismatch: {rho_full}"

    decided = np.where(rho_main > 0, 1, -1)
    errors = np.where(decided != a)[0]
    assert list(errors) == [2, 3], f"Expected errors at [2, 3], got {errors}"
    print(f"Verified Ex 04.1-1: rho[-1..5]={rho_full.tolist()}, decided={decided.tolist()}, errors at n={errors.tolist()}")

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.2, 5.2), sharex=True)

    # Top: transmitted a[n]
    ax1.axhline(0, color="#64748b", linewidth=0.9)
    n_tx = np.arange(0, 5)
    markerline, stemlines, baseline = ax1.stem(n_tx, a, linefmt="#2563eb", markerfmt="o", basefmt=" ")
    plt.setp(markerline, markersize=8, color="#2563eb", markeredgecolor="#ffffff", markeredgewidth=1.2)
    plt.setp(stemlines, linewidth=2.2)
    for ni, ai in zip(n_tx, a):
        ax1.text(ni, ai + (0.20 if ai > 0 else -0.26), f"{int(ai):+d}",
                 ha="center", va="center", fontsize=9.5, fontweight="bold", color="#1e3a8a")
    ax1.set_ylim(-1.6, 1.6)
    ax1.set_yticks([-1, 0, 1])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_ylabel(r"$a[n]$")
    ax1.set_title(r"(a) Transmitted Symbols $a = [+1, +1, -1, +1, -1]$")

    # Bottom: sampled rho[n] including side leakage
    ax2.axhline(0, color="#dc2626", linestyle="--", linewidth=1.3, label="Decision threshold = 0")
    for ni, ri in zip(n_full, rho_full):
        if ni in (-1, 5):
            col, mk, sz = "#64748b", "s", 7
        elif ni in (2, 3):
            col, mk, sz = "#dc2626", "X", 10.5
        else:
            col, mk, sz = "#059669", "o", 8
        ax2.plot([ni, ni], [0, ri], color=col, linewidth=2.3, zorder=3)
        ax2.plot(ni, ri, marker=mk, markersize=sz, color=col,
                 markeredgecolor="#ffffff", markeredgewidth=1.1, zorder=4)
        dy = 0.22 if ri >= 0 else -0.25
        tag = f"{ri:+.1f}"
        if ni in (2, 3):
            tag += "\nERR"
            dy = 0.36 if ri > 0 else -0.42
        elif ni in (-1, 5):
            tag += "\n(leak)"
            dy = 0.34 if ri > 0 else -0.38
        ax2.text(ni, ri + dy, tag, ha="center", va="center", fontsize=8.6, fontweight="bold", color=col)

    ax2.axvspan(-0.4, 4.4, color="#f8fafc", alpha=0.9, zorder=0)
    ax2.set_xlim(-1.6, 5.6)
    ax2.set_ylim(-1.15, 2.15)
    ax2.set_xticks(n_full)
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax2.set_xlabel(r"Symbol index $n$")
    ax2.set_ylabel(r"$\rho[n]$")
    ax2.set_title(r"(b) Sampled Signal $\rho[n]$: Errors at $n=2$ ($\rho=+0.2$) and $n=3$ ($\rho=-0.2$)")
    ax2.legend(loc="upper right", fontsize=9, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.4)
    save_svg(fig, "ex041_p1_isi_seq.svg")


# --- Ex 04.1-2: Triangular pulse & matched filter zero-ISI ---
def tri_pulse(t, T=1.0, V=1.0):
    t = np.asarray(t, dtype=float)
    y = np.zeros_like(t)
    m1 = (t >= 0) & (t <= T / 2.0)
    m2 = (t > T / 2.0) & (t <= T)
    y[m1] = (2.0 * V / T) * t[m1]
    y[m2] = 2.0 * V * (1.0 - t[m2] / T)
    return y


def exact_tri_autocorr(t, T=1.0, V=1.0):
    """Exact convolution x(t) = p(t) * p(T - t) for symmetric triangle duration T, peak V."""
    u = np.asarray(t, dtype=float) - T  # centered at 0, support [-T, T]
    au = np.abs(u) / T                  # normalized distance in [0, 1]
    y = np.zeros_like(au)
    m1 = au <= 0.5
    m2 = (au > 0.5) & (au <= 1.0)
    # Derived analytically: V^2 T * (1/3 - 2(au)^2 + 2(au)^3) for au<=0.5
    # and V^2 T * (2/3) * (1 - au)^3 for 0.5 < au <= 1
    y[m1] = (V ** 2 * T) * (1.0 / 3.0 - 2.0 * au[m1] ** 2 + 2.0 * au[m1] ** 3)
    y[m2] = (V ** 2 * T) * (2.0 / 3.0) * (1.0 - au[m2]) ** 3
    return y


def make_ex041_p2():
    # Prompt SVG matching Exercise 04.1E p4
    fig, axes = plt.subplots(1, 2, figsize=(8.2, 3.1), sharey=True)
    t_tri = [0, 0.5, 1.0]
    for ax, vals, title, col in [
        (axes[0], [0, 1, 0], r"$s_1(t) = +p(t)$", "#2563eb"),
        (axes[1], [0, -1, 0], r"$s_2(t) = -p(t)$", "#dc2626"),
    ]:
        ax.axhline(0, color="#64748b", linewidth=1.0, zorder=1)
        ax.axvline(0, color="#64748b", linewidth=1.0, zorder=1)
        ax.plot(t_tri, vals, color=col, linewidth=2.6, zorder=3)
        ax.fill_between(t_tri, 0, vals, color=col, alpha=0.14, zorder=2)
        ax.plot([0.5, 0.5], [0, vals[1]], color="#475569", linestyle="--", linewidth=1.1, zorder=2)
        ax.plot([0, 0.5], [vals[1], vals[1]], color="#475569", linestyle="--", linewidth=1.1, zorder=2)
        ax.set_xlim(-0.15, 1.2)
        ax.set_ylim(-1.35, 1.35)
        ax.set_xticks([0, 0.5, 1.0])
        ax.set_xticklabels([r"$0$", r"$T/2$", r"$T$"])
        ax.set_yticks([-1, 0, 1])
        ax.set_yticklabels([r"$-V$", r"$0$", r"$+V$"])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
        ax.set_xlabel(r"$t$")
        ax.set_title(title)
    axes[0].set_ylabel("Amplitude")
    fig.suptitle("Triangular Transmit Pulses (Duration T)", fontsize=11.8, fontweight="bold", y=1.02)
    fig.tight_layout()
    save_svg(fig, "ex041_p2_tri_prompt.svg")

    # Numerical verification of exact piecewise cubic vs dense convolution
    dt = 0.001
    t_sym = np.arange(0, 1.0 + dt / 2, dt)
    p = tri_pulse(t_sym, T=1.0, V=1.0)
    q = p[::-1]
    x_num = np.convolve(p, q) * dt
    t_num = np.arange(len(x_num)) * dt
    x_ana = exact_tri_autocorr(t_num, T=1.0, V=1.0)
    max_err = np.max(np.abs(x_num - x_ana))
    assert max_err < 1e-4, f"Tri autocorr mismatch: max_err={max_err}"
    peak = exact_tri_autocorr(1.0, T=1.0, V=1.0)
    assert np.isclose(peak, 1.0 / 3.0, atol=1e-12)
    assert np.isclose(exact_tri_autocorr(0.0), 0.0, atol=1e-12)
    assert np.isclose(exact_tri_autocorr(2.0), 0.0, atol=1e-12)
    # Check halfway values at T/2 and 3T/2: (2/3)*(0.5)^3 = 1/12
    assert np.isclose(exact_tri_autocorr(0.5), 1.0 / 12.0, atol=1e-12)
    assert np.isclose(exact_tri_autocorr(1.5), 1.0 / 12.0, atol=1e-12)
    print(f"Verified Ex 04.1-2: exact cubic vs numerical conv max_err={max_err:.2e}, x(T)=1/3={peak:.6f}, x(T/2)=1/12={1/12:.6f}")

    # Solution SVG: p(t), x(t) with zero-ISI markers, and neighbor shifted copies
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.8, 5.6), gridspec_kw={"height_ratios": [1.0, 1.55]})

    t_p = np.linspace(-0.2, 1.2, 300)
    ax1.axhline(0, color="#64748b", linewidth=0.9)
    ax1.plot(t_p, tri_pulse(t_p), color="#059669", linewidth=2.5, label=r"$p(t)$ and $q(t) = p(T-t) = p(t)$")
    ax1.fill_between(t_p, 0, tri_pulse(t_p), color="#059669", alpha=0.14)
    ax1.set_xlim(-0.2, 1.2)
    ax1.set_ylim(-0.15, 1.32)
    ax1.set_xticks([0, 0.5, 1.0])
    ax1.set_xticklabels([r"$0$", r"$T/2$", r"$T$"])
    ax1.set_yticks([0, 1.0])
    ax1.set_yticklabels([r"$0$", r"$V$"])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_ylabel("Amplitude")
    ax1.set_title(r"(a) Symmetric Pulse $p(t)$ and Matched Filter $q(t) = p(T - t)$")
    ax1.legend(loc="upper right", fontsize=9.2, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    t_x = np.linspace(-0.6, 2.6, 600)
    x0 = exact_tri_autocorr(t_x)
    ax2.axhline(0, color="#64748b", linewidth=0.9)
    # Shifted neighboring symbol responses
    ax2.plot(t_x, exact_tri_autocorr(t_x + 1.0), color="#94a3b8", linestyle="--", linewidth=1.6,
             label=r"Neighbors $x(t \pm T)$ (0 at $t=T$)")
    ax2.plot(t_x, exact_tri_autocorr(t_x - 1.0), color="#94a3b8", linestyle="--", linewidth=1.6)
    ax2.plot(t_x, x0, color="#2563eb", linewidth=2.6, label=r"$x(t) = p(t) * q(t)$ (support $[0, 2T]$)")
    ax2.fill_between(t_x, 0, x0, color="#2563eb", alpha=0.12)

    # Mark sampling instants
    for ts, yv, lbl, col in [
        (0.0, 0.0, r"$x(0)=0$", "#059669"),
        (1.0, 1.0 / 3.0, r"$x(T) = V^2 T / 3$", "#dc2626"),
        (2.0, 0.0, r"$x(2T)=0$", "#059669"),
    ]:
        ax2.axvline(ts, color=col, linestyle=":", linewidth=1.1, alpha=0.8)
        ax2.scatter([ts], [yv], s=60, color=col, edgecolor="#ffffff", linewidth=1.2, zorder=6)
        dy = 0.045 if yv > 0 else 0.048
        ax2.text(ts, yv + dy, lbl, ha="center", va="bottom", fontsize=9.0, fontweight="bold", color=col,
                 bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.85))
    # Annotate x(T/2) = V^2 T / 12
    ax2.scatter([0.5, 1.5], [1/12, 1/12], s=32, color="#1e40af", zorder=5)
    ax2.text(0.5, 1/12 + 0.032, r"$V^2 T/12$", ha="right", fontsize=8.1, color="#1e40af")
    ax2.text(1.5, 1/12 + 0.032, r"$V^2 T/12$", ha="left", fontsize=8.1, color="#1e40af")

    ax2.set_xlim(-0.5, 2.5)
    ax2.set_ylim(-0.06, 0.44)
    ax2.set_xticks([0, 0.5, 1.0, 1.5, 2.0])
    ax2.set_xticklabels([r"$0$", r"$T/2$", r"$T$", r"$3T/2$", r"$2T$"])
    ax2.set_yticks([0, 1/12, 1/3])
    ax2.set_yticklabels([r"$0$", r"$V^2T/12$", r"$V^2T/3$"])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax2.set_xlabel(r"$t$")
    ax2.set_ylabel(r"$x(t)$")
    ax2.set_title(r"(b) Overall Response $x(t)$ & Zero-ISI Sampling at $t = T + nT$")
    ax2.legend(loc="upper left", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.5)
    save_svg(fig, "ex041_p2_tri_sol.svg")


# --- Ex 04.1-3: sinc(t/T) vs sinc(t/(2T)) ---
def make_ex041_p3():
    idx = np.array([-2, -1, 0, 1, 2], dtype=float)
    x1_vals = np.sinc(idx)         # numpy sinc(u) = sin(pi u)/(pi u)
    x2_vals = np.sinc(idx / 2.0)
    assert np.allclose(x1_vals, [0, 0, 1, 0, 0], atol=1e-12)
    assert np.allclose(x2_vals, [0, 2 / np.pi, 1, 2 / np.pi, 0], atol=1e-12)
    print(f"Verified Ex 04.1-3: x1(iT)={np.round(x1_vals,4).tolist()}, x2(iT)={np.round(x2_vals,4).tolist()}")

    t = np.linspace(-3.2, 3.2, 600)
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.4, 3.6), sharey=True)

    # Panel 1: x1(t)
    ax1.axhline(0, color="#64748b", linewidth=0.9)
    ax1.plot(t, np.sinc(t), color="#059669", linewidth=2.3, label=r"$x_1(t) = \mathrm{sinc}(t/T)$")
    ax1.scatter(idx, x1_vals, s=62, color="#059669", edgecolor="#ffffff", linewidth=1.2, zorder=5)
    for ii, v in zip(idx, x1_vals):
        v_disp = 0.0 if abs(v) < 1e-12 else v
        ax1.text(ii, v_disp + (0.09 if v_disp > 0.5 else 0.08), f"{v_disp:.0f}", ha="center", fontsize=8.8, fontweight="bold", color="#047857")
    ax1.set_xlim(-3.1, 3.1)
    ax1.set_ylim(-0.35, 1.25)
    ax1.set_xticks([-2, -1, 0, 1, 2])
    ax1.set_xticklabels([r"$-2T$", r"$-T$", r"$0$", r"$+T$", r"$+2T$"])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_xlabel(r"$t$")
    ax1.set_ylabel("Amplitude")
    ax1.set_title(r"$x_1(t)$: Zero-ISI (Satisfies Nyquist)")
    ax1.legend(loc="upper right", fontsize=8.8, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    # Panel 2: x2(t)
    ax2.axhline(0, color="#64748b", linewidth=0.9)
    ax2.plot(t, np.sinc(t / 2.0), color="#dc2626", linewidth=2.3, label=r"$x_2(t) = \mathrm{sinc}(t/2T)$")
    colors2 = ["#059669", "#dc2626", "#2563eb", "#dc2626", "#059669"]
    for ii, v, col in zip(idx, x2_vals, colors2):
        ax2.scatter([ii], [v], s=66 if col == "#dc2626" else 56, color=col, edgecolor="#ffffff", linewidth=1.2, zorder=5)
        lbl = f"{v:.3f}\n(ISI!)" if abs(ii) == 1 else f"{v:.0f}"
        dy = 0.14 if abs(ii) == 1 else 0.08
        ax2.text(ii, v + dy, lbl, ha="center", va="bottom", fontsize=8.2, fontweight="bold", color=col)
    ax2.set_xlim(-3.1, 3.1)
    ax2.set_xticks([-2, -1, 0, 1, 2])
    ax2.set_xticklabels([r"$-2T$", r"$-T$", r"$0$", r"$+T$", r"$+2T$"])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax2.set_xlabel(r"$t$")
    ax2.set_title(r"$x_2(t)$: Fails Nyquist ($x_2(\pm T) = 2/\pi \neq 0$)")
    ax2.legend(loc="upper right", fontsize=8.8, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(w_pad=1.6)
    save_svg(fig, "ex041_p3_sinc.svg")


# --- Ex 04.1-4: Reverse-engineer rectangular TX/RX from triangle x(t) ---
def make_ex041_p4():
    # Prompt SVG matching Exercise 04.1E p6
    fig, ax = plt.subplots(figsize=(6.4, 3.3))
    ax.axhline(0, color="#334155", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#334155", linewidth=1.1, zorder=1)
    ax.plot([0, 1, 2, 3], [0, 1, 0, 0], color="#0d9488", linewidth=3.0, zorder=3)
    ax.scatter([1, 2], [1, 0], s=65, color="#0d9488", zorder=4)
    ax.plot([1, 1], [0, 1], color="#64748b", linestyle="--", linewidth=1.1, zorder=2)
    ax.plot([0, 1], [1, 1], color="#64748b", linestyle="--", linewidth=1.1, zorder=2)
    ax.set_xlim(-0.25, 3.25)
    ax.set_ylim(-0.2, 1.25)
    ax.set_xticks([0, 1, 2, 3])
    ax.set_xticklabels([r"$0$", r"$T$", r"$2T$", r"$3T$"])
    ax.set_yticks([0, 1])
    ax.set_yticklabels([r"$0$", r"$1$"])
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax.set_xlabel(r"$t$")
    ax.set_ylabel(r"$x(t)$")
    ax.set_title(r"Given Overall Impulse Response $x(t) = p(t) * q(t)$")
    save_svg(fig, "ex041_p4_prompt.svg")

    # Verify unit-energy rect pulse convolution
    dt = 0.001
    t = np.arange(0, 1.0, dt)
    p = np.ones_like(t)  # scaled by 1/sqrt(T)
    energy = np.sum(p ** 2) * dt
    assert np.isclose(energy, 1.0, atol=1e-3)
    x_conv = np.convolve(p, p[::-1]) * dt
    assert np.isclose(np.max(x_conv), 1.0, atol=2e-3)
    print(f"Verified Ex 04.1-4: unit-energy rect E={energy:.4f}, peak x(T)={np.max(x_conv):.4f}")

    # Solution SVG: p(t), q(t), and check x(t)
    fig, axes = plt.subplots(1, 3, figsize=(9.6, 3.0))
    for ax, col, ttl, yl in [
        (axes[0], "#2563eb", r"TX Filter $p(t) = \frac{1}{\sqrt{T}}P_T(t)$", r"$p(t)$"),
        (axes[1], "#059669", r"RX Filter $q(t) = p(T-t)$", r"$q(t)$"),
    ]:
        ax.axhline(0, color="#64748b", linewidth=0.9)
        ax.plot([-0.2, 0, 0, 1, 1, 1.2], [0, 0, 1, 1, 0, 0], color=col, linewidth=2.6, zorder=3)
        ax.fill_between([0, 1], 0, 1, color=col, alpha=0.14, zorder=2)
        ax.set_xlim(-0.25, 1.35)
        ax.set_ylim(-0.18, 1.35)
        ax.set_xticks([0, 1])
        ax.set_xticklabels([r"$0$", r"$T$"])
        ax.set_yticks([0, 1])
        ax.set_yticklabels([r"$0$", r"$1/\sqrt{T}$"])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
        ax.set_xlabel(r"$t$")
        ax.set_ylabel(yl)
        ax.set_title(ttl)

    ax3 = axes[2]
    ax3.axhline(0, color="#64748b", linewidth=0.9)
    ax3.plot([0, 1, 2, 2.5], [0, 1, 0, 0], color="#0d9488", linewidth=2.6, zorder=3)
    ax3.fill_between([0, 1, 2], 0, [0, 1, 0], color="#0d9488", alpha=0.14, zorder=2)
    ax3.scatter([1], [1], s=50, color="#dc2626", zorder=5)
    ax3.text(1.0, 1.07, "peak = 1", ha="center", fontsize=8.6, fontweight="bold", color="#b91c1c")
    ax3.set_xlim(-0.2, 2.6)
    ax3.set_ylim(-0.18, 1.35)
    ax3.set_xticks([0, 1, 2])
    ax3.set_xticklabels([r"$0$", r"$T$", r"$2T$"])
    ax3.set_yticks([0, 1])
    ax3.set_yticklabels([r"$0$", r"$1$"])
    ax3.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax3.set_xlabel(r"$t$")
    ax3.set_ylabel(r"$x(t)$")
    ax3.set_title(r"Check: $p(t) * q(t) = x(t)$")

    fig.tight_layout(w_pad=1.5)
    save_svg(fig, "ex041_p4_sol.svg")


# --- Ex 04.1-5: Discrete convolution at dt = T/4 ---
def make_ex041_p5():
    dt = 0.25  # in units of T
    k = np.arange(0, 5)
    t_k = k * dt
    p_d = tri_pulse(t_k, T=1.0, V=1.0)
    q_d = p_d[::-1]
    assert np.allclose(p_d, [0.0, 0.5, 1.0, 0.5, 0.0], atol=1e-12)
    raw_conv = np.convolve(p_d, q_d)
    assert np.allclose(raw_conv, [0, 0, 0.25, 1.0, 1.5, 1.0, 0.25, 0, 0], atol=1e-12)
    x_d = dt * raw_conv
    assert np.allclose(x_d, [0, 0, 0.0625, 0.25, 0.375, 0.25, 0.0625, 0, 0], atol=1e-12)
    m = np.arange(len(x_d))
    t_m = m * dt
    rel_err = (x_d[4] - 1.0 / 3.0) / (1.0 / 3.0) * 100.0
    print(f"Verified Ex 04.1-5: p_d={p_d.tolist()}, raw={raw_conv.tolist()}, scaled={x_d.tolist()}, peak err={rel_err:+.1f}%")

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.8, 5.5), gridspec_kw={"height_ratios": [1.0, 1.45]})

    t_c = np.linspace(0, 1.0, 200)
    ax1.axhline(0, color="#64748b", linewidth=0.9)
    ax1.plot(t_c, tri_pulse(t_c), color="#94a3b8", linestyle="--", linewidth=1.6, label=r"Continuous $p(t)$")
    mk, st, _ = ax1.stem(t_k, p_d, linefmt="#2563eb", markerfmt="o", basefmt=" ")
    plt.setp(mk, markersize=8, color="#2563eb", markeredgecolor="#ffffff", markeredgewidth=1.2)
    plt.setp(st, linewidth=2.2)
    for ti, vi in zip(t_k, p_d):
        ax1.text(ti, vi + 0.09, f"{vi:g}V", ha="center", fontsize=8.8, fontweight="bold", color="#1e3a8a")
    ax1.set_xlim(-0.12, 1.12)
    ax1.set_ylim(-0.12, 1.28)
    ax1.set_xticks(t_k)
    ax1.set_xticklabels([r"$0$", r"$T/4$", r"$T/2$", r"$3T/4$", r"$T$"])
    ax1.set_yticks([0, 0.5, 1.0])
    ax1.set_yticklabels([r"$0$", r"$0.5V$", r"$V$"])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_ylabel("Amplitude")
    ax1.set_title(r"(a) Sampled Pulse $p_d[k] = q_d[k]$ at $\Delta t = T/4$")
    ax1.legend(loc="upper right", fontsize=8.8, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    t_fine = np.linspace(0, 2.0, 400)
    x_exact = exact_tri_autocorr(t_fine)
    ax2.axhline(0, color="#64748b", linewidth=0.9)
    ax2.plot(t_fine, x_exact, color="#059669", linestyle="--", linewidth=2.0, label=r"Exact continuous $x(t)$ (peak $0.333\,V^2 T$)")
    ax2.plot(t_m, x_d, color="#2563eb", linewidth=1.8, alpha=0.85, label=r"Piecewise-linear approx $\Delta t\,(p_d * q_d)$")
    mk2, st2, _ = ax2.stem(t_m, x_d, linefmt="#2563eb", markerfmt="o", basefmt=" ")
    plt.setp(mk2, markersize=7.5, color="#2563eb", markeredgecolor="#ffffff", markeredgewidth=1.1)
    plt.setp(st2, linewidth=1.8)
    for mi, ti, vi in zip(m, t_m, x_d):
        if vi > 0 or mi in (0, 8):
            ax2.text(ti, vi + 0.025, f"{vi:g}", ha="center", va="bottom", fontsize=8.2, fontweight="bold", color="#1e3a8a")
    ax2.annotate(r"peak $= 0.375\,V^2 T$" + "\n(+12.5% vs 1/3)", xy=(1.0, 0.375), xytext=(1.32, 0.39),
                 fontsize=8.3, fontweight="bold", color="#b91c1c",
                 arrowprops=dict(arrowstyle="->", color="#b91c1c", lw=1.1),
                 bbox=dict(boxstyle="round,pad=0.14", facecolor="#fef2f2", edgecolor="#fca5a5", lw=0.7))
    ax2.set_xlim(-0.1, 2.1)
    ax2.set_ylim(-0.04, 0.48)
    ax2.set_xticks(t_m)
    ax2.set_xticklabels([r"$0$", r"$\frac{T}{4}$", r"$\frac{T}{2}$", r"$\frac{3T}{4}$", r"$T$",
                         r"$\frac{5T}{4}$", r"$\frac{3T}{2}$", r"$\frac{7T}{4}$", r"$2T$"])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax2.set_xlabel(r"$t = m\Delta t$")
    ax2.set_ylabel(r"$x_d / (V^2 T)$")
    ax2.set_title(r"(b) Scaled Discrete Convolution $\Delta t \cdot (p_d * q_d)$ vs. Exact Continuous $x(t)$")
    ax2.legend(loc="upper left", fontsize=8.4, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.5)
    save_svg(fig, "ex041_p5_conv_sol.svg")


# --- Ex 04.1-6: Frequency-domain Nyquist criterion (3 cases) ---
def _rect_poly(center, half_w, height=1.0):
    return [center - half_w, center - half_w, center + half_w, center + half_w], [0, height, height, 0]


def _folded_rect_xy(B, f_min=-2.2, f_max=2.2, n_range=range(-3, 4)):
    """Exact piecewise-constant step coordinates for sum_n rect((f - n)/(2B))."""
    edges = {f_min, f_max}
    for n in n_range:
        for e in (n - B, n + B):
            if f_min < e < f_max:
                edges.add(round(e, 10))
    pts = sorted(edges)
    xs, ys = [], []
    for a, b in zip(pts[:-1], pts[1:]):
        mid = 0.5 * (a + b)
        val = sum(1.0 for n in n_range if abs(mid - n) < B)
        xs.extend([a, b])
        ys.extend([val, val])
    return np.array(xs), np.array(ys)


def make_ex041_p6():
    f_chk = np.linspace(-2.2, 2.2, 4401)  # in MHz; T = 1 us -> 1/T = 1 MHz
    cases = [
        (0.4, "Case A: $B = 0.4$ MHz $< \\frac{1}{2T}$ (Spectral Gaps — Fails Nyquist)", "#dc2626"),
        (0.5, "Case B: $B = 0.5$ MHz $= \\frac{1}{2T}$ (Flat Sum = $T$ — Satisfies Nyquist!)", "#059669"),
        (0.6, "Case C: $B = 0.6$ MHz $> \\frac{1}{2T}$ (Overlap = $2T$ — Fails Nyquist)", "#d97706"),
    ]

    for B, _, _ in cases:
        folded = sum((np.abs(f_chk - n) < B).astype(float) for n in range(-3, 4))
        if B == 0.4:
            assert folded[np.argmin(np.abs(f_chk - 0.5))] == 0.0
            assert folded[np.argmin(np.abs(f_chk - 0.0))] == 1.0
        elif B == 0.5:
            non_edge = np.abs((np.abs(f_chk) % 1.0) - 0.5) > 0.01
            assert np.all(folded[non_edge] == 1.0)
        elif B == 0.6:
            assert folded[np.argmin(np.abs(f_chk - 0.5))] == 2.0
            assert folded[np.argmin(np.abs(f_chk - 0.0))] == 1.0
    print("Verified Ex 04.1-6: Case A gap=0, Case B flat=T, Case C overlap=2T.")

    fig, axes = plt.subplots(3, 1, figsize=(9.2, 7.6), sharex=True)
    for ax, (B, title, col) in zip(axes, cases):
        # Shifted replicas (exact 4-corner rectangles)
        for n in (-2, -1, 1, 2):
            rx, ry = _rect_poly(n, B, 1.0)
            ax.fill(rx, ry, color="#94a3b8", alpha=0.18, zorder=1)
            ax.plot(rx, ry, color="#64748b", linestyle=":", linewidth=1.25, zorder=2)

        # Baseband X(f)
        x0, y0 = _rect_poly(0.0, B, 1.0)
        ax.fill(x0, y0, color="#2563eb", alpha=0.18, zorder=2)
        ax.plot(x0, y0, color="#2563eb", linewidth=2.0, label=r"$X(f)$", zorder=3)

        # Exact folded sum
        fx, fy = _folded_rect_xy(B)
        ax.plot(fx, fy, color=col, linewidth=2.5, label=r"$\sum_n X(f - n/T)$", zorder=4)
        ax.axhline(1.0, color="#334155", linestyle="--", linewidth=1.0, zorder=1, label=r"Target $T$")

        if B == 0.4:
            ax.axvspan(0.4, 0.6, color="#fee2e2", alpha=0.7, zorder=0)
            ax.axvspan(-0.6, -0.4, color="#fee2e2", alpha=0.7, zorder=0)
            ax.text(0.5, 0.35, "gap\n= 0", ha="center", va="center", fontsize=8.3, fontweight="bold", color="#b91c1c")
        elif B == 0.5:
            ax.text(0.0, 1.25, "Constant = T everywhere!", ha="center", va="bottom",
                    fontsize=8.6, fontweight="bold", color="#047857",
                    bbox=dict(boxstyle="round,pad=0.14", facecolor="#ecfdf5", edgecolor="#6ee7b7", lw=0.7))
        elif B == 0.6:
            ax.axvspan(0.4, 0.6, color="#fef3c7", alpha=0.85, zorder=0)
            ax.axvspan(-0.6, -0.4, color="#fef3c7", alpha=0.85, zorder=0)
            ax.text(0.5, 2.08, "overlap = 2T", ha="center", va="bottom", fontsize=8.3, fontweight="bold", color="#b45309")

        ax.set_ylim(-0.1, 2.48)
        ax.set_yticks([0, 1, 2])
        ax.set_yticklabels([r"$0$", r"$T$", r"$2T$"])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
        ax.set_ylabel("Amplitude")
        ax.set_title(title)
        ax.legend(loc="upper right", fontsize=8.2, ncol=3, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    axes[-1].set_xlim(-2.0, 2.0)
    axes[-1].set_xticks([-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2])
    axes[-1].set_xlabel(r"Frequency $f$ [MHz]   (with $1/T = 1$ MHz)")
    fig.tight_layout(h_pad=1.4)
    save_svg(fig, "ex041_p6_nyquist_freq.svg")


# --- Ex 04.1-7: Timing synchronization offset ---
def make_ex041_p7():
    # Verify exact analytical results
    def rho_offset(delta_frac, a_n=1.0, a_np1=-1.0):
        return (1.0 - delta_frac) * a_n + delta_frac * a_np1

    r_02 = rho_offset(0.2)
    r_06 = rho_offset(0.6)
    assert np.isclose(r_02, 0.6, atol=1e-12)
    assert np.isclose(r_06, -0.2, atol=1e-12)
    print(f"Verified Ex 04.1-7: Delta=0.2T -> rho={r_02:+.2f} (OK), Delta=0.6T -> rho={r_06:+.2f} (ERROR!)")

    t = np.linspace(-0.2, 2.7, 600)
    # Unit-peak triangle for symbol n (centered at T) and symbol n+1 (centered at 2T)
    def tri_unit(x):
        return np.maximum(0.0, 1.0 - np.abs(x - 1.0))

    y_n = +1.0 * tri_unit(t)
    y_np1 = -1.0 * tri_unit(t - 1.0)
    y_sum = y_n + y_np1

    fig, ax = plt.subplots(figsize=(9.0, 4.4))
    ax.axhline(0, color="#334155", linewidth=1.0, zorder=1)
    ax.plot(t, y_n, color="#2563eb", linestyle="--", linewidth=1.8, label=r"$a[n]\,x(t - nT)$ ($a[n]=+1$)")
    ax.plot(t, y_np1, color="#d97706", linestyle="--", linewidth=1.8, label=r"$a[n+1]\,x(t - (n+1)T)$ ($a[n+1]=-1$)")
    ax.plot(t, y_sum, color="#0f172a", linewidth=2.6, label=r"Composite noiseless output $\rho(t)$")

    # Ideal, 0.2T, 0.5T, 0.6T instants
    markers = [
        (1.0, 1.0, r"Ideal $t_n = T$" + "\n" + r"$\rho = +1.0$", "#059669", (-0.06, 0.14), "right"),
        (1.2, 0.6, r"$\Delta = 0.2T$" + "\n" + r"$\rho = +0.6$ (OK)", "#2563eb", (0.12, 0.12), "left"),
        (1.5, 0.0, r"$\Delta = 0.5T$" + "\n" + r"$\rho = 0$", "#64748b", (-0.08, -0.35), "right"),
        (1.6, -0.2, r"$\Delta = 0.6T$" + "\n" + r"$\rho = -0.2$ (ERR!)", "#dc2626", (0.14, -0.26), "left"),
    ]
    for tx, ty, lbl, col, (dx, dy), ha in markers:
        ax.axvline(tx, color=col, linestyle=":", linewidth=1.2, alpha=0.8)
        ax.scatter([tx], [ty], s=70, color=col, edgecolor="#ffffff", linewidth=1.3, zorder=6)
        ax.annotate(lbl, xy=(tx, ty), xytext=(tx + dx, ty + dy), ha=ha, va="center",
                    fontsize=8.5, fontweight="bold", color=col,
                    arrowprops=dict(arrowstyle="->", color=col, lw=1.0),
                    bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor=col, lw=0.7, alpha=0.92))

    ax.set_xlim(-0.1, 2.55)
    ax.set_ylim(-1.25, 1.32)
    ax.set_xticks([0, 0.5, 1.0, 1.2, 1.5, 1.6, 2.0])
    ax.set_xticklabels([r"$0$", r"$0.5T$", r"$T$", r"$1.2T$", r"$1.5T$", r"$1.6T$", r"$2T$"], fontsize=8.8)
    ax.set_yticks([-1, -0.2, 0, 0.6, 1])
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax.set_xlabel(r"Time $t - nT$")
    ax.set_ylabel(r"MF Output $\rho(t)$")
    ax.set_title(r"Timing Offset Effect for Transition $a[n] = +1 \to a[n+1] = -1$")
    ax.legend(loc="lower left", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")
    save_svg(fig, "ex041_p7_timing.svg")


# ===========================================================================
# EXERCISE 04.2E — PAM & ASK
# ===========================================================================

# --- Ex 04.2-1: 4-PAM PSD ---
def make_ex042_p1():
    T_ms = 1.0   # ms -> f in kHz
    levels = np.array([-3.0, -1.0, 1.0, 3.0])
    mu_a = np.mean(levels)
    var_a = np.mean(levels ** 2)
    assert np.isclose(mu_a, 0.0)
    assert np.isclose(var_a, 5.0)

    # Parseval check: integral of 5 * T * sinc^2(f*T) df == 5
    area1, _ = quad(lambda ff: 5.0 * T_ms * np.sinc(ff * T_ms) ** 2, -200, 200, limit=400)
    area2, _ = quad(lambda ff: 5.0 * (T_ms / 2) * np.sinc(ff * T_ms / 2) ** 2, -200, 200, limit=400)
    assert abs(area1 - 5.0) < 0.02 and abs(area2 - 5.0) < 0.04
    print(f"Verified Ex 04.2-1: mu_a={mu_a}, var_a={var_a} A^2, PSD integral={area1:.3f} A^2 (T=1ms), {area2:.3f} A^2 (T=0.5ms)")

    f = np.linspace(-3.5, 3.5, 1000)  # kHz
    G1 = 5.0 * T_ms * np.sinc(f * T_ms) ** 2        # units of A^2 * ms = A^2 / kHz
    G2 = 5.0 * (T_ms / 2.0) * np.sinc(f * T_ms / 2.0) ** 2

    fig, ax = plt.subplots(figsize=(8.8, 4.4))
    ax.plot(f, G1, color="#2563eb", linewidth=2.5,
            label=r"Original ($T = 1$ ms): $G_s(f) = 5A^2 T\,\mathrm{sinc}^2(fT)$")
    ax.fill_between(f, 0, G1, color="#2563eb", alpha=0.12)
    ax.plot(f, G2, color="#dc2626", linewidth=2.2, linestyle="--",
            label=r"Doubled $R_b$ ($T' = 0.5$ ms): $2.5A^2 T\,\mathrm{sinc}^2(fT/2)$")

    # Mark nulls of original
    for fn, lbl in [(1.0, r"$f_1 = 1$ kHz"), (2.0, r"$f_2 = 2$ kHz")]:
        ax.scatter([fn, -fn], [0, 0], s=50, color="#059669", zorder=5)
        ax.annotate(lbl, xy=(fn, 0), xytext=(fn, 0.72), ha="center", fontsize=8.5, fontweight="bold", color="#047857",
                    arrowprops=dict(arrowstyle="->", color="#047857", lw=1.0))

    # Peak markers
    ax.scatter([0], [5.0], s=48, color="#2563eb", zorder=5)
    ax.text(0.10, 5.08, r"$5A^2 T$", fontsize=9.0, fontweight="bold", color="#1e40af", va="center")
    ax.scatter([0], [2.5], s=48, color="#dc2626", zorder=5)
    ax.text(0.10, 2.75, r"$2.5A^2 T$ (halved!)", fontsize=8.7, fontweight="bold", color="#b91c1c", va="center")

    ax.set_xlim(-3.5, 3.5)
    ax.set_ylim(-0.2, 5.7)
    ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    ax.set_yticks([0, 2.5, 5.0])
    ax.set_yticklabels([r"$0$", r"$2.5A^2 T$", r"$5A^2 T$"])
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax.set_xlabel(r"Frequency $f$ [kHz]")
    ax.set_ylabel(r"PSD $G_s(f)$")
    ax.set_title(r"4-PAM Power Spectral Density: Original ($T = 1$ ms) vs. Doubled Bit Rate ($T' = 0.5$ ms)")
    ax.legend(loc="upper right", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")
    save_svg(fig, "ex042_p1_psd.svg")


# --- Ex 04.2-2: Gray 4-PAM constellation & decoding ---
def make_ex042_p2():
    levels = [-3, -1, 1, 3]
    labels = ["00", "01", "11", "10"]
    obs = [-2.7, -0.4, 0.8, 2.4]
    decoded_idx = [np.argmin([abs(r - lv) for lv in levels]) for r in obs]
    decoded_bits = [labels[i] for i in decoded_idx]
    assert decoded_bits == ["00", "01", "11", "10"], f"Unexpected decode: {decoded_bits}"
    print(f"Verified Ex 04.2-2: obs={obs} -> levels={[levels[i] for i in decoded_idx]} -> bits={' '.join(decoded_bits)}")

    fig, ax = plt.subplots(figsize=(8.8, 3.4))
    # Shaded decision regions
    ax.axvspan(-4.2, -2, color="#dbeafe", alpha=0.45, zorder=0)
    ax.axvspan(-2, 0, color="#d1fae5", alpha=0.45, zorder=0)
    ax.axvspan(0, 2, color="#ede9fe", alpha=0.45, zorder=0)
    ax.axvspan(2, 4.2, color="#fef3c7", alpha=0.45, zorder=0)

    ax.axhline(0, color="#475569", linewidth=1.3, zorder=1)
    for thr in [-2, 0, 2]:
        ax.axvline(thr, color="#dc2626", linestyle="--", linewidth=1.5, zorder=2)
        ax.text(thr, 0.86, f"$\\tau = {thr:+d}$" if thr != 0 else r"$\tau = 0$",
                ha="center", va="bottom", fontsize=8.8, fontweight="bold", color="#b91c1c",
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="#fca5a5", lw=0.7))

    # Constellation points
    for lv, lb in zip(levels, labels):
        ax.scatter([lv], [0], s=170, color="#2563eb", edgecolor="#ffffff", linewidth=1.8, zorder=4)
        ax.text(lv, 0.30, f"Gray: {lb}", ha="center", va="bottom", fontsize=9.8, fontweight="bold", color="#1e3a8a")
        ax.text(lv, -0.26, f"${lv:+d}$", ha="center", va="top", fontsize=9.5, fontweight="bold", color="#0f172a")

    # Observed noisy samples
    for r, idx in zip(obs, decoded_idx):
        lv = levels[idx]
        lb = labels[idx]
        ax.scatter([r], [-0.62], s=85, marker="D", color="#059669", edgecolor="#ffffff", linewidth=1.1, zorder=5)
        ax.annotate("", xy=(lv, -0.09), xytext=(r, -0.56),
                    arrowprops=dict(arrowstyle="->", color="#059669", lw=1.3, ls="-"))
        ax.text(r, -0.78, f"$r={r:+.1f}$\n$\\to$ {lb}", ha="center", va="top",
                fontsize=8.2, fontweight="bold", color="#047857")

    ax.set_xlim(-4.1, 4.1)
    ax.set_ylim(-1.22, 1.15)
    ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    ax.set_yticks([])
    for sp in ["top", "right", "left"]:
        ax.spines[sp].set_visible(False)
    ax.set_xlabel(r"Received Signal Coordinate $r$")
    ax.set_title("Gray-Labeled 4-PAM Constellation, Thresholds & Decoded Observations")
    save_svg(fig, "ex042_p2_const.svg")


# --- Ex 04.2-3: RRC bandwidth, M-PAM rates & spectral efficiency ---
def make_ex042_p3():
    B = 4.0       # kHz
    alpha = 0.25
    R_max = 2.0 * B / (1.0 + alpha)
    assert np.isclose(R_max, 6.4, atol=1e-12)
    Ms = [2, 4, 8, 256]
    ks = [int(np.log2(M)) for M in Ms]
    Rbs = [k * R_max for k in ks]
    etas = [Rb / B for Rb in Rbs]
    assert ks == [1, 2, 3, 8]
    assert np.allclose(Rbs, [6.4, 12.8, 19.2, 51.2])
    assert np.allclose(etas, [1.6, 3.2, 4.8, 12.8])
    # Power ratio (M^2 - 1)/3 relative to 2-PAM (unit d_min)
    rel_es_db = [10 * np.log10((M ** 2 - 1) / 3.0) for M in Ms]
    print(f"Verified Ex 04.2-3: R_max={R_max} ksym/s, Rb={Rbs} kbps, eta={etas} bps/Hz, rel Es(fixed dmin)={[round(x,1) for x in rel_es_db]} dB")

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.6, 3.9), gridspec_kw={"width_ratios": [1.35, 1.0]})

    # Panel (a): Normalized RRC/RC PSD shape (identical footprint up to B = 4 kHz!)
    f = np.linspace(-4.8, 4.8, 1000)
    X_rc = rrc_rc_spectrum(f, R=R_max, alpha=alpha) * R_max  # normalized peak 1
    f1 = (1.0 - alpha) * R_max / 2.0  # 2.4 kHz
    ax1.plot(f, X_rc, color="#2563eb", linewidth=2.5,
             label="All M-PAM (same $R_{\\max}=6.4$ ksym/s,\n$\\alpha=0.25$, same $E_s$)")
    ax1.fill_between(f, 0, X_rc, color="#2563eb", alpha=0.14)
    ax1.axvline(B, color="#dc2626", linestyle="--", linewidth=1.3, label=r"$B = 4$ kHz")
    ax1.axvline(-B, color="#dc2626", linestyle="--", linewidth=1.3)
    ax1.axvline(f1, color="#059669", linestyle=":", linewidth=1.2, label=r"$f_1 = 2.4$ kHz")
    ax1.axvline(-f1, color="#059669", linestyle=":", linewidth=1.2)
    ax1.set_xlim(-4.8, 4.8)
    ax1.set_ylim(-0.06, 1.48)
    ax1.set_xticks([-4, -2.4, 0, 2.4, 4])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_xlabel(r"Frequency $f$ [kHz]")
    ax1.set_ylabel(r"Normalized PSD $G_s(f) / G_s(0)$")
    ax1.set_title("(a) Identical Spectral Footprint (RRC, $\\alpha=0.25$)")
    ax1.legend(loc="upper center", ncol=2, fontsize=7.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    # Panel (b): Spectral efficiency bar chart
    x_pos = np.arange(len(Ms))
    bar_cols = ["#2563eb", "#059669", "#7c3aed", "#dc2626"]
    bars = ax2.bar(x_pos, etas, color=bar_cols, width=0.58, edgecolor="#ffffff", linewidth=1.2, zorder=3)
    for b, eta, rb in zip(bars, etas, Rbs):
        ax2.text(b.get_x() + b.get_width() / 2, eta + 0.35, f"{eta:.1f}\n({rb:.1f} kbps)",
                 ha="center", va="bottom", fontsize=8.0, fontweight="bold", color="#0f172a")
    ax2.set_xticks(x_pos)
    ax2.set_xticklabels([f"{M}-PAM" for M in Ms])
    ax2.set_ylim(0, 15.8)
    ax2.grid(True, axis="y", linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax2.set_ylabel(r"Spectral Efficiency $\eta$ [bps/Hz]")
    ax2.set_title(r"(b) $\eta = R_{b,\max}/B = 1.6\,k$ bps/Hz")

    fig.tight_layout(w_pad=1.6)
    save_svg(fig, "ex042_p3_rrc.svg")


# --- Ex 04.2-4: 2-PAM vs Gray 4-PAM BER ---
def make_ex042_p4():
    ebn0_db = np.linspace(0, 16, 400)
    gb = 10 ** (ebn0_db / 10.0)
    ber_2 = 0.5 * erfc(np.sqrt(gb))
    ber_4_nn = 0.375 * erfc(np.sqrt(0.4 * gb))
    # Exact Gray 4-PAM BER: (1/4) * [ (3/2)erfc(sqrt(0.4 gb)) + erfc(3*sqrt(0.4 gb)) - (1/2)erfc(5*sqrt(0.4 gb)) ]?
    # Exact check per symbol:
    # outer 00 (-3): err to 01 (-1) [1 bit]: P(d<n<3d); to 11 (+1) [2 bits]: P(3d<n<5d); to 10 (+3) [1 bit]: P(n>5d)
    #   bit errors = 1*P(d..3d) + 2*P(3d..5d) + 1*P(5d..inf) = Q(d) + Q(3d) - Q(5d)
    # inner 01 (-1): err to 00 (-3) [1 bit]: P(n<-d); to 11 (+1) [1 bit]: P(d<n<3d); to 10 (+3) [2 bits]: P(n>3d)
    #   bit errors = 1*Q(d) + 1*Q(d) + 1*Q(3d) = 2*Q(d) + Q(3d)
    # Average over 4 symbols and divide by k=2:
    # BER_exact = (1/8) * [ 2*(Q(x)+Q(3x)-Q(5x)) + 2*(2Q(x)+Q(3x)) ]
    #           = (1/4) * [ 3Q(x) + 2Q(3x) - Q(5x) ]  where Q(u)=0.5 erfc(u/sqrt(2))
    # So BER_exact = (3/8) erfc(sqrt(0.4 gb)) + (1/4) erfc(3 sqrt(0.4 gb)) - (1/8) erfc(5 sqrt(0.4 gb))
    s = np.sqrt(0.4 * gb)
    ber_4_exact = 0.375 * erfc(s) + 0.25 * erfc(3 * s) - 0.125 * erfc(5 * s)

    gb10 = 10.0
    b2_10 = 0.5 * erfc(np.sqrt(gb10))
    b4_10_nn = 0.375 * erfc(np.sqrt(0.4 * gb10))
    b4_10_ex = 0.375 * erfc(2.0) + 0.25 * erfc(6.0) - 0.125 * erfc(10.0)
    asymp_gap = 10 * np.log10(2.5)
    db2_m5 = brentq(lambda d: 0.5 * erfc(np.sqrt(10 ** (d / 10))) - 1e-5, 0, 20)
    db4_m5 = brentq(lambda d: 0.375 * erfc(np.sqrt(0.4 * 10 ** (d / 10))) - 1e-5, 0, 20)
    assert abs(b4_10_nn - b4_10_ex) / b4_10_ex < 1e-6
    print(f"Verified Ex 04.2-4 at 10 dB: BER_2={b2_10:.4e}, BER_4(NN)={b4_10_nn:.4e}, BER_4(exact)={b4_10_ex:.4e}")
    print(f"  At BER=1e-5: 2-PAM={db2_m5:.2f} dB, 4-PAM={db4_m5:.2f} dB, gap={db4_m5 - db2_m5:.2f} dB (asymp={asymp_gap:.2f} dB)")

    fig, ax = plt.subplots(figsize=(8.6, 4.9))
    ax.semilogy(ebn0_db, ber_2, color="#059669", linewidth=2.5,
                label=r"2-PAM: $\mathrm{BER} = \frac{1}{2}\mathrm{erfc}(\sqrt{\gamma_b})$")
    ax.semilogy(ebn0_db, ber_4_nn, color="#2563eb", linewidth=2.5,
                label=r"4-PAM (Gray, NN): $\mathrm{BER} \approx \frac{3}{8}\mathrm{erfc}(\sqrt{0.4\gamma_b})$")
    ax.semilogy(ebn0_db, ber_4_exact, color="#dc2626", linestyle=":", linewidth=1.8,
                label="4-PAM (Gray, exact)")

    # Markers at 10 dB
    ax.axvline(10.0, color="#64748b", linestyle="--", linewidth=1.1, alpha=0.8)
    ax.scatter([10.0, 10.0], [b2_10, b4_10_nn], s=66, color=["#059669", "#2563eb"], edgecolor="#ffffff", linewidth=1.2, zorder=6)
    ax.annotate(f"4-PAM @ 10 dB:\n{b4_10_nn:.2e}", xy=(10.0, b4_10_nn), xytext=(11.3, 6e-3),
                fontsize=8.4, fontweight="bold", color="#1e40af",
                arrowprops=dict(arrowstyle="->", color="#1e40af", lw=1.1),
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#eff6ff", edgecolor="#93c5fd", lw=0.7))
    ax.annotate(f"2-PAM @ 10 dB:\n{b2_10:.2e}", xy=(10.0, b2_10), xytext=(5.6, 3.5e-6),
                fontsize=8.4, fontweight="bold", color="#047857",
                arrowprops=dict(arrowstyle="->", color="#047857", lw=1.1),
                bbox=dict(boxstyle="round,pad=0.14", facecolor="#ecfdf5", edgecolor="#6ee7b7", lw=0.7))

    # Gap arrow at BER = 1e-5
    ax.axhline(1e-5, color="#94a3b8", linestyle=":", linewidth=1.0)
    ax.annotate("", xy=(db4_m5, 1e-5), xytext=(db2_m5, 1e-5),
                arrowprops=dict(arrowstyle="<->", color="#475569", lw=1.6))
    ax.text((db2_m5 + db4_m5) / 2, 1.5e-5, f"+{db4_m5 - db2_m5:.2f} dB\n(asymp. 3.98 dB)",
            ha="center", va="bottom", fontsize=8.1, fontweight="bold", color="#334155")

    ax.set_xlim(0, 16)
    ax.set_ylim(1e-6, 1.0)
    ax.grid(True, which="major", linestyle="-", color="#cbd5e1", linewidth=0.85)
    ax.grid(True, which="minor", linestyle=":", color="#e2e8f0", linewidth=0.6)
    ax.set_xlabel(r"$E_b / N_0$ [dB]")
    ax.set_ylabel("Bit Error Rate (BER)")
    ax.set_title("Gray-Labeled 2-PAM vs. 4-PAM over AWGN Channel")
    ax.legend(loc="lower left", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")
    save_svg(fig, "ex042_p4_ber.svg")


# --- Ex 04.2-5: 4-PAM to 4-ASK passband spectrum ---
def make_ex042_p5():
    R = 4.0      # ksym/s
    alpha = 0.25
    f0 = 100.0   # kHz
    k = 2
    Rb = k * R
    B_bb = 0.5 * (1.0 + alpha) * R
    B_rf = (1.0 + alpha) * R
    eta_pam = Rb / B_bb
    eta_ask = Rb / B_rf
    assert Rb == 8.0 and B_bb == 2.5 and B_rf == 5.0
    assert np.isclose(eta_pam, 3.2) and np.isclose(eta_ask, 1.6)
    print(f"Verified Ex 04.2-5: Rb={Rb} kbps, B_BB={B_bb} kHz, B_RF={B_rf} kHz, band=[{f0-B_bb}, {f0+B_bb}] kHz, eta_PAM={eta_pam}, eta_ASK={eta_ask}")

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.8, 5.4))

    # Top: Baseband 4-PAM spectrum (two-sided)
    f_bb = np.linspace(-4.0, 4.0, 800)
    S_bb = rrc_rc_spectrum(f_bb, R=R, alpha=alpha) * R
    ax1.plot(f_bb, S_bb, color="#2563eb", linewidth=2.5, label=r"4-PAM baseband ($B_{\mathrm{BB}} = 2.5$ kHz)")
    ax1.fill_between(f_bb, 0, S_bb, color="#2563eb", alpha=0.14)
    ax1.annotate("", xy=(2.5, 0.55), xytext=(0, 0.55), arrowprops=dict(arrowstyle="<->", color="#1e40af", lw=1.6))
    ax1.text(1.25, 0.61, r"$B_{\mathrm{BB}} = 2.5$ kHz", ha="center", va="bottom", fontsize=8.8, fontweight="bold", color="#1e40af")
    ax1.set_xlim(-3.8, 3.8)
    ax1.set_ylim(-0.08, 1.28)
    ax1.set_xticks([-2.5, -1.5, 0, 1.5, 2.5])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax1.set_xlabel(r"Frequency $f$ [kHz]")
    ax1.set_ylabel("Normalized PSD")
    ax1.set_title(r"(a) Baseband 4-PAM Spectrum ($R = 4$ ksym/s, $\alpha = 0.25$, $\eta_{\mathrm{PAM}} = 3.2$ bps/Hz)")
    ax1.legend(loc="upper right", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    # Bottom: Positive-frequency 4-ASK passband spectrum centered at f0 = 100 kHz
    f_rf = np.linspace(95.5, 104.5, 900)
    S_rf = rrc_rc_spectrum(f_rf - f0, R=R, alpha=alpha) * R
    ax2.plot(f_rf, S_rf, color="#dc2626", linewidth=2.5, label=r"4-ASK passband ($f_0 = 100$ kHz)")
    ax2.fill_between(f_rf, 0, S_rf, color="#dc2626", alpha=0.14)
    ax2.axvline(f0, color="#475569", linestyle="--", linewidth=1.1)
    ax2.annotate("", xy=(102.5, 0.55), xytext=(97.5, 0.55), arrowprops=dict(arrowstyle="<->", color="#b91c1c", lw=1.7))
    ax2.text(100.0, 0.61, r"$B_{\mathrm{RF}} = 2 B_{\mathrm{BB}} = 5.0$ kHz", ha="center", va="bottom",
             fontsize=8.8, fontweight="bold", color="#b91c1c",
             bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="none", alpha=0.88))
    ax2.set_xlim(95.5, 104.5)
    ax2.set_ylim(-0.08, 1.28)
    ax2.set_xticks([97.5, 98.5, 100.0, 101.5, 102.5])
    ax2.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85)
    ax2.set_xlabel(r"Positive Frequency $f$ [kHz]")
    ax2.set_ylabel("Normalized PSD")
    ax2.set_title(r"(b) 4-ASK Positive-Frequency Band $[97.5,\, 102.5]$ kHz ($\eta_{\mathrm{ASK}} = 1.6$ bps/Hz)")
    ax2.legend(loc="upper right", fontsize=8.6, frameon=True, facecolor="#ffffff", edgecolor="#cbd5e1")

    fig.tight_layout(h_pad=1.6)
    save_svg(fig, "ex042_p5_rf.svg")


if __name__ == "__main__":
    make_ex041_p1()
    make_ex041_p2()
    make_ex041_p3()
    make_ex041_p4()
    make_ex041_p5()
    make_ex041_p6()
    make_ex041_p7()
    make_ex042_p1()
    make_ex042_p2()
    make_ex042_p3()
    make_ex042_p4()
    make_ex042_p5()
    print("All 14 SVGs for Shard 6 generated and numerically verified!")
