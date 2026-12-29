"""Generate crisp vector SVG figures and verify numerical results for IT4593E Exercise 01 (Ex 1-12).

Outputs under tel_quiz/images/written_ice/:
  - ex01_p7_prompt.svg
  - ex01_p10_prompt.svg
  - ex01_p10_sol.svg
  - ex01_p11_prompt.svg
  - ex01_p11_sol.svg
  - ex01_p12_waveforms.svg
"""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy import integrate

OUT_DIR = Path(__file__).resolve().parents[2] / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.0,
    "axes.titlesize": 11.0,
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
# Numerical Verifications (Ex 1 - Ex 11)
# ---------------------------------------------------------------------------
def verify_calculations():
    print("=== Numerical Verification: Exercise 01 (Ex 1-11) ===")

    # Ex 1: B = 10 MHz, SNR = 15 dB
    B1 = 10e6
    snr1 = 10 ** (15.0 / 10.0)
    C1 = B1 * np.log2(1.0 + snr1)
    assert abs(snr1 - 31.6227766) < 1e-5
    assert abs(C1 / 1e6 - 50.278) < 1e-2
    print(f"Ex 1: SNR = {snr1:.4f}, C = {C1/1e6:.4f} Mbps")

    # Ex 2: B = 5 MHz, P = 10 mW, N0 = 1e-9 W/Hz
    B2 = 5e6
    P2 = 10e-3
    N0_2 = 1e-9
    N2 = N0_2 * B2
    snr2 = P2 / N2
    snr2_db = 10 * np.log10(snr2)
    C2 = B2 * np.log2(1.0 + snr2)
    assert abs(N2 - 5e-3) < 1e-12
    assert abs(snr2 - 2.0) < 1e-12
    assert abs(C2 / 1e6 - 7.9248) < 1e-3
    print(f"Ex 2: N = {N2*1e3:.2f} mW, SNR = {snr2:.2f} ({snr2_db:.2f} dB), C = {C2/1e6:.4f} Mbps")

    # Ex 3: Rb = 1 Gbps, SNR = 30 dB
    R3 = 1e9
    snr3 = 10 ** (30.0 / 10.0)
    B3_min = R3 / np.log2(1.0 + snr3)
    assert abs(snr3 - 1000.0) < 1e-9
    assert abs(B3_min / 1e6 - 100.329) < 1e-2
    print(f"Ex 3: SNR = {snr3:.1f}, log2(1001) = {np.log2(1001):.6f}, B_min = {B3_min/1e6:.4f} MHz")

    # Ex 4: x(t) = A e^{-a t} u(t), numerical test with A=3, a=2
    A, a = 3.0, 2.0
    E4_num, _ = integrate.quad(lambda t: (A * np.exp(-a * t)) ** 2, 0.0, np.inf)
    E4_exact = A ** 2 / (2.0 * a)
    assert abs(E4_num - E4_exact) < 1e-10
    # Two-sided integral diverges: check partial integrals grow exponentially
    E4_neg = (A ** 2 / (2.0 * a)) * (np.exp(2 * a * 5.0) - 1.0)
    assert E4_neg > 1e8
    print(f"Ex 4 (causal, A=3, a=2): E_x = {E4_num:.6f} (exact {E4_exact:.6f}), two-sided diverges.")

    # Ex 5: x(t) = A e^{j(2pi f0 t + theta)}, numerical test with A = 2 + 1.5j
    Ac = 2.0 + 1.5j
    f0, theta = 5.0, 0.7
    T_win = 10.0
    P5_num, _ = integrate.quad(lambda t: abs(Ac * np.exp(1j * (2 * np.pi * f0 * t + theta))) ** 2,
                               -T_win / 2, T_win / 2)
    P5_num /= T_win
    assert abs(P5_num - abs(Ac) ** 2) < 1e-10
    print(f"Ex 5 (A=2+1.5j): |A|^2 = {abs(Ac)**2:.4f}, numeric P_x = {P5_num:.4f}")

    # Ex 6: x(t) = K t^{-1/4} u(t)
    K = 2.0
    # Integral from 0 to T is 2 * K^2 * sqrt(T)
    for T in [1e2, 1e4, 1e6]:
        E_T = 2.0 * K ** 2 * np.sqrt(T)
        P_T = (1.0 / T) * (2.0 * K ** 2 * np.sqrt(T / 2.0))
        assert abs(P_T - np.sqrt(2.0) * K ** 2 / np.sqrt(T)) < 1e-12
    print(f"Ex 6: E_x -> inf as 2|K|^2 sqrt(T); P_x = sqrt(2)|K|^2/sqrt(T) -> 0 (NEITHER).")

    # Ex 7(a): g(t) = 2 on [-1, 0), 2 e^{-t/2} on [0, inf)
    E7a_1, _ = integrate.quad(lambda t: 4.0, -1.0, 0.0)
    E7a_2, _ = integrate.quad(lambda t: (2.0 * np.exp(-t / 2.0)) ** 2, 0.0, np.inf)
    E7a = E7a_1 + E7a_2
    assert abs(E7a - 8.0) < 1e-10
    print(f"Ex 7(a): E_g = {E7a_1:.4f} + {E7a_2:.4f} = {E7a:.4f}")

    # Ex 7(b): Periodic sawtooth g(t) = t on (-1, 1), T0 = 2
    P7b, _ = integrate.quad(lambda t: t ** 2, -1.0, 1.0)
    P7b /= 2.0
    assert abs(P7b - 1.0 / 3.0) < 1e-10
    print(f"Ex 7(b): P_g = {P7b:.6f} (exact 1/3)")

    # Ex 8:
    # x1(t) = sin(2pi t) -> power signal, P = 0.5
    P8_1, _ = integrate.quad(lambda t: np.sin(2 * np.pi * t) ** 2, 0.0, 1.0)
    assert abs(P8_1 - 0.5) < 1e-10
    # x2(t) = sin(2pi t) e^{-|t|} -> energy signal
    E8_2, _ = integrate.quad(lambda t: (np.sin(2 * np.pi * t) * np.exp(-abs(t))) ** 2, -np.inf, np.inf, limit=200)
    E8_2_exact = (2.0 * np.pi ** 2) / (1.0 + 4.0 * np.pi ** 2)
    assert abs(E8_2 - E8_2_exact) < 1e-7
    # x3(t) = e^{-t^2} -> energy signal
    E8_3, _ = integrate.quad(lambda t: np.exp(-2.0 * t ** 2), -np.inf, np.inf)
    E8_3_exact = np.sqrt(np.pi / 2.0)
    assert abs(E8_3 - E8_3_exact) < 1e-10
    # x4(t) = t e^{-|t|} -> energy signal
    E8_4, _ = integrate.quad(lambda t: (t * np.exp(-abs(t))) ** 2, -np.inf, np.inf)
    E8_4_exact = 0.5
    assert abs(E8_4 - E8_4_exact) < 1e-10
    print(f"Ex 8: P_x1={P8_1:.4f}, E_x2={E8_2:.6f} (exact {E8_2_exact:.6f}), "
          f"E_x3={E8_3:.6f} (exact {E8_3_exact:.6f}), E_x4={E8_4:.6f} (exact {E8_4_exact:.6f})")

    # Ex 9: Autocorrelation of A cos(2pi f0 t + phi)
    A9, f9, phi9 = 4.0, 3.0, 1.2
    T0_9 = 1.0 / f9
    for tau in [0.0, 0.05, 0.125, 1.0 / 6.0]:
        Rx_num, _ = integrate.quad(
            lambda t: A9 * np.cos(2 * np.pi * f9 * t + phi9) * A9 * np.cos(2 * np.pi * f9 * (t + tau) + phi9),
            0.0, T0_9
        )
        Rx_num /= T0_9
        Rx_exact = 0.5 * A9 ** 2 * np.cos(2 * np.pi * f9 * tau)
        assert abs(Rx_num - Rx_exact) < 1e-10
    print(f"Ex 9 (A=4, f0=3, phi=1.2): Verified R_x(tau) = (A^2/2)cos(2pi f0 tau), P_x = R_x(0) = {0.5*A9**2:.2f}")


