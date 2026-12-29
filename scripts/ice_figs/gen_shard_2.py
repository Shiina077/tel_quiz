"""Generate crisp vector SVG constellations and numerically verify all basis
orthonormality, signal reconstruction, and Parseval energy identities for
Exercise_02E (1).pdf Part I (Ex 1-12, pages 4-15).

Outputs under tel_quiz/images/written_ice/:
  - ex02_p5_binrz.svg
  - ex02_p6_uninrz.svg
  - ex02_p7_birz.svg
  - ex02_p8_4pam.svg
  - ex02_p9_4ask.svg
  - ex02_p10_2psk.svg
  - ex02_p11_4psk.svg
  - ex02_p12_2fsk.svg
"""

from pathlib import Path
import numpy as np
from scipy.integrate import quad
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Arc, FancyArrowPatch

OUT_DIR = Path(__file__).resolve().parents[2] / "images" / "written_ice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Global styling: crisp vector paths, white backgrounds, clean sans-serif font
plt.rcParams.update({
    "svg.fonttype": "path",
    "font.family": "DejaVu Sans",
    "font.size": 10.5,
    "axes.titlesize": 11.8,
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
    fig.savefig(
        path,
        format="svg",
        bbox_inches="tight",
        pad_inches=0.18,
        facecolor="#ffffff",
    )
    plt.close(fig)
    print(f"Wrote {path.name} ({path.stat().st_size:,} bytes)")


# ---------------------------------------------------------------------------
# Numerical Verification via scipy.integrate.quad (Ex 1-12)
# ---------------------------------------------------------------------------
def ip(f, g, T, limit=250):
    val, _ = quad(lambda t: f(t) * g(t), 0.0, T, limit=limit)
    return val


def verify_set(name, basis, signals, vecs, T, expected_Es=None, expected_Eb=None, tol=1e-9):
    # 1. Orthonormality of basis
    for j, bj in enumerate(basis):
        norm_sq = ip(bj, bj, T)
        assert abs(norm_sq - 1.0) < tol, f"[{name}] ||b_{j+1}||^2 = {norm_sq} != 1"
    for i in range(len(basis)):
        for j in range(i + 1, len(basis)):
            cross = ip(basis[i], basis[j], T)
            assert abs(cross) < tol, f"[{name}] <b_{i+1}, b_{j+1}> = {cross} != 0"

    # 2. Reconstruction & Parseval energy identity
    energies_td = []
    energies_vec = []
    for k, (sk, vk) in enumerate(zip(signals, vecs)):
        assert len(vk) == len(basis), f"[{name}] vec dim mismatch for s_{k+1}"
        # Projection check: <sk, bj> == vk[j]
        for j, bj in enumerate(basis):
            proj = ip(sk, bj, T)
            assert abs(proj - vk[j]) < tol, (
                f"[{name}] <s_{k+1}, b_{j+1}> = {proj} != {vk[j]}"
            )
        # Reconstruction error
        def recon(t, _vk=vk):
            return sum(c * bj(t) for c, bj in zip(_vk, basis))
        err_sq, _ = quad(lambda t: (sk(t) - recon(t)) ** 2, 0.0, T, limit=250)
        assert err_sq < tol, f"[{name}] recon error for s_{k+1} = {err_sq}"

        # Parseval energy identity
        e_td = ip(sk, sk, T)
        e_vec = float(np.sum(np.square(vk)))
        assert abs(e_td - e_vec) < tol, (
            f"[{name}] Parseval mismatch s_{k+1}: {e_td} vs {e_vec}"
        )
        energies_td.append(e_td)
        energies_vec.append(e_vec)

    # 3. Equiprobable Es and Eb
    Es = float(np.mean(energies_td))
    m = len(signals)
    k_bits = np.log2(m)
    Eb = Es / k_bits if k_bits > 0 else float("nan")
    if expected_Es is not None:
        assert abs(Es - expected_Es) < tol, f"[{name}] Es = {Es} != {expected_Es}"
    if expected_Eb is not None:
        assert abs(Eb - expected_Eb) < tol, f"[{name}] Eb = {Eb} != {expected_Eb}"

    eb_str = f"{Eb:.6f}" if np.isfinite(Eb) else "n/a"
    print(
        f"PASS {name:24s} | N={len(basis)} m={m} | "
        f"Es={Es:.6f} | Eb={eb_str} | energies={[round(e, 4) for e in energies_vec]}"
    )


def run_verifications():
    T = 1.7
    V = 2.3
    A = 1.9
    n = 3
    f0 = n / T

    # Pulse helpers on [0, T]
    def pT(t):
        return 1.0 if 0.0 <= t <= T else 0.0

    def pHalf(t):
        return 1.0 if 0.0 <= t <= 0.5 * T else 0.0

    # Basis functions
    def b_bb(t):
        return pT(t) / np.sqrt(T)

    def b_rz(t):
        return np.sqrt(2.0 / T) * pHalf(t)

    def b_cos(f):
        return lambda t: np.sqrt(2.0 / T) * pT(t) * np.cos(2.0 * np.pi * f * t)

    def b_sin(f):
        return lambda t: np.sqrt(2.0 / T) * pT(t) * np.sin(2.0 * np.pi * f * t)

    # Ex 1: {+P_T, -P_T}
    verify_set(
        "Ex01_baseband_antipodal",
        [b_bb],
        [lambda t: +pT(t), lambda t: -pT(t)],
        [(+np.sqrt(T),), (-np.sqrt(T),)],
        T,
        expected_Es=T,
        expected_Eb=T,
    )

    # Ex 2: {0, +P_T} (skip zero signal s1)
    verify_set(
        "Ex02_skip_zero",
        [b_bb],
        [lambda t: 0.0, lambda t: +pT(t)],
        [(0.0,), (+np.sqrt(T),)],
        T,
        expected_Es=0.5 * T,
        expected_Eb=0.5 * T,
    )

    # Ex 3: {+P_T cos, -P_T cos}
    verify_set(
        "Ex03_passband_antipodal",
        [b_cos(f0)],
        [
            lambda t: +pT(t) * np.cos(2.0 * np.pi * f0 * t),
            lambda t: -pT(t) * np.cos(2.0 * np.pi * f0 * t),
        ],
        [(+np.sqrt(T / 2.0),), (-np.sqrt(T / 2.0),)],
        T,
        expected_Es=0.5 * T,
        expected_Eb=0.5 * T,
    )

    # Ex 4a, 4b, 4c: basis orthonormality
    verify_set("Ex04a_basis", [b_bb], [b_bb], [(1.0,)], T)
    verify_set("Ex04b_basis", [b_cos(f0)], [b_cos(f0)], [(1.0,)], T)
    verify_set(
        "Ex04c_basis_IQ",
        [b_cos(f0), b_sin(f0)],
        [b_cos(f0), b_sin(f0)],
        [(1.0, 0.0), (0.0, 1.0)],
        T,
    )

    # Ex 5: Bipolar NRZ
    verify_set(
        "Ex05_Bipolar_NRZ",
        [b_bb],
        [lambda t: +V * pT(t), lambda t: -V * pT(t)],
        [(+V * np.sqrt(T),), (-V * np.sqrt(T),)],
        T,
        expected_Es=V**2 * T,
        expected_Eb=V**2 * T,
    )

    # Ex 6: Unipolar NRZ
    verify_set(
        "Ex06_Unipolar_NRZ",
        [b_bb],
        [lambda t: +V * pT(t), lambda t: 0.0],
        [(+V * np.sqrt(T),), (0.0,)],
        T,
        expected_Es=0.5 * V**2 * T,
        expected_Eb=0.5 * V**2 * T,
    )

    # Ex 7: Bipolar RZ (half-width pulse P_{T/2}(t))
    verify_set(
        "Ex07_Bipolar_RZ",
        [b_rz],
        [lambda t: +V * pHalf(t), lambda t: -V * pHalf(t)],
        [(+V * np.sqrt(T / 2.0),), (-V * np.sqrt(T / 2.0),)],
        T,
        expected_Es=0.5 * V**2 * T,
        expected_Eb=0.5 * V**2 * T,
    )

    # Ex 8: 4-PAM
    verify_set(
        "Ex08_4PAM",
        [b_bb],
        [
            lambda t: +3 * V * pT(t),
            lambda t: +1 * V * pT(t),
            lambda t: -1 * V * pT(t),
            lambda t: -3 * V * pT(t),
        ],
        [
            (+3 * V * np.sqrt(T),),
            (+1 * V * np.sqrt(T),),
            (-1 * V * np.sqrt(T),),
            (-3 * V * np.sqrt(T),),
        ],
        T,
        expected_Es=5.0 * V**2 * T,
        expected_Eb=2.5 * V**2 * T,
    )

    # Ex 9: 4-ASK
    r_v = V * np.sqrt(T / 2.0)
    verify_set(
        "Ex09_4ASK",
        [b_cos(f0)],
        [
            lambda t: +3 * V * pT(t) * np.cos(2.0 * np.pi * f0 * t),
            lambda t: +1 * V * pT(t) * np.cos(2.0 * np.pi * f0 * t),
            lambda t: -1 * V * pT(t) * np.cos(2.0 * np.pi * f0 * t),
            lambda t: -3 * V * pT(t) * np.cos(2.0 * np.pi * f0 * t),
        ],
        [(+3 * r_v,), (+1 * r_v,), (-1 * r_v,), (-3 * r_v,)],
        T,
        expected_Es=2.5 * V**2 * T,
        expected_Eb=1.25 * V**2 * T,
    )

    # Ex 10: 2-PSK
    r_a = A * np.sqrt(T / 2.0)
    verify_set(
        "Ex10_2PSK",
        [b_cos(f0)],
        [
            lambda t: +A * pT(t) * np.cos(2.0 * np.pi * f0 * t),
            lambda t: -A * pT(t) * np.cos(2.0 * np.pi * f0 * t),
        ],
        [(+r_a,), (-r_a,)],
        T,
        expected_Es=0.5 * A**2 * T,
        expected_Eb=0.5 * A**2 * T,
    )

    # Ex 11: 4-PSK (test both f0*T = n and f0*T = 2n)
    for mult, tag in [(1, "f0T=n"), (2, "f0T=2n")]:
        f_test = (mult * n) / T
        verify_set(
            f"Ex11_4PSK_{tag}",
            [b_cos(f_test), b_sin(f_test)],
            [
                lambda t, f=f_test: +A * pT(t) * np.cos(2.0 * np.pi * f * t),
                lambda t, f=f_test: +A * pT(t) * np.sin(2.0 * np.pi * f * t),
                lambda t, f=f_test: -A * pT(t) * np.cos(2.0 * np.pi * f * t),
                lambda t, f=f_test: -A * pT(t) * np.sin(2.0 * np.pi * f * t),
            ],
            [(+r_a, 0.0), (0.0, +r_a), (-r_a, 0.0), (0.0, -r_a)],
            T,
            expected_Es=0.5 * A**2 * T,
            expected_Eb=0.25 * A**2 * T,
        )

    # Ex 12: 2-FSK (both n1 != n2 AND n1 == n2!)
    for (n1, n2) in [(2, 5), (4, 4)]:
        f1, f2 = n1 / T, n2 / T
        verify_set(
            f"Ex12_2FSK_n1={n1}_n2={n2}",
            [b_cos(f1), b_sin(f2)],
            [
                lambda t, f=f1: +V * pT(t) * np.cos(2.0 * np.pi * f * t),
                lambda t, f=f2: +V * pT(t) * np.sin(2.0 * np.pi * f * t),
            ],
            [(r_v, 0.0), (0.0, r_v)],
            T,
            expected_Es=0.5 * V**2 * T,
            expected_Eb=0.5 * V**2 * T,
        )


# ---------------------------------------------------------------------------
# Plot Helpers for 1-D and 2-D Constellations
# ---------------------------------------------------------------------------
def plot_1d_constellation(
    filename,
    title,
    points,
    xlim,
    xticks,
    xtick_labels,
    axis_label,
    dmin_pair=None,
    dmin_label=None,
    footer=None,
    origin_tick=True,
):
    """Draw a clean, balanced 1-D Euclidean constellation diagram."""
    fig, ax = plt.subplots(figsize=(7.6, 2.75))
    ax.set_xlim(*xlim)
    ax.set_ylim(-0.98, 1.02)

    # Subtle vertical reference ticks/grid
    for x in xticks:
        ax.plot([x, x], [-0.09, 0.09], color="#475569", linewidth=1.2, zorder=2)

    # Main horizontal axis with arrowhead
    ax.annotate(
        "",
        xy=(xlim[1] - 0.06, 0.0),
        xytext=(xlim[0] + 0.06, 0.0),
        arrowprops=dict(arrowstyle="-|>,head_width=0.35,head_length=0.55",
                        color="#334155", linewidth=1.7),
        zorder=2,
    )
    ax.text(
        xlim[1] - 0.02, -0.02, axis_label,
        fontsize=11.5, fontweight="bold", color="#0f172a",
        ha="left", va="center",
    )

    # Origin marker
    if origin_tick:
        ax.plot([0, 0], [-0.18, 0.18], color="#64748b", linewidth=1.2, linestyle="--", zorder=1)
        ax.text(0, -0.27, r"$0$", fontsize=9.8, color="#475569", ha="center", va="top")

    # Coordinate labels directly below ticks (skip 0 if already drawn)
    for x, lbl in zip(xticks, xtick_labels):
        if abs(x) < 1e-9 and origin_tick:
            continue
        ax.text(
            x, -0.22, lbl, fontsize=10.2, color="#1e293b", ha="center", va="top",
            bbox=dict(boxstyle="round,pad=0.10", facecolor="#ffffff", edgecolor="none", alpha=0.92),
            zorder=4,
        )

    # Constellation points
    for x, sym_lbl, col, y_lbl in points:
        ax.scatter(
            [x], [0.0],
            s=195, color=col, edgecolor="#ffffff", linewidth=2.0, zorder=5,
        )
        ax.text(
            x, y_lbl, sym_lbl,
            fontsize=11.2, fontweight="bold", color=col,
            ha="center", va="bottom",
            bbox=dict(boxstyle="round,pad=0.2", facecolor="#f8fafc",
                      edgecolor=col, linewidth=0.9, alpha=0.96),
            zorder=6,
        )

    # Minimum distance double-headed arrow (dotted guides start BELOW coord labels)
    if dmin_pair is not None and dmin_label is not None:
        xa, xb = dmin_pair
        yd = -0.60
        ax.plot([xa, xa], [-0.40, yd - 0.06], color="#64748b", linestyle=":", linewidth=1.05, zorder=1)
        ax.plot([xb, xb], [-0.40, yd - 0.06], color="#64748b", linestyle=":", linewidth=1.05, zorder=1)
        ax.annotate(
            "",
            xy=(xb, yd),
            xytext=(xa, yd),
            arrowprops=dict(arrowstyle="<->,head_width=0.24,head_length=0.32",
                            color="#0f766e", linewidth=1.45),
            zorder=4,
        )
        ax.text(
            0.5 * (xa + xb), yd - 0.08, dmin_label,
            fontsize=9.6, fontweight="bold", color="#0f766e",
            ha="center", va="top",
            bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none"),
            zorder=5,
        )

    # Footer info pill
    if footer:
        ax.text(
            0.5 * (xlim[0] + xlim[1]), 0.87, footer,
            fontsize=9.2, color="#334155", ha="center", va="center",
            bbox=dict(boxstyle="round,pad=0.26", facecolor="#f1f5f9",
                      edgecolor="#cbd5e1", linewidth=0.9),
            zorder=4,
        )

    ax.set_title(title, pad=10)
    ax.axis("off")
    save_svg(fig, filename)


def make_all_figures():
    # ------------------------------------------------------------------
    # Ex 5: Bipolar NRZ
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p5_binrz.svg",
        title="Ex 5 · Bipolar NRZ Constellation (1-D Euclidean Space)",
        points=[
            (-1.0, r"$\mathbf{s}_2$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-1.85, 1.92),
        xticks=[-1.0, 0.0, 1.0],
        xtick_labels=[r"$-V\sqrt{T}$", r"$0$", r"$+V\sqrt{T}$"],
        axis_label=r"$b_1$",
        dmin_pair=(-1.0, 1.0),
        dmin_label=r"$d_{\min} = 2V\sqrt{T}$",
        footer=r"Basis: $b_1(t) = \frac{1}{\sqrt{T}}P_T(t)$   |   $E_s = E_b = V^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 6: Unipolar NRZ
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p6_uninrz.svg",
        title="Ex 6 · Unipolar NRZ Constellation (1-D Euclidean Space)",
        points=[
            (0.0, r"$\mathbf{s}_2$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-0.9, 1.85),
        xticks=[0.0, 1.0],
        xtick_labels=[r"$0$", r"$+V\sqrt{T}$"],
        axis_label=r"$b_1$",
        dmin_pair=(0.0, 1.0),
        dmin_label=r"$d_{\min} = V\sqrt{T}$",
        footer=r"Basis: $b_1(t) = \frac{1}{\sqrt{T}}P_T(t)$   |   $E_s = E_b = \frac{1}{2}V^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 7: Bipolar RZ
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p7_birz.svg",
        title="Ex 7 · Bipolar RZ Constellation (1-D Euclidean Space)",
        points=[
            (-1.0, r"$\mathbf{s}_2$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-1.85, 1.92),
        xticks=[-1.0, 0.0, 1.0],
        xtick_labels=[r"$-V\sqrt{T/2}$", r"$0$", r"$+V\sqrt{T/2}$"],
        axis_label=r"$b_1$",
        dmin_pair=(-1.0, 1.0),
        dmin_label=r"$d_{\min} = 2V\sqrt{T/2} = V\sqrt{2T}$",
        footer=r"Basis: $b_1(t) = \sqrt{\frac{2}{T}}P_{T/2}(t)$   |   $E_s = E_b = \frac{1}{2}V^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 8: 4-PAM
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p8_4pam.svg",
        title="Ex 8 · 4-PAM Constellation (1-D Euclidean Space)",
        points=[
            (-3.0, r"$\mathbf{s}_4$", "#d97706", 0.25),
            (-1.0, r"$\mathbf{s}_3$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_2$", "#059669", 0.25),
            (+3.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-4.15, 4.25),
        xticks=[-3.0, -1.0, 0.0, 1.0, 3.0],
        xtick_labels=[
            r"$-3V\sqrt{T}$", r"$-V\sqrt{T}$", r"$0$",
            r"$+V\sqrt{T}$", r"$+3V\sqrt{T}$",
        ],
        axis_label=r"$b_1$",
        dmin_pair=(1.0, 3.0),
        dmin_label=r"$d_{\min} = 2V\sqrt{T}$",
        footer=r"Basis: $b_1(t) = \frac{1}{\sqrt{T}}P_T(t)$   |   $E_s = 5V^2 T$,  $E_b = \frac{5}{2}V^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 9: 4-ASK
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p9_4ask.svg",
        title="Ex 9 · 4-ASK Constellation (1-D Passband Space)",
        points=[
            (-3.0, r"$\mathbf{s}_4$", "#d97706", 0.25),
            (-1.0, r"$\mathbf{s}_3$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_2$", "#059669", 0.25),
            (+3.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-4.2, 4.3),
        xticks=[-3.0, -1.0, 0.0, 1.0, 3.0],
        xtick_labels=[
            r"$-3V\sqrt{T/2}$", r"$-V\sqrt{T/2}$", r"$0$",
            r"$+V\sqrt{T/2}$", r"$+3V\sqrt{T/2}$",
        ],
        axis_label=r"$b_1$",
        dmin_pair=(1.0, 3.0),
        dmin_label=r"$d_{\min} = V\sqrt{2T}$",
        footer=r"Basis: $b_1(t) = \sqrt{\frac{2}{T}}P_T(t)\cos(2\pi f_0 t)$   |   $E_s = \frac{5}{2}V^2 T$,  $E_b = \frac{5}{4}V^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 10: 2-PSK
    # ------------------------------------------------------------------
    plot_1d_constellation(
        filename="ex02_p10_2psk.svg",
        title="Ex 10 · 2-PSK (BPSK) Constellation (1-D Passband Space)",
        points=[
            (-1.0, r"$\mathbf{s}_2$", "#dc2626", 0.25),
            (+1.0, r"$\mathbf{s}_1$", "#2563eb", 0.25),
        ],
        xlim=(-1.85, 1.92),
        xticks=[-1.0, 0.0, 1.0],
        xtick_labels=[r"$-A\sqrt{T/2}$", r"$0$", r"$+A\sqrt{T/2}$"],
        axis_label=r"$b_1$",
        dmin_pair=(-1.0, 1.0),
        dmin_label=r"$d_{\min} = A\sqrt{2T}$",
        footer=r"Basis: $b_1(t) = \sqrt{\frac{2}{T}}P_T(t)\cos(2\pi f_0 t)$   |   $E_s = E_b = \frac{1}{2}A^2 T$",
    )

    # ------------------------------------------------------------------
    # Ex 11: 4-PSK (2-D I/Q constellation)
    # ------------------------------------------------------------------
    fig, ax = plt.subplots(figsize=(6.4, 6.0))
    r = 1.0
    ax.set_xlim(-1.95, 2.08)
    ax.set_ylim(-1.92, 1.98)
    ax.set_aspect("equal", adjustable="box")
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)

    # Energy circle
    circ = Circle((0, 0), r, fill=False, edgecolor="#94a3b8", linestyle="--", linewidth=1.35, zorder=1)
    ax.add_patch(circ)

    # Arrowed axes
    ax.annotate("", xy=(1.82, 0), xytext=(-1.74, 0),
                arrowprops=dict(arrowstyle="-|>,head_width=0.3,head_length=0.45",
                                color="#334155", linewidth=1.4), zorder=2)
    ax.annotate("", xy=(0, 1.72), xytext=(0, -1.50),
                arrowprops=dict(arrowstyle="-|>,head_width=0.3,head_length=0.45",
                                color="#334155", linewidth=1.4), zorder=2)
    ax.text(1.86, -0.02, r"$b_1$", fontsize=11.5, fontweight="bold", color="#0f172a", ha="left", va="center")
    ax.text(0.0, 1.76, r"$b_2$", fontsize=11.5, fontweight="bold", color="#0f172a", ha="center", va="bottom")

    # Chord for d_min between s1 and s2
    ax.plot([r, 0], [0, r], color="#0f766e", linestyle="-", linewidth=1.6, zorder=3)
    ax.text(
        0.59, 0.59, r"$d_{\min} = A\sqrt{T}$",
        fontsize=9.3, fontweight="bold", color="#0f766e",
        ha="left", va="bottom",
        bbox=dict(boxstyle="round,pad=0.16", facecolor="#ffffff", edgecolor="#99f6e4", linewidth=0.8),
        zorder=4,
    )

    # Points & labels
    pts_4psk = [
        (r, 0.0, r"$\mathbf{s}_1\;(r, 0)$", "#2563eb", (0.14, -0.22), "left", "top"),
        (0.0, r, r"$\mathbf{s}_2\;(0, r)$", "#059669", (-0.14, 0.16), "right", "bottom"),
        (-r, 0.0, r"$\mathbf{s}_3\;(-r, 0)$", "#dc2626", (-0.14, -0.22), "right", "top"),
        (0.0, -r, r"$\mathbf{s}_4\;(0, -r)$", "#7c3aed", (0.14, -0.14), "left", "top"),
    ]
    for x, y, lbl, col, (dx, dy), ha, va in pts_4psk:
        ax.scatter([x], [y], s=175, color=col, edgecolor="#ffffff", linewidth=2.0, zorder=6)
        ax.text(
            x + dx, y + dy, lbl,
            fontsize=10.2, fontweight="bold", color=col,
            ha=ha, va=va,
            bbox=dict(boxstyle="round,pad=0.18", facecolor="#ffffff",
                      edgecolor=col, linewidth=0.8, alpha=0.95),
            zorder=7,
        )

    # Radius note (cleanly inside bottom margin)
    ax.text(
        0.0, -1.62,
        r"$r = \sqrt{E_s} = A\sqrt{T/2}$   |   $E_s = \frac{1}{2}A^2 T$,  $E_b = \frac{1}{4}A^2 T$",
        fontsize=9.3, color="#334155", ha="center", va="top",
        bbox=dict(boxstyle="round,pad=0.26", facecolor="#f1f5f9",
                  edgecolor="#cbd5e1", linewidth=0.9),
        zorder=5,
    )
    ax.text(
        -1.82, 1.84,
        r"$b_1(t) = \sqrt{\frac{2}{T}}P_T(t)\cos(2\pi f_0 t)$" + "\n" +
        r"$b_2(t) = \sqrt{\frac{2}{T}}P_T(t)\sin(2\pi f_0 t)$",
        fontsize=8.3, color="#475569", ha="left", va="top",
        bbox=dict(boxstyle="round,pad=0.22", facecolor="#f8fafc",
                  edgecolor="#cbd5e1", linewidth=0.8),
        zorder=5,
    )

    ax.set_xticks([-1, 0, 1])
    ax.set_xticklabels([r"$-r$", r"$0$", r"$+r$"])
    ax.set_yticks([-1, 0, 1])
    ax.set_yticklabels([r"$-r$", r"$0$", r"$+r$"])
    ax.set_title("Ex 11 · 4-PSK Constellation (2-D I/Q Signal Space)", pad=12)
    save_svg(fig, "ex02_p11_4psk.svg")

    # ------------------------------------------------------------------
    # Ex 12: 2-FSK (2-D orthogonal constellation)
    # ------------------------------------------------------------------
    fig, ax = plt.subplots(figsize=(6.3, 5.6))
    r = 1.0
    ax.set_xlim(-0.46, 1.78)
    ax.set_ylim(-0.62, 1.76)
    ax.set_aspect("equal", adjustable="box")
    ax.grid(True, linestyle=":", color="#cbd5e1", linewidth=0.85, zorder=0)

    # Quarter circle energy arc
    arc = Arc((0, 0), 2 * r, 2 * r, angle=0, theta1=0, theta2=90,
              color="#94a3b8", linestyle="--", linewidth=1.35, zorder=1)
    ax.add_patch(arc)

    # Axes
    ax.annotate("", xy=(1.54, 0), xytext=(-0.34, 0),
                arrowprops=dict(arrowstyle="-|>,head_width=0.3,head_length=0.45",
                                color="#334155", linewidth=1.4), zorder=2)
    ax.annotate("", xy=(0, 1.50), xytext=(0, -0.34),
                arrowprops=dict(arrowstyle="-|>,head_width=0.3,head_length=0.45",
                                color="#334155", linewidth=1.4), zorder=2)
    ax.text(1.58, -0.02, r"$b_1$", fontsize=11.5, fontweight="bold", color="#0f172a", ha="left", va="center")
    ax.text(0.0, 1.54, r"$b_2$", fontsize=11.5, fontweight="bold", color="#0f172a", ha="center", va="bottom")

    # Right-angle symbol at origin
    ax.plot([0.1, 0.1, 0.0], [0.0, 0.1, 0.1], color="#64748b", linewidth=1.1, zorder=2)

    # Decision boundary y = x (bisector for equiprobable 2-FSK)
    ax.plot([-0.24, 1.16], [-0.24, 1.16], color="#94a3b8", linestyle="-.", linewidth=1.15, zorder=1)
    ax.text(
        1.19, 1.16, r"boundary $b_2 = b_1$", fontsize=8.3, color="#64748b",
        ha="left", va="center",
        bbox=dict(boxstyle="round,pad=0.14", facecolor="#ffffff", edgecolor="none", alpha=0.92),
        zorder=4,
    )

    # Distance line between s1 and s2
    ax.plot([r, 0], [0, r], color="#0f766e", linewidth=1.7, zorder=3)
    ax.text(
        0.56, 0.56, r"$d_{\min} = \sqrt{2}\,r = V\sqrt{T}$",
        fontsize=9.3, fontweight="bold", color="#0f766e",
        ha="left", va="bottom",
        bbox=dict(boxstyle="round,pad=0.16", facecolor="#ffffff", edgecolor="#99f6e4", linewidth=0.8),
        zorder=4,
    )

    # Points s1, s2
    pts_2fsk = [
        (r, 0.0, r"$\mathbf{s}_1\;(V\sqrt{T/2},\, 0)$", "#2563eb", (0.04, -0.17), "center", "top"),
        (0.0, r, r"$\mathbf{s}_2\;(0,\, V\sqrt{T/2})$", "#dc2626", (0.14, 0.08), "left", "bottom"),
    ]
    for x, y, lbl, col, (dx, dy), ha, va in pts_2fsk:
        ax.scatter([x], [y], s=185, color=col, edgecolor="#ffffff", linewidth=2.0, zorder=6)
        ax.text(
            x + dx, y + dy, lbl,
            fontsize=10.1, fontweight="bold", color=col,
            ha=ha, va=va,
            bbox=dict(boxstyle="round,pad=0.18", facecolor="#ffffff",
                      edgecolor=col, linewidth=0.8, alpha=0.95),
            zorder=7,
        )

    # Basis & energy card (cleanly separated from boundary label)
    ax.text(
        0.66, -0.40,
        r"$r = V\sqrt{T/2}$   |   $E_s = E_b = \frac{1}{2}V^2 T$   ($\forall n_1, n_2 \in \mathbb{N}^*$)",
        fontsize=9.0, color="#334155", ha="center", va="top",
        bbox=dict(boxstyle="round,pad=0.24", facecolor="#f1f5f9",
                  edgecolor="#cbd5e1", linewidth=0.9),
        zorder=5,
    )
    ax.text(
        1.68, 1.66,
        r"$b_1(t) = \sqrt{\frac{2}{T}}P_T(t)\cos(2\pi f_1 t)$" + "\n" +
        r"$b_2(t) = \sqrt{\frac{2}{T}}P_T(t)\sin(2\pi f_2 t)$",
        fontsize=8.2, color="#475569", ha="right", va="top",
        bbox=dict(boxstyle="round,pad=0.2", facecolor="#f8fafc",
                  edgecolor="#cbd5e1", linewidth=0.8),
        zorder=5,
    )

    ax.set_xticks([0, 1])
    ax.set_xticklabels([r"$0$", r"$r$"])
    ax.set_yticks([0, 1])
    ax.set_yticklabels([r"$0$", r"$r$"])
    ax.set_title("Ex 12 · 2-FSK Constellation (2-D Orthogonal Signal Space)", pad=12)
    save_svg(fig, "ex02_p12_2fsk.svg")


if __name__ == "__main__":
    print("=== Numerical Verification (scipy.integrate.quad) ===")
    run_verifications()
    print("\n=== Generating Vector SVG Constellations ===")
    make_all_figures()
    print("\nALL DONE — exit 0.")