# ---------------------------------------------------------------------------
# Ex 7 Prompt SVG: (a) pulse + decaying exp, (b) periodic sawtooth
# ---------------------------------------------------------------------------
def make_ex07_prompt():
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8.2, 5.2), gridspec_kw={"height_ratios": [1.05, 1.0]})

    # (a) g(t) = 2 on [-1, 0), 2 e^{-t/2} on [0, inf)
    t_left = np.array([-2.2, -1.0, -1.0, 0.0])
    g_left = np.array([0.0, 0.0, 2.0, 2.0])
    t_right = np.linspace(0.0, 6.2, 300)
    g_right = 2.0 * np.exp(-t_right / 2.0)

    ax1.axhline(0, color="#475569", linewidth=1.1, zorder=1)
    ax1.axvline(0, color="#475569", linewidth=1.1, zorder=1)
    ax1.plot(t_left, g_left, color="#2563eb", linewidth=2.4, zorder=3)
    ax1.plot(t_right, g_right, color="#2563eb", linewidth=2.4, zorder=3)
    ax1.fill_between([-1.0, 0.0], 0, 2.0, color="#2563eb", alpha=0.10, zorder=2)
    ax1.fill_between(t_right, 0, g_right, color="#2563eb", alpha=0.10, zorder=2)

    ax1.text(2.05, 1.15, r"$2e^{-t/2}$", fontsize=11, color="#1d4ed8", fontweight="bold",
             ha="left", va="center")
    ax1.scatter([0.0], [2.0], s=32, color="#2563eb", zorder=4)
    ax1.set_xlim(-2.4, 6.5)
    ax1.set_ylim(-0.35, 2.55)
    ax1.set_xticks([-1, 0, 2, 4, 6])
    ax1.set_yticks([0, 1, 2])
    ax1.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
    ax1.set_ylabel(r"$g(t)$")
    ax1.set_xlabel(r"$t$")
    ax1.set_title(r"(a)  $g(t) = 2$ for $-1 \leq t < 0$,  $g(t) = 2e^{-t/2}$ for $t \geq 0$")

    # (b) Periodic sawtooth g(t) = t on (-1, 1), T0 = 2
    ax2.axhline(0, color="#475569", linewidth=1.1, zorder=1)
    ax2.axvline(0, color="#475569", linewidth=1.1, zorder=1)
    centers = [-4, -2, 0, 2, 4]
    for i, c in enumerate(centers):
        tc = np.linspace(c - 1, c + 1, 2)
        gc = np.array([-1.0, 1.0])
        ax2.plot(tc, gc, color="#059669", linewidth=2.3, zorder=3)
        if i < len(centers) - 1:
            ax2.plot([c + 1, c + 1], [1.0, -1.0], color="#059669", linewidth=1.5, linestyle="--", zorder=2)

    # Indicate outer continuation
    ax2.text(-4.85, 0.25, r"$\cdots$", fontsize=16, color="#047857", ha="center", va="center")
    ax2.text(4.85, 0.25, r"$\cdots$", fontsize=16, color="#047857", ha="center", va="center")
    ax2.axhline(1.0, color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)
    ax2.axhline(-1.0, color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)

    ax2.set_xlim(-5.2, 5.2)
    ax2.set_ylim(-1.45, 1.48)
    ax2.set_xticks([-4, -3, -2, -1, 0, 1, 2, 3, 4])
    ax2.set_yticks([-1, 0, 1])
    ax2.grid(True, axis="x", linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
    ax2.set_ylabel(r"$g(t)$")
    ax2.set_xlabel(r"$t$")
    ax2.set_title(r"(b)  Periodic Sawtooth Wave: $g(t) = t$ on $(-1, 1)$, period $T_0 = 2$")

    fig.tight_layout(h_pad=1.6)
    save_svg(fig, "ex01_p7_prompt.svg")


# ---------------------------------------------------------------------------
# Ex 10: Right-triangle signal x(t) = 1 - t/3 on [0, 3]
# ---------------------------------------------------------------------------
def x10_eval(u):
    u = np.asarray(u, dtype=float)
    return np.where((u >= 0.0) & (u <= 3.0), 1.0 - u / 3.0, 0.0)


def make_ex10_figs():
    # Prompt SVG: original x(t)
    fig, ax = plt.subplots(figsize=(6.2, 3.2))
    ax.axhline(0, color="#475569", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#475569", linewidth=1.1, zorder=1)
    tx = np.array([-1.0, 0.0, 0.0, 3.0, 4.0])
    yx = np.array([0.0, 0.0, 1.0, 0.0, 0.0])
    ax.plot(tx, yx, color="#2563eb", linewidth=2.6, zorder=3)
    ax.fill_between([0.0, 3.0], [1.0, 0.0], 0.0, color="#2563eb", alpha=0.12, zorder=2)
    ax.scatter([0.0, 3.0], [1.0, 0.0], s=42, color="#1d4ed8", zorder=4)
    ax.set_xlim(-1.2, 4.2)
    ax.set_ylim(-0.28, 1.38)
    ax.set_xticks([-1, 0, 1, 2, 3, 4])
    ax.set_yticks([0, 0.5, 1])
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)
    ax.set_xlabel(r"$t$")
    ax.set_ylabel(r"$x(t)$")
    ax.set_title(r"Original Signal $x(t) = 1 - t/3$ for $0 \leq t \leq 3$")
    save_svg(fig, "ex01_p10_prompt.svg")

    # Verify transformed corners explicitly
    transforms = [
        (r"(a)  $x(-t)$", lambda t: -t, [-3.0, 0.0], [(-3.0, 0.0), (0.0, 1.0)],
         [(-4.0, 0.0), (-3.0, 0.0), (0.0, 1.0), (0.0, 0.0), (1.0, 0.0)], (-4.0, 1.2), [-3, -2, -1, 0, 1], "#2563eb"),
        (r"(b)  $x(t + 2)$", lambda t: t + 2, [-2.0, 1.0], [(-2.0, 1.0), (1.0, 0.0)],
         [(-3.2, 0.0), (-2.0, 0.0), (-2.0, 1.0), (1.0, 0.0), (2.2, 0.0)], (-3.2, 2.2), [-3, -2, -1, 0, 1, 2], "#059669"),
        (r"(c)  $x(2t + 2)$", lambda t: 2 * t + 2, [-1.0, 0.5], [(-1.0, 1.0), (0.5, 0.0)],
         [(-2.0, 0.0), (-1.0, 0.0), (-1.0, 1.0), (0.5, 0.0), (1.6, 0.0)], (-2.0, 1.6), [-2, -1, -0.5, 0, 0.5, 1, 1.5], "#7c3aed"),
        (r"(d)  $x(1 - 3t)$", lambda t: 1 - 3 * t, [-2.0 / 3.0, 1.0 / 3.0], [(-2.0 / 3.0, 0.0), (1.0 / 3.0, 1.0)],
         [(-1.5, 0.0), (-2.0 / 3.0, 0.0), (1.0 / 3.0, 1.0), (1.0 / 3.0, 0.0), (1.2, 0.0)], (-1.4, 1.1), [-1, -2/3, 0, 1/3, 1], "#d97706"),
    ]
    for title, f, (t0, t1), corners, poly, xlim, xticks, col in transforms:
        for (tc, yc) in corners:
            u = f(tc)
            assert abs(x10_eval(u) - yc) < 1e-10, f"Ex10 mismatch {title} at t={tc}: {x10_eval(u)} vs {yc}"
        # Midpoint check
        tm = 0.5 * (t0 + t1)
        assert abs(x10_eval(f(tm)) - 0.5) < 1e-10, f"Ex10 midpoint mismatch {title}"
    print("Ex 10: Verified all 4 transformed triangle corner points and midpoints.")

    fig, axes = plt.subplots(2, 2, figsize=(9.4, 6.0))
    for ax, (title, f, (t0, t1), corners, poly, xlim, xticks, col) in zip(axes.flat, transforms):
        px = [p[0] for p in poly]
        py = [p[1] for p in poly]
        ax.axhline(0, color="#475569", linewidth=1.0, zorder=1)
        ax.axvline(0, color="#475569", linewidth=1.0, zorder=1)
        ax.plot(px, py, color=col, linewidth=2.5, zorder=3)
        fill_x = [c[0] for c in corners]
        fill_y = [c[1] for c in corners]
        ax.fill_between(fill_x, fill_y, 0.0, color=col, alpha=0.13, zorder=2)

        for (cx, cy) in corners:
            ax.scatter([cx], [cy], s=44, color=col, edgecolor="#ffffff", linewidth=1.0, zorder=5)
            # Clean fractional label
            if abs(cx + 2/3) < 1e-6:
                lbl_x = "-2/3"
            elif abs(cx - 1/3) < 1e-6:
                lbl_x = "1/3"
            else:
                lbl_x = f"{cx:g}"
            dy = 0.14 if cy > 0.5 else 0.13
            ax.text(cx, cy + dy, f"({lbl_x}, {cy:g})", fontsize=8.5, fontweight="bold",
                    color="#0f172a", ha="center", va="bottom",
                    bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="none", alpha=0.82),
                    zorder=6)

        ax.set_xlim(*xlim)
        ax.set_ylim(-0.24, 1.42)
        ax.set_xticks(xticks)
        if title.startswith("(d)"):
            ax.set_xticklabels([r"$-1$", r"$-\frac{2}{3}$", r"$0$", r"$\frac{1}{3}$", r"$1$"])
        ax.set_yticks([0, 0.5, 1])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
        ax.set_xlabel(r"$t$")
        ax.set_ylabel("Amplitude")
        ax.set_title(title)

    fig.suptitle(r"Exercise 10: Transformed Versions of $x(t)$", fontsize=12.5, fontweight="bold", y=1.01)
    fig.tight_layout(h_pad=1.6, w_pad=1.5)
    save_svg(fig, "ex01_p10_sol.svg")


# ---------------------------------------------------------------------------
# Ex 11: Piecewise linear g(t): (6,-1) -> (12,0) -> (15,0.5) -> (24,0)
# ---------------------------------------------------------------------------
def g11_eval(u):
    u = np.asarray(u, dtype=float)
    out = np.zeros_like(u)
    m1 = (u >= 6.0) & (u <= 15.0)
    m2 = (u > 15.0) & (u <= 24.0)
    out[m1] = (u[m1] - 12.0) / 6.0
    out[m2] = (24.0 - u[m2]) / 18.0
    return out


def make_ex11_figs():
    # Prompt SVG: original g(t)
    fig, ax = plt.subplots(figsize=(7.6, 3.3))
    ax.axhline(0, color="#475569", linewidth=1.1, zorder=1)
    ax.axvline(0, color="#475569", linewidth=1.1, zorder=1)
    tx = [0.0, 6.0, 6.0, 12.0, 15.0, 24.0, 27.0]
    ty = [0.0, 0.0, -1.0, 0.0, 0.5, 0.0, 0.0]
    ax.plot(tx, ty, color="#2563eb", linewidth=2.5, zorder=3)
    ax.fill_between([6, 12], [-1, 0], 0, color="#dc2626", alpha=0.10, zorder=2)
    ax.fill_between([12, 15, 24], [0, 0.5, 0], 0, color="#2563eb", alpha=0.12, zorder=2)
    ax.plot([6, 15], [0.5, 0.5], color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)
    ax.plot([15, 15], [0.0, 0.5], color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)
    ax.plot([0, 6], [-1.0, -1.0], color="#94a3b8", linestyle=":", linewidth=0.9, zorder=1)

    for cx, cy, oy, va in [(6, -1, -0.14, "top"), (12, 0, -0.14, "top"), (15, 0.5, 0.12, "bottom"), (24, 0, 0.12, "bottom")]:
        ax.scatter([cx], [cy], s=42, color="#1d4ed8", edgecolor="#ffffff", linewidth=1.0, zorder=5)
        ax.text(cx, cy + oy, f"({cx}, {cy:g})", fontsize=8.8, fontweight="bold", color="#0f172a", ha="center", va=va)

    ax.set_xlim(-1.5, 28.0)
    ax.set_ylim(-1.42, 0.92)
    ax.set_xticks([0, 6, 12, 15, 24])
    ax.set_yticks([-1, 0, 0.5])
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
    ax.set_xlabel(r"$t$")
    ax.set_ylabel(r"$g(t)$")
    ax.set_title(r"Original Signal $g(t)$: $(6,-1) \to (12,0) \to (15,0.5) \to (24,0)$")
    save_svg(fig, "ex01_p11_prompt.svg")

    # Transformed plots
    specs = [
        (r"(a)  $g(t - 4)$  [shift right 4]", lambda t: t - 4,
         [10, 16, 19, 28], [-1, 0, 0.5, 0],
         [6, 10, 10, 16, 19, 28, 31], [0, 0, -1, 0, 0.5, 0, 0], (0, 31), [0, 10, 16, 19, 28], "#2563eb"),
        (r"(b)  $g(t + 6)$  [shift left 6]", lambda t: t + 6,
         [0, 6, 9, 18], [-1, 0, 0.5, 0],
         [-3, 0, 0, 6, 9, 18, 21], [0, 0, -1, 0, 0.5, 0, 0], (-3, 21), [0, 6, 9, 18], "#059669"),
        (r"(c)  $g(3t)$  [compress by 3]", lambda t: 3 * t,
         [2, 4, 5, 8], [-1, 0, 0.5, 0],
         [0, 2, 2, 4, 5, 8, 9.5], [0, 0, -1, 0, 0.5, 0, 0], (-0.5, 9.5), [0, 2, 4, 5, 8], "#7c3aed"),
        (r"(d)  $g(6 - t)$  [reverse, shift right 6]", lambda t: 6 - t,
         [-18, -9, -6, 0], [0, 0.5, 0, -1],
         [-21, -18, -9, -6, 0, 0, 3], [0, 0, 0.5, 0, -1, 0, 0], (-21, 3.5), [-18, -9, -6, 0], "#d97706"),
    ]
    for title, f, cxs, cys, px, py, xlim, xticks, col in specs:
        for cx, cy in zip(cxs, cys):
            assert abs(g11_eval(f(cx)) - cy) < 1e-10, f"Ex11 mismatch {title} at t={cx}: {g11_eval(f(cx))} vs {cy}"
    print("Ex 11: Verified all 4 transformed piecewise-linear corner points.")

    fig, axes = plt.subplots(2, 2, figsize=(10.0, 6.4))
    for ax, (title, f, cxs, cys, px, py, xlim, xticks, col) in zip(axes.flat, specs):
        ax.axhline(0, color="#475569", linewidth=1.0, zorder=1)
        ax.axvline(0, color="#475569", linewidth=1.0, zorder=1)
        ax.plot(px, py, color=col, linewidth=2.4, zorder=3)
        # Positive & negative shading from polygon vertices
        tx_arr = np.linspace(min(cxs), max(cxs), 400)
        ty_arr = g11_eval(f(tx_arr))
        ax.fill_between(tx_arr, np.maximum(ty_arr, 0), 0, color=col, alpha=0.13, zorder=2)
        ax.fill_between(tx_arr, np.minimum(ty_arr, 0), 0, color="#dc2626", alpha=0.10, zorder=2)

        for cx, cy in zip(cxs, cys):
            ax.scatter([cx], [cy], s=40, color=col, edgecolor="#ffffff", linewidth=1.0, zorder=5)
            if cy < -0.5:
                oy, va = -0.14, "top"
            elif cy > 0.2:
                oy, va = 0.12, "bottom"
            else:
                oy, va = (0.14, "bottom") if (cx == min(cxs) and title.startswith("(d)")) else (-0.15, "top")
            # Avoid clipping x=0 on (b) and (d)
            ha = "center"
            if title.startswith("(b)") and cx == 0:
                ha = "left"
            if title.startswith("(d)") and cx == 0:
                ha = "right"
            ax.text(cx, cy + oy, f"({cx:g}, {cy:g})", fontsize=8.1, fontweight="bold",
                    color="#0f172a", ha=ha, va=va,
                    bbox=dict(boxstyle="round,pad=0.10", facecolor="#ffffff", edgecolor="none", alpha=0.80),
                    zorder=6)

        ax.set_xlim(*xlim)
        ax.set_ylim(-1.42, 0.96)
        ax.set_xticks(xticks)
        ax.set_yticks([-1, 0, 0.5])
        ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.8, zorder=0)
        ax.set_xlabel(r"$t$")
        ax.set_ylabel("Amplitude")
        ax.set_title(title, fontsize=10.5)

    fig.suptitle(r"Exercise 11: Transformed Versions of $g(t)$", fontsize=12.5, fontweight="bold", y=1.01)
    fig.tight_layout(h_pad=1.6, w_pad=1.5)
    save_svg(fig, "ex01_p11_sol.svg")


# ---------------------------------------------------------------------------
# Ex 12: 9-row waveform gallery for u_T = (10011100), R_b = 1 Mbps (T_b = 1 us)
# ---------------------------------------------------------------------------
def make_ex12_waveforms():
    bits = [1, 0, 0, 1, 1, 1, 0, 0]
    pairs = ["10", "01", "11", "00"]
    N_bits = len(bits)
    samples_per_bit = 200
    t = np.linspace(0, N_bits, N_bits * samples_per_bit, endpoint=False)
    bit_idx = np.floor(t).astype(int)
    t_in_bit = t - bit_idx
    pair_idx = np.floor(t / 2.0).astype(int)
    t_in_pair = t - 2.0 * pair_idx

    # Verify bit duration and symbol duration
    Tb = 1.0  # us (Rb = 1 Mbps)
    Ts = 2.0 * Tb  # 2 us for 4-ary schemes (k = 2)
    assert len(bits) == 8 and len(pairs) == 4

    # 1. Bi-NRZ: 1 -> +1, 0 -> -1
    bi_nrz = np.array([1.0 if bits[i] == 1 else -1.0 for i in bit_idx])
    # 2. Uni-NRZ: 1 -> +1, 0 -> 0
    uni_nrz = np.array([1.0 if bits[i] == 1 else 0.0 for i in bit_idx])
    # 3. Bi-RZ (printed "Bi-NZ" on slide): 1 -> +1 (first half), 0 -> -1 (first half)
    bi_rz = np.where(t_in_bit < 0.5, bi_nrz, 0.0)
    # 4. Uni-RZ: 1 -> +1 (first half), 0 -> 0
    uni_rz = np.where(t_in_bit < 0.5, uni_nrz, 0.0)

    # 5. 4-PAM (Gray): 00->-3, 01->-1, 11->+1, 10->+3
    pam_map = {"00": -3.0, "01": -1.0, "11": 1.0, "10": 3.0}
    pam4 = np.array([pam_map[pairs[i]] for i in pair_idx])

    # 6. 4-ASK (Gray, fc=2 MHz -> 4 cycles/symbol): 00->0, 01->1, 11->2, 10->3
    ask_map = {"00": 0.0, "01": 1.0, "11": 2.0, "10": 3.0}
    fc_ask = 2.0  # MHz * us = dimensionless cycles/us
    ask4 = np.array([ask_map[pairs[i]] for i in pair_idx]) * np.cos(2 * np.pi * fc_ask * t)

    # 7. 2-PSK (BPSK, fc=2 MHz -> 2 cycles/bit): 1->0, 0->pi
    fc_bpsk = 2.0
    bpsk = np.cos(2 * np.pi * fc_bpsk * t + np.array([0.0 if bits[i] == 1 else np.pi for i in bit_idx]))

    # 8. 4-PSK (QPSK, Gray, fc=1.5 MHz -> 3 cycles/symbol): 00->pi/4, 01->3pi/4, 11->5pi/4, 10->7pi/4
    psk_map = {"00": np.pi / 4, "01": 3 * np.pi / 4, "11": 5 * np.pi / 4, "10": 7 * np.pi / 4}
    psk_lbl = {"00": r"$\frac{\pi}{4}$", "01": r"$\frac{3\pi}{4}$", "11": r"$\frac{5\pi}{4}$", "10": r"$\frac{7\pi}{4}$"}
    fc_qpsk = 1.5
    qpsk = np.cos(2 * np.pi * fc_qpsk * t + np.array([psk_map[pairs[i]] for i in pair_idx]))

    # 9. 2-FSK (continuous phase): 1->f1=3 MHz (3 cyc/bit), 0->f0=1 MHz (1 cyc/bit)
    freq = np.array([3.0 if bits[i] == 1 else 1.0 for i in bit_idx])
    dt = t[1] - t[0]
    phase_fsk = 2 * np.pi * np.cumsum(freq) * dt
    fsk2 = np.cos(phase_fsk)

    rows = [
        ("Bi-NRZ\n(1→+A, 0→−A)", bi_nrz, (-1.45, 1.45), [-1, 0, 1], [r"$-A$", "0", r"$+A$"], "#2563eb", False, None),
        ("Uni-NRZ\n(1→+A, 0→0)", uni_nrz, (-0.35, 1.45), [0, 1], ["0", r"$+A$"], "#0284c7", False, None),
        ("Bi-RZ*\n(slide: Bi-NZ)", bi_rz, (-1.45, 1.45), [-1, 0, 1], [r"$-A$", "0", r"$+A$"], "#059669", False, None),
        ("Uni-RZ\n(50% duty)", uni_rz, (-0.35, 1.45), [0, 1], ["0", r"$+A$"], "#16a34a", False, None),
        ("4-PAM\n(Gray, " + r"$T_s=2\,\mu$s)", pam4, (-3.9, 3.9), [-3, -1, 0, 1, 3], [r"$-3A$", r"$-A$", "0", r"$+A$", r"$+3A$"], "#7c3aed", True,
         [f"{p} ({pam_map[p]:+g}A)" for p in pairs]),
        ("4-ASK\n(" + r"$f_c=2$ MHz)", ask4, (-3.7, 3.9), [-3, 0, 3], [r"$-3A$", "0", r"$+3A$"], "#9333ea", True,
         [f"{p} ({ask_map[p]:g}A)" for p in pairs]),
        ("2-PSK (BPSK)\n(" + r"$f_c=2$ MHz)", bpsk, (-1.45, 1.45), [-1, 0, 1], [r"$-A$", "0", r"$+A$"], "#d97706", False,
         [r"$0$" if b == 1 else r"$\pi$" for b in bits]),
        ("4-PSK (QPSK)\n(" + r"$f_c=1.5$ MHz)", qpsk, (-1.45, 1.55), [-1, 0, 1], [r"$-A$", "0", r"$+A$"], "#dc2626", True,
         [f"{p}: {psk_lbl[p]}" for p in pairs]),
        ("2-FSK\n(" + r"$f_1=3, f_0=1$ MHz)", fsk2, (-1.45, 1.45), [-1, 0, 1], [r"$-A$", "0", r"$+A$"], "#0f766e", False,
         [r"$f_1$" if b == 1 else r"$f_0$" for b in bits]),
    ]

    fig, axes = plt.subplots(len(rows), 1, figsize=(10.2, 11.4), sharex=True)

    # Helper for crisp vertical step edges on baseband signals
    def plot_baseband(ax, y, col):
        t_step = [t[0]]
        y_step = [y[0]]
        for k in range(1, len(t)):
            if abs(y[k] - y[k - 1]) > 1e-9:
                t_step.extend([t[k], t[k]])
                y_step.extend([y[k - 1], y[k]])
            else:
                t_step.append(t[k])
                y_step.append(y[k])
        t_step.append(8.0)
        y_step.append(y[-1])
        ax.plot(t_step, y_step, color=col, linewidth=2.0, zorder=3)
        ax.fill_between(t_step, 0, y_step, color=col, alpha=0.10, zorder=2)

    for idx, (ax, (ylabel, y, ylim, yticks, yticklabels, col, is_4ary, annotations)) in enumerate(zip(axes, rows)):
        ax.axhline(0, color="#94a3b8", linewidth=0.8, zorder=1)
        # Vertical slot grid lines
        for xline in range(0, N_bits + 1):
            if is_4ary and xline % 2 == 1:
                ax.axvline(xline, color="#e2e8f0", linestyle=":", linewidth=0.75, zorder=0)
            else:
                ax.axvline(xline, color="#94a3b8", linestyle="--", linewidth=0.85 if is_4ary else 0.75, zorder=1)

        if idx < 5:
            plot_baseband(ax, y, col)
        else:
            ax.plot(t, y, color=col, linewidth=1.65, zorder=3)

        ax.set_ylim(*ylim)
        ax.set_yticks(yticks)
        ax.set_yticklabels(yticklabels, fontsize=8.3)
        ax.set_ylabel(ylabel, fontsize=8.5, fontweight="bold", rotation=0, ha="right", va="center", labelpad=8)
        ax.set_xlim(0, N_bits)

        if idx == 0:
            for b_i, b in enumerate(bits):
                ax.text(b_i + 0.5, ylim[1] * 1.13, str(b), ha="center", va="bottom",
                        fontsize=10.5, fontweight="bold", color="#0f172a",
                        bbox=dict(boxstyle="round,pad=0.16", facecolor="#f1f5f9", edgecolor="#94a3b8", lw=0.7),
                        clip_on=False)

        if annotations is not None:
            if is_4ary:
                for p_i, ann in enumerate(annotations):
                    ax.text(2 * p_i + 1.0, ylim[1] * 0.86, ann, ha="center", va="top",
                            fontsize=7.7, fontweight="bold", color="#1e293b",
                            bbox=dict(boxstyle="round,pad=0.12", facecolor="#ffffff", edgecolor="#cbd5e1", lw=0.6, alpha=0.90),
                            zorder=5)
            else:
                for b_i, ann in enumerate(annotations):
                    ax.text(b_i + 0.5, ylim[1] * 0.90, ann, ha="center", va="top",
                            fontsize=7.7, fontweight="bold", color="#1e293b",
                            bbox=dict(boxstyle="round,pad=0.08", facecolor="#ffffff", edgecolor="none", alpha=0.82),
                            zorder=5)

    axes[-1].set_xticks(range(0, N_bits + 1))
    axes[-1].set_xticklabels([f"{i}" for i in range(0, N_bits + 1)])
    axes[-1].set_xlabel(r"Time $t$ [$\mu$s]   ($T_b = 1\,\mu$s, $T_s = 2\,\mu$s for 4-ary schemes)")

    fig.suptitle(r"Exercise 12: Waveforms for $\mathbf{u}_T = (10011100\dots)$, $R_b = 1$ Mbps"
                 "\n(*Bi-NZ on the slide is a typo for Bi-RZ)",
                 fontsize=12.0, fontweight="bold", y=0.995)
    fig.subplots_adjust(left=0.18, right=0.98, top=0.915, bottom=0.06, hspace=0.22)
    save_svg(fig, "ex01_p12_waveforms.svg")
    print("Ex 12: Generated 9-row waveform gallery ex01_p12_waveforms.svg.")


if __name__ == "__main__":
    verify_calculations()
    make_ex07_prompt()
    make_ex10_figs()
    make_ex11_figs()
    make_ex12_waveforms()
    print("All Solver 1 checks and SVGs completed successfully.")
