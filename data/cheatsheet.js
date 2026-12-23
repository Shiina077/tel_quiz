// AUTO-CURATED Lecture Formula Cheat Sheet for IT4593E (ICE)
// Strictly grounded in IT4593_LectureNotes.pdf (Chapters 1–11)
// Structure: lecture presenting style + concise memory hooks, bilingual EN/VI.

window.CHEATSHEET_ICE = [
  // ================= CHAPTER 1 =================
  {
    id: "ch1-arch",
    ch: 1,
    section: "Ch 1 · §1.1–1.2",
    title: { en: "Digital Comm System & ADC Chain", vi: "Sơ đồ hệ thống truyền thông số & ADC" },
    formula: "$$u_T \\xrightarrow{\\text{Source}} \\xrightarrow{\\text{Channel}} \\xrightarrow{\\text{Mod}} s(t) \\xrightarrow{\\text{AWGN}} r(t)=s(t)+n(t) \\xrightarrow{\\text{Demod}} \\xrightarrow{\\text{Ch Dec}} \\xrightarrow{\\text{Src Dec}} u_R$$",
    memoryHook: {
      en: "Source = compress (remove redundancy). Channel = protect (add parity). ADC = Sample → Quantize → Encode.",
      vi: "Mã nguồn = nén (bỏ dư thừa). Mã kênh = bảo vệ (thêm bit chẵn lẻ). ADC = Lấy mẫu → Lượng tử → Mã hóa."
    },
    keywords: ["architecture", "block diagram", "source coding", "channel coding", "decoding", "adc", "digitization", "sơ đồ khối", "mã hóa nguồn", "mã hóa kênh", "giải mã", "số hóa", "hamming", "fhss", "bluetooth", "digital message"]
  },
  {
    id: "ch1-energy-power",
    ch: 1,
    section: "Ch 1 · §1.3",
    title: { en: "Energy vs. Power Signals", vi: "Tín hiệu năng lượng & Tín hiệu công suất" },
    formula: "$$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad P_g = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$$",
    memoryHook: {
      en: "Energy signal: $0 < E < \\infty$, $P = 0$ (finite pulse, decaying). Power signal: $0 < P < \\infty$, $E = \\infty$ (periodic, sinusoid, $e^{j\\omega t}$).",
      vi: "Tín hiệu năng lượng: $0 < E < \\infty$, $P = 0$ (xung hữu hạn, tắt dần). Tín hiệu công suất: $0 < P < \\infty$, $E = \\infty$ (tuần hoàn, sin, $e^{j\\omega t}$)."
    },
    keywords: ["energy signal", "power signal", "average power", "sawtooth", "periodic", "complex exponential", "tín hiệu năng lượng", "tín hiệu công suất", "công suất trung bình", "răng cưa", "tuần hoàn"]
  },
  {
    id: "ch1-rates",
    ch: 1,
    section: "Ch 1 · §1.4",
    title: { en: "Bit Rate, Symbol Rate & SNR", vi: "Tốc độ bit, tốc độ ký hiệu & SNR" },
    formula: "$$R_b = \\frac{1}{T_b}, \\quad R = \\frac{1}{T} = \\frac{R_b}{k}, \\quad k = \\log_2 m, \\quad \\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b}{N_0}\\,\\eta$$",
    memoryHook: {
      en: "$k$ bits ride together in 1 symbol: $T = kT_b$ (longer symbol), $R = R_b/k$ (slower baud), $\\eta = R_b/B$ [bps/Hz].",
      vi: "$k$ bit đi chung 1 ký hiệu: $T = kT_b$ (chu kỳ dài hơn), $R = R_b/k$ (tốc độ baud chậm hơn), $\\eta = R_b/B$ [bps/Hz]."
    },
    keywords: ["bit rate", "symbol rate", "baud rate", "data rate", "snr", "eb/n0", "spectral efficiency", "tốc độ bit", "tốc độ ký hiệu", "baud", "hiệu quả phổ", "m", "cardinality"]
  },

  // ================= CHAPTER 2 =================
  {
    id: "ch2-nyquist",
    ch: 2,
    section: "Ch 2 · Thm 2.1",
    title: { en: "Nyquist–Shannon Sampling Theorem", vi: "Định lý lấy mẫu Nyquist–Shannon" },
    formula: "$$f_s \\ge 2f_{\\max} \\iff T_s \\le \\frac{1}{2f_{\\max}}, \\qquad f_{\\text{Nyq}} = 2f_{\\max}$$",
    memoryHook: {
      en: "Sample at least $2\\times$ the highest frequency (after expanding $\\cos^2\\theta = \\frac{1}{2} + \\frac{1}{2}\\cos 2\\theta$!). If $f_s < 2f_{\\max}$ → aliasing & cannot reconstruct.",
      vi: "Lấy mẫu $\\ge 2\\times$ tần số cao nhất (nhớ hạ bậc $\\cos^2\\theta = \\frac{1}{2} + \\frac{1}{2}\\cos 2\\theta$!). Nếu $f_s < 2f_{\\max}$ → chồng phổ (aliasing), không khôi phục được."
    },
    keywords: ["nyquist", "shannon", "sampling", "aliasing", "undersampling", "sampling rate", "period", "lấy mẫu", "chồng phổ", "biến dạng phổ", "chu kỳ lấy mẫu", "cos^2"]
  },
  {
    id: "ch2-fourier",
    ch: 2,
    section: "Ch 2 · §2.4–2.5",
    title: { en: "Fourier Transform & Convolution Property", vi: "Biến đổi Fourier & Tính chất tích chập" },
    formula: "$$X(f) = \\int_{-\\infty}^{\\infty} x(t)e^{-j2\\pi ft}\\,dt, \\qquad \\mathcal{F}\\{\\operatorname{rect}(t/T)\\} = T\\operatorname{sinc}(fT), \\qquad x*h \\leftrightarrow X(f)H(f)$$",
    memoryHook: {
      en: "Narrow in time ↔ wide in frequency. Time convolution = frequency multiplication. Time shift → linear phase $e^{-j2\\pi f t_0}$.",
      vi: "Hẹp ở thời gian ↔ rộng ở tần số. Tích chập thời gian = nhân ở tần số. Dịch thời gian → thêm pha $e^{-j2\\pi f t_0}$."
    },
    keywords: ["fourier", "rect", "sinc", "convolution", "multiplication", "time domain", "frequency domain", "biến đổi fourier", "tích chập", "miền thời gian", "miền tần số", "low-pass", "lpf"]
  },
  {
    id: "ch2-gaussian",
    ch: 2,
    section: "Ch 2 · §2.2 & App.",
    title: { en: "Gaussian Random Variables & Sum", vi: "Biến ngẫu nhiên Gaussian & Tổng độc lập" },
    formula: "$$f_X(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}, \\qquad X_1+X_2 \\sim \\mathcal{N}(\\mu_1+\\mu_2,\\,\\sigma_1^2+\\sigma_2^2)$$",
    memoryHook: {
      en: "Independent Gaussians add means AND add variances (never add $\\sigma$ directly!). Linear transform of Gaussian stays Gaussian.",
      vi: "Tổng các biến Gaussian độc lập: cộng kỳ vọng VÀ cộng phương sai (không cộng $\\sigma$!). Biến đổi tuyến tính vẫn là Gaussian."
    },
    keywords: ["gaussian", "normal", "variance", "mean", "sum", "independent", "pdf", "chuẩn", "phương sai", "kỳ vọng", "độc lập", "nhiễu nhiệt", "thermal"]
  },

  // ================= CHAPTER 3 =================
  {
    id: "ch3-constellation",
    ch: 3,
    section: "Ch 3 · §3.1–3.4",
    title: { en: "Constellation, Cardinality & Modulation Types", vi: "Chòm sao, lực lượng $m$ & Phân loại điều chế" },
    formula: "$$\\mathcal{M}=\\{s_1,\\dots,s_m\\}, \\quad m=2^k, \\quad T=kT_b, \\quad R=\\frac{R_b}{k}$$",
    memoryHook: {
      en: "$m$ = how many distinct waveforms. PAM/ASK = amplitude; PSK = phase (constant envelope); FSK = frequency (2 carriers $f_1, f_0$).",
      vi: "$m$ = số ký hiệu/dạng sóng phân biệt. PAM/ASK = biên độ; PSK = pha (biên độ không đổi); FSK = tần số (2 sóng mang $f_1, f_0$)."
    },
    keywords: ["constellation", "cardinality", "pam", "ask", "psk", "fsk", "bpsk", "baseband", "passband", "linear modulation", "chòm sao", "lực lượng", "băng gốc", "thông dải", "điều chế tuyến tính", "carrier"]
  },
  {
    id: "ch3-labeling",
    ch: 3,
    section: "Ch 3 · §3.5–3.6",
    title: { en: "Binary Labeling, Gray Code & Pulse Shaper", vi: "Gán nhãn nhị phân, Mã Gray & Tạo dạng xung" },
    formula: "$$e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}, \\qquad d_H(v_i, v_j) = 1 \\text{ for adjacent } s_i, s_j, \\qquad s(t)=\\sum_{n} a[n]p(t-nT)$$",
    memoryHook: {
      en: "Binary labeling maps $k$-bit vectors ↔ symbols; Gray ensures adjacent symbols differ by ONLY 1 bit; Pulse shaper $p(t)$ builds the waveform.",
      vi: "Gán nhãn ánh xạ nhóm $k$ bit ↔ ký hiệu; Gray giúp 2 ký hiệu kề chỉ lệch 1 bit; Bộ tạo dạng xung $p(t)$ biến số thành sóng liên tục."
    },
    keywords: ["binary labeling", "gray", "hamming", "pulse shaper", "ber", "ser", "gán nhãn", "mã gray", "tạo dạng xung", "khoảng cách hamming", "i.i.d."]
  },

  // ================= CHAPTER 4 =================
  {
    id: "ch4-ergodic",
    ch: 4,
    section: "Ch 4 · §4.1 (eqs. 4.1–4.4)",
    title: { en: "Ergodic Process & AWGN Channel", vi: "Quá trình Ergodic & Kênh AWGN" },
    formula: "$$\\overline{X}_n = \\overline{X}, \\qquad r(t)=s(t)+n(t), \\qquad G_n(f)=\\frac{N_0}{2}, \\qquad R_n(\\tau)=\\frac{N_0}{2}\\delta(\\tau)$$",
    memoryHook: {
      en: "Ergodic = 1 long realization gives full stats (time avg = ensemble avg). White = flat PSD $N_0/2$ across all $f$. Channel $H(f)=1$ (LTI). Total noise in $B$: $N = N_0 B$.",
      vi: "Ergodic = 1 hiện thực đủ dài đủ suy ra thống kê. Trắng = PSD phẳng $N_0/2$ mọi $f$. Kênh LTI lý tưởng $H(f)=1$. Công suất nhiễu trong băng $B$: $N = N_0 B$."
    },
    keywords: ["ergodic", "awgn", "white noise", "psd", "autocorrelation", "flat", "channel", "nhiễu trắng", "mật độ phổ", "tự tương quan", "tổng công suất nhiễu", "n0/2", "thermal"]
  },
  {
    id: "ch4-basis",
    ch: 4,
    section: "Ch 4 · §4.2–4.3",
    title: { en: "Orthonormal Basis & Signal Space", vi: "Cơ sở trực chuẩn & Không gian tín hiệu" },
    formula: "$$\\int_0^T b_i(t)b_j(t)\\,dt = \\delta_{ij} = \\begin{cases} 1, & i=j \\\\ 0, & i\\ne j \\end{cases}, \\qquad d = |B| \\le m$$",
    memoryHook: {
      en: "Two mandatory rules: (1) orthogonal (inner prod $= 0$ for $i \\ne j$), (2) unit energy ($\\|b_j\\|^2 = 1$). Dimension $d \\le m$ (always count independent directions!).",
      vi: "2 điều kiện bắt buộc: (1) trực giao (tích vô hướng $= 0$ khi $i \\ne j$), (2) năng lượng đơn vị ($\\|b_j\\|^2 = 1$). Số chiều $d \\le m$."
    },
    keywords: ["orthonormal", "basis", "dimension", "signal space", "span", "unit energy", "orthogonal", "cos", "sin", "cơ sở trực chuẩn", "số chiều", "không gian tín hiệu", "độc lập tuyến tính"]
  },
  {
    id: "ch4-gram-schmidt",
    ch: 4,
    section: "Ch 4 · §4.4 (eq. 4.23)",
    title: { en: "Gram–Schmidt Algorithm", vi: "Thuật toán Gram–Schmidt" },
    formula: "$$\\tilde{b}_k(t) = s_k(t) - \\sum_{j=1}^{k-1} \\langle s_k, b_j\\rangle b_j(t), \\qquad b_k(t) = \\frac{\\tilde{b}_k(t)}{\\|\\tilde{b}_k\\|}$$",
    memoryHook: {
      en: "Subtract projections onto previous basis vectors → normalize to length 1. Drop zero residuals. Result depends on input order (not unique!).",
      vi: "Trừ hình chiếu lên các cơ sở trước → chuẩn hóa về độ dài 1. Bỏ véc-tơ dư bằng 0. Không duy nhất (tùy thứ tự xét)."
    },
    keywords: ["gram-schmidt", "gram schmidt", "algorithm", "orthogonalization", "not unique", "thuật toán", "trực chuẩn hóa", "không duy nhất"]
  },
  {
    id: "ch4-projection-parseval",
    ch: 4,
    section: "Ch 4 · §4.5",
    title: { en: "Projection Coordinates & Parseval Energy", vi: "Phép chiếu tọa độ & Bảo toàn năng lượng (Parseval)" },
    formula: "$$a_j = \\int_0^T a(t)b_j(t)\\,dt, \\qquad E_a(t)=E_a=\\sum_{j=1}^d a_j^2, \\qquad E_b = \\frac{E_s}{k} = \\frac{E_s}{\\log_2 m}$$",
    memoryHook: {
      en: "Orthonormal projection preserves energy EXACTLY: integral energy = sum of squared coords! Don't forget to square coords ($1^2+2^2=5$, NOT $\\sqrt{5}$).",
      vi: "Cơ sở trực chuẩn bảo toàn đúng năng lượng: tích phân = tổng bình phương tọa độ! Nhớ bình phương ($1^2+2^2=5$, không phải $\\sqrt{5}$)."
    },
    keywords: ["projection", "coordinates", "parseval", "energy", "eb", "es", "vector", "phép chiếu", "tọa độ", "năng lượng", "bit energy"]
  },

  // ================= CHAPTER 5 =================
  {
    id: "ch5-irrel",
    ch: 5,
    section: "Ch 5 · §5.1–5.3",
    title: { en: "Noise Decomposition & Sufficient Statistic", vi: "Phân tích nhiễu & Thống kê đủ tối thiểu" },
    formula: "$$r(t) = s(t) + n_S(t) + e(t), \\quad e(t)\\perp S, \\quad n_j \\overset{\\text{i.i.d.}}{\\sim} \\mathcal{N}\\!\\left(0,\\,\\frac{N_0}{2}\\right), \\quad r_j \\sim \\mathcal{N}\\!\\left(s_{ij},\\,\\frac{N_0}{2}\\right)$$",
    memoryHook: {
      en: "$r(t) \\notin S$, but $e(t)$ is pure independent noise outside $S$ → discard it! Vector $\\mathbf{r} = (r_1,\\dots,r_d)$ is the minimal sufficient statistic (Theorem of Irrelevance).",
      vi: "$r(t) \\notin S$, nhưng $e(t)$ chỉ là nhiễu độc lập ngoài $S$ → bỏ đi! Véc-tơ $\\mathbf{r} = (r_1,\\dots,r_d)$ là thống kê đủ tối thiểu."
    },
    keywords: ["sufficient statistic", "irrelevance", "noise projection", "residual", "i.i.d.", "thống kê đủ", "định lý không liên quan", "nhiễu độc lập", "phần dư"]
  },
  {
    id: "ch5-map-ml",
    ch: 5,
    section: "Ch 5 · §5.4–5.5",
    title: { en: "MAP vs. ML & Minimum Euclidean Distance", vi: "Tiêu chuẩn MAP, ML & Khoảng cách Euclid cực tiểu" },
    formula: "$$\\hat{s}_{\\text{MAP}} = \\arg\\max_{s_i} P(s_i|\\mathbf{r}), \\qquad \\hat{s}_{\\text{ML}} = \\arg\\max_{s_i} f(\\mathbf{r}|s_i) = \\arg\\min_{s_i\\in\\mathcal{M}} d_E^2(\\mathbf{r},\\mathbf{s}_i)$$",
    memoryHook: {
      en: "MAP needs priors $P(s_i)$ & minimizes $P(\\text{error})$. ML ignores priors (equal to MAP when equiprobable). In AWGN: $\\max$ Gaussian pdf $\\leftrightarrow \\min d_E^2$.",
      vi: "MAP cần xác suất tiên nghiệm $P(s_i)$, tối thiểu lỗi. ML bỏ qua tiên nghiệm (= MAP khi đồng xác suất). Trong AWGN: $\\max$ pdf $\\leftrightarrow \\min d_E^2$."
    },
    keywords: ["map", "ml", "maximum likelihood", "euclidean distance", "minimum distance", "prior", "joint pdf", "khả năng cực đại", "tiên nghiệm", "khoảng cách euclid", "tối thiểu"]
  },
  {
    id: "ch5-voronoi",
    ch: 5,
    section: "Ch 5 · §5.6",
    title: { en: "Voronoi Decision Regions", vi: "Vùng quyết định Voronoi" },
    formula: "$$V(s_i) = \\left\\{\\boldsymbol{\\rho}\\in\\mathbb{R}^d : d_E(\\boldsymbol{\\rho},\\mathbf{s}_i) \\le d_E(\\boldsymbol{\\rho},\\mathbf{s}_j),\\; \\forall j\\ne i\\right\\}$$",
    memoryHook: {
      en: "Boundaries = perpendicular bisectors between neighbors. Fixed by geometry (do NOT depend on $N_0$!). Higher noise only increases boundary crossings.",
      vi: "Biên = đường trung trực giữa các điểm kề. Cố định theo hình học (KHÔNG phụ thuộc $N_0$!). Nhiễu tăng chỉ làm dễ văng qua biên hơn."
    },
    keywords: ["voronoi", "region", "boundary", "bisector", "rayleigh", "fading", "vùng voronoi", "biên quyết định", "trung trực", "fading", "8-psk", "diamond", "grid"]
  },

  // ================= CHAPTER 6 =================
  {
    id: "ch6-mf",
    ch: 6,
    section: "Ch 6 · §6.1–6.3",
    title: { en: "Matched Filter & Maximum SNR", vi: "Bộ lọc phối hợp (MF) & SNR cực đại" },
    formula: "$$h(t) = s^*(T - t), \\qquad y(t) = (r * h)(t) = \\int_{-\\infty}^{\\infty} r(\\tau)h(t-\\tau)\\,d\\tau, \\qquad \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$$",
    memoryHook: {
      en: "Flip + conjugate + shift right by $T$! Always peaks at $t = T$ with $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ (notice the factor of 2 for two-sided PSD $N_0/2$!). MF does NOT eliminate noise.",
      vi: "Đảo ngược + liên hợp + dịch phải $T$! Đỉnh tại $t = T$, $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ (nhớ hệ số 2 vì PSD 2 phía là $N_0/2$!). MF không triệt hết nhiễu."
    },
    keywords: ["matched filter", "impulse response", "snr max", "ramp", "triangle", "two-sided", "convolution", "lọc phối hợp", "đáp ứng xung", "cực đại snr", "tam giác", "dốc tuyến tính", "output spectrum"]
  },
  {
    id: "ch6-conv",
    ch: 6,
    section: "Ch 6 · §6.2",
    title: { en: "LTI Convolution & Algebraic Properties", vi: "Tích chập hệ thống LTI & Tính chất đại số" },
    formula: "$$y(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t-\\tau)\\,d\\tau = \\int_{-\\infty}^{\\infty} x(t-\\tau)h(\\tau)\\,d\\tau$$",
    memoryHook: {
      en: "Commutative ($x*y = y*x$), Associative, Distributive, Identity ($x*\\delta = x$). Output spectrum of MF to $s(t)$: $Y(f) = |S(f)|^2 e^{-j2\\pi f T}$.",
      vi: "Giao hoán, Kết hợp, Phân phối, Đơn vị ($x*\\delta = x$). Phổ đầu ra bộ lọc phối hợp với $s(t)$: $Y(f) = |S(f)|^2 e^{-j2\\pi f T}$."
    },
    keywords: ["lti", "convolution", "commutative", "associative", "distributive", "identity", "tích chập", "giao hoán", "kết hợp", "phân phối", "đơn vị"]
  },
  {
    id: "ch6-receivers",
    ch: 6,
    section: "Ch 6 · §6.5–6.7 (eqs. 6.20–6.21)",
    title: { en: "Basis MF Receiver vs. Correlator Receiver", vi: "Bộ thu cơ sở MF vs. Bộ thu tương quan" },
    formula: "$$s_R = \\arg\\max_{s_i\\in\\mathcal{M}}\\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right), \\qquad \\rho_j[n] = y_j\\big((n+1)T\\big)$$",
    memoryHook: {
      en: "Basis receiver = $d$ branches (cheaper when $m \\gg d$). Correlator receiver = $m$ branches with $-\\frac{1}{2}E_{s_i}$ bias (NOT $+E_{s_i}$!). For $[nT,(n+1)T]$, sample MF at $(n+1)T$!",
      vi: "Bộ thu cơ sở = $d$ nhánh (rẻ khi $m \\gg d$). Tương quan = $m$ nhánh kèm bù $-\\frac{1}{2}E_{s_i}$ (KHÔNG phải $+E_{s_i}$!). Chu kỳ $[nT,(n+1)T]$ lấy mẫu tại $(n+1)T$!"
    },
    keywords: ["correlator", "correlation receiver", "bias", "synchronization", "multi-symbol", "basis receiver", "tương quan", "đồng bộ ký hiệu", "bộ thu", "d branches", "m branches"]
  },

  // ================= CHAPTER 7 =================
  {
    id: "ch7-ber-erfc",
    ch: 7,
    section: "Ch 7 · §7.1–7.3",
    title: { en: "Binary SER/BER & $\\mathrm{erfc}$ Function", vi: "SER/BER nhị phân & Hàm $\\mathrm{erfc}$" },
    formula: "$$P_b(e)\\big|_{\\text{antipodal}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad P_b(e)\\big|_{\\text{orthogonal}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$$",
    memoryHook: {
      en: "Antipodal (2-PSK/2-PAM) beats Orthogonal (2-FSK) by $2\\times$ power $= 3\\text{ dB}$! For 1-symbol = 1-bit ($m=2$), $\\mathrm{SER} = \\mathrm{BER}$ always. $P(n > x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x}{\\sqrt{2\\sigma^2}}\\right)$.",
      vi: "Đối cực (2-PSK/2-PAM) hơn Trực giao (2-FSK) $2\\times$ công suất $= 3\\text{ dB}$! Khi $m=2$ (1 bit/ký hiệu) thì $\\mathrm{SER} = \\mathrm{BER}$. $P(n > x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x}{\\sqrt{2\\sigma^2}}\\right)$."
    },
    keywords: ["erfc", "ber", "ser", "antipodal", "orthogonal", "3 db", "2-fsk", "2-psk", "bpsk", "đối cực", "trực giao", "xác suất lỗi"]
  },
  {
    id: "ch7-pam-energy",
    ch: 7,
    section: "Ch 7 · §7.4",
    title: { en: "$m$-PAM Average Energy & Error Rate", vi: "Năng lượng trung bình & BER của $m$-PAM" },
    formula: "$$\\bar{E}_s = \\frac{m^2 - 1}{3}\\alpha^2, \\qquad P_b(e) \\approx \\frac{m-1}{mk}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)$$",
    memoryHook: {
      en: "4-PAM levels $\\{\\pm\\alpha, \\pm 3\\alpha\\} \\to \\bar{E}_s = 5\\alpha^2$, $P_b \\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right)$. 16-PAM $\\to \\bar{E}_s = 85\\alpha^2$. Each $+1$ bit doubles $m$ and shrinks distance margin!",
      vi: "4-PAM $\\{\\pm\\alpha, \\pm 3\\alpha\\} \\to \\bar{E}_s = 5\\alpha^2$, $P_b \\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right)$. 16-PAM $\\to \\bar{E}_s = 85\\alpha^2$. Cứ thêm 1 bit thì khoảng cách thu hẹp mạnh!"
    },
    keywords: ["4-pam", "16-pam", "m-pam", "average energy", "alpha", "distance", "năng lượng trung bình", "xác suất lỗi pam"]
  },

  // ================= CHAPTER 8 =================
  {
    id: "ch8-asymptotic",
    ch: 8,
    section: "Ch 8 · §8.1–8.3",
    title: { en: "Asymptotic SER / BER & Gray Labeling", vi: "SER/BER tiệm cận & Gán nhãn Gray" },
    formula: "$$P_s(e) \\approx A_{\\min}\\,\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right), \\qquad P_b(e) \\approx \\frac{w_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right)$$",
    memoryHook: {
      en: "$A_{\\min}$ = avg # of nearest neighbors at $d_{\\min}$. $w_{\\min}$ = avg sum of Hamming distances to nearest neighbors. Gray makes $w_{\\min} = A_{\\min}$ (minimum possible BER!).",
      vi: "$A_{\\min}$ = số láng giềng gần nhất TB tại $d_{\\min}$. $w_{\\min}$ = tổng khoảng cách Hamming TB. Nhãn Gray đạt tối ưu $w_{\\min} = A_{\\min}$!"
    },
    keywords: ["asymptotic", "dmin", "amin", "wmin", "gray labeling", "non-gray", "multiplicity", "tiệm cận", "láng giềng", "nhãn gray", "hamming"]
  },
  {
    id: "ch8-psd",
    ch: 8,
    section: "Ch 8 · §8.4–8.6",
    title: { en: "Power Spectral Density (PSD) of Line Codes", vi: "Mật độ phổ công suất (PSD) của chuỗi xung" },
    formula: "$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{n=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{n}{T}\\right)\\right|^2 \\delta\\!\\left(f-\\frac{n}{T}\\right)$$",
    memoryHook: {
      en: "Zero mean ($\\mu_a = 0$, bipolar) → NO discrete DC spike! Non-zero mean (unipolar) → Dirac spikes $\\delta(f - n/T)$. Energy signal $e^{-|t|}$ has $|S(f)| = \\frac{2}{1+(2\\pi f)^2}$.",
      vi: "Kỳ vọng $\\mu_a = 0$ (lưỡng cực) → KHÔNG có xung Dirac tại DC! Đơn cực ($\\mu_a \\ne 0$) → có vạch phổ Dirac $\\delta(f - n/T)$. Với $e^{-|t|}$: $|S(f)| = \\frac{2}{1+(2\\pi f)^2}$."
    },
    keywords: ["psd", "power spectral density", "dirac", "dc", "e^-|t|", "windowed cosine", "mật độ phổ công suất", "xung dirac", "giá trị trung bình", "búp chính"]
  },

  // ================= CHAPTER 9 =================
  {
    id: "ch9-isi-nyquist",
    ch: 9,
    section: "Ch 9 · §9.2–9.4 (eqs. 9.11, 9.18, 9.21)",
    title: { en: "ISI & Nyquist Zero-ISI Criterion", vi: "Nhiễu liên ký hiệu (ISI) & Tiêu chuẩn Nyquist" },
    formula: "$$x(iT) = \\begin{cases} 1, & i=0 \\\\ 0, & i\\ne 0 \\end{cases} \\iff \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T$$",
    memoryHook: {
      en: "Time: hit $1$ at $i=0$, cross $0$ at all other $iT$. Freq: shifted copies spaced by $1/T$ sum to flat constant $T$! Min baseband BW $= 1/(2T) = R/2$.",
      vi: "Thời gian: bằng $1$ tại $i=0$, bằng $0$ tại mọi $iT$ khác. Tần số: tổng các bản sao dịch $1/T$ là hằng số $T$! Băng thông tối thiểu băng gốc $= 1/(2T) = R/2$."
    },
    keywords: ["isi", "intersymbol interference", "nyquist criterion", "zero isi", "precursor", "postcursor", "nhiễu liên ký hiệu", "tiêu chuẩn nyquist", "triệt tiêu isi", "băng thông tối thiểu", "holes"]
  },
  {
    id: "ch9-rc-rrc",
    ch: 9,
    section: "Ch 9 · §9.5–9.6 (eqs. 9.28–9.33)",
    title: { en: "Ideal LPF, Raised Cosine & Root Raised Cosine", vi: "Lọc thông thấp lý tưởng, RC & RRC" },
    formula: "$$P_{\\text{RRC}}(f) = Q_{\\text{RRC}}(f) = \\sqrt{X_{\\text{RC}}(f)}, \\qquad B_{\\text{BB}} = \\frac{R}{2}(1+\\alpha), \\qquad B_{\\text{PB}} = R(1+\\alpha)$$",
    memoryHook: {
      en: "Ideal sinc = minimum BW ($R/2$) but non-causal & infinite tails! RC smooths edges by roll-off $\\alpha \\in [0,1]$. Split as RRC at TX + RRC at RX → zero ISI + matched filter!",
      vi: "Sinc lý tưởng = băng thông nhỏ nhất ($R/2$) nhưng không nhân quả! RC làm mượt biên với hệ số cuốn $\\alpha \\in [0,1]$. Chia đôi RRC ở TX + RRC ở RX → vừa triệt ISI vừa phối hợp SNR!"
    },
    keywords: ["raised cosine", "root raised cosine", "rrc", "rc", "roll-off", "alpha", "ideal lpf", "sinc", "-3 db", "cutoff", "cốt nâng", "căn cốt nâng", "hệ số cuốn", "không nhân quả", "tần số cắt"]
  },

  // ================= CHAPTER 10 =================
  {
    id: "ch10-eye",
    ch: 10,
    section: "Ch 10 · §10.2",
    title: { en: "Eye Diagram & Time Jitter", vi: "Biểu đồ mắt & Sai lệch định thời (Jitter)" },
    formula: "$$\\text{Vertical opening} \\propto \\text{Noise Margin (SNR)}, \\qquad \\text{Horizontal opening} \\propto \\text{Timing Margin}$$",
    memoryHook: {
      en: "Wide open eye = high SNR + low ISI + easy sync. Vertical = noise immunity. Horizontal = jitter tolerance. Slope = transition speed / BW. Thickness = noise.",
      vi: "Mắt mở rộng = SNR cao + ít ISI + dễ đồng bộ. Mở dọc = biên chịu nhiễu. Mở ngang = biên chịu jitter. Độ dốc = tốc độ chuyển/BW. Độ dày nét = mức nhiễu."
    },
    keywords: ["eye diagram", "eye-diagram", "time jitter", "vertical opening", "horizontal opening", "noise margin", "biểu đồ mắt", "jitter", "độ mở mắt", "nhiễu đồng bộ", "méo dạng"]
  },
  {
    id: "ch10-pam-bw",
    ch: 10,
    section: "Ch 10 · §10.5–10.7 (eqs. 10.32–10.44)",
    title: { en: "$m$-PAM (Baseband) Bandwidth & Spectral Efficiency", vi: "Băng thông & Hiệu suất phổ $m$-PAM (Băng gốc)" },
    formula: "$$B_{\\text{BB}} = \\frac{R_b}{2k}(1+\\alpha), \\qquad \\eta_{\\text{id}} = 2k, \\qquad \\eta = \\frac{2k}{1+\\alpha}\\;[\\text{bps/Hz}]$$",
    memoryHook: {
      en: "Baseband rule: factor of $2$ in denominator! $B_{\\text{id}} = R/2 = R_b/(2k)$. Passband $m$-ASK doubles BW → $B_{\\text{PB}} = R(1+\\alpha) = \\frac{R_b}{k}(1+\\alpha)$, $\\eta_{\\text{id}} = k$.",
      vi: "Quy tắc băng gốc: có số $2$ ở mẫu! $B_{\\text{id}} = R/2 = R_b/(2k)$. Thông dải $m$-ASK gấp đôi BW → $B_{\\text{PB}} = R(1+\\alpha) = \\frac{R_b}{k}(1+\\alpha)$, $\\eta_{\\text{id}} = k$."
    },
    keywords: ["m-pam", "m-ask", "bandwidth", "spectral efficiency", "baseband", "8-pam", "16-pam", "4-pam", "2-pam", "băng thông", "hiệu quả phổ", "m-ask ít dùng"]
  },

  // ================= CHAPTER 11 =================
  {
    id: "ch11-mpsk",
    ch: 11,
    section: "Ch 11 · §11.1–11.4 (eqs. 11.73–11.84)",
    title: { en: "$m$-PSK Constellation, I/Q, BW & BER", vi: "Chòm sao, I/Q, Băng thông & BER của $m$-PSK" },
    formula: "$$B_{\\text{PB}} = \\frac{R_b}{k}(1+\\alpha), \\quad \\eta = \\frac{k}{1+\\alpha}, \\quad P_b(e) \\approx \\frac{1}{k}\\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\frac{\\pi}{m}}\\right)$$",
    memoryHook: {
      en: "2-PSK: $d=1$. $m$-PSK ($m\\ge 4$): $d=2$ ($\\cos$ & $\\sin$ basis on circle!). Passband BW has NO $\\div 2$: $B_{\\text{id}} = R_b/k$. Higher $m$ → higher $\\eta$, closer phases → higher BER!",
      vi: "2-PSK: $d=1$. $m$-PSK ($m\\ge 4$): $d=2$ (cơ sở $\\cos$ & $\\sin$ trên đường tròn!). Băng thông thông dải KHÔNG chia $2$: $B_{\\text{id}} = R_b/k$. $m$ tăng → $\\eta$ tăng nhưng pha sát nhau → BER tăng!"
    },
    keywords: ["m-psk", "4-psk", "8-psk", "16-psk", "qpsk", "bpsk", "quadrature", "i/q", "phase", "passband", "điều chế pha", "cầu phương", "thông dải", "đường tròn", "sin^2"]
  }
];

// Explicit mappings for exact recall across ICE Ch 1–12
const EXPLICIT_MAP = {
  // Ch 1
  "1.1": ["ch1-arch"], "1.2": ["ch1-arch"], "1.3": ["ch1-arch"], "1.4": ["ch1-arch"],
  "1.13": ["ch1-rates"], "1.14": ["ch1-arch"], "1.16": ["ch2-fourier"], "1.17": ["ch1-arch"],
  // Ch 2
  "2.3": ["ch1-arch", "ch2-nyquist"], "2.5": ["ch2-nyquist"], "2.6": ["ch2-nyquist"],
  "2.9": ["ch2-nyquist"], "2.11": ["ch2-fourier"], "2.17": ["ch2-nyquist"],
  // Ch 3
  "3.2": ["ch3-constellation", "ch1-rates"], "3.4": ["ch7-ber-erfc"], "3.5": ["ch3-constellation", "ch10-pam-bw"],
  "3.7": ["ch3-labeling"], "3.10": ["ch3-labeling"], "3.15": ["ch3-constellation", "ch10-pam-bw"], "3.17": ["ch3-constellation"],
  // Ch 4
  "4.1": ["ch4-basis"], "4.2": ["ch4-projection-parseval"], "4.3": ["ch4-projection-parseval"],
  "4.4": ["ch4-basis"], "4.5": ["ch4-gram-schmidt"], "4.6": ["ch4-gram-schmidt", "ch4-basis"],
  "4.7": ["ch4-basis"], "4.8": ["ch4-basis"], "4.9": ["ch4-ergodic"],
  "4.10": ["ch4-basis"], "4.11": ["ch4-gram-schmidt"], "4.12": ["ch4-projection-parseval"],
  "4.13": ["ch4-projection-parseval"], "4.14": ["ch4-projection-parseval", "ch1-rates"],
  "4.15": ["ch4-ergodic"], "4.16": ["ch4-basis", "ch4-gram-schmidt"],
  // Ch 5
  "5.1": ["ch5-irrel", "ch4-ergodic"], "5.2": ["ch5-map-ml"], "5.3": ["ch5-map-ml"],
  "5.4": ["ch5-irrel", "ch5-map-ml"], "5.5": ["ch5-voronoi"], "5.6": ["ch5-map-ml", "ch5-voronoi"],
  "5.7": ["ch5-voronoi"], "5.8": ["ch5-irrel"], "5.9": ["ch5-voronoi"], "5.10": ["ch5-voronoi", "ch5-map-ml"],
  "5.11": ["ch5-voronoi"], "5.12": ["ch5-voronoi", "ch5-map-ml"],
  // Ch 6
  "6.1": ["ch6-mf"], "6.2": ["ch6-mf"], "6.3": ["ch6-conv"], "6.4": ["ch6-conv"],
  "6.5": ["ch6-mf"], "6.6": ["ch6-mf"], "6.7": ["ch6-mf"], "6.8": ["ch6-receivers"],
  "6.9": ["ch5-map-ml", "ch6-receivers"], "6.10": ["ch6-receivers"], "6.11": ["ch6-receivers"],
  "6.12": ["ch6-receivers", "ch6-mf"], "6.13": ["ch4-projection-parseval", "ch6-mf"],
  "6.14": ["ch6-mf"], "6.15": ["ch6-mf", "ch6-conv"],
  // Ch 7
  "7.1": ["ch7-ber-erfc", "ch3-labeling"], "7.2": ["ch7-ber-erfc"], "7.8": ["ch7-pam-energy"],
  "7.9": ["ch7-pam-energy"], "7.10": ["ch8-asymptotic", "ch11-mpsk"],
  // Ch 8
  "8.1": ["ch8-psd", "ch2-fourier"], "8.3": ["ch8-psd"], "8.5": ["ch7-pam-energy"],
  "8.6": ["ch8-asymptotic"], "8.7": ["ch7-ber-erfc"], "8.9": ["ch8-asymptotic", "ch3-labeling"],
  "8.10": ["ch8-asymptotic"], "8.11": ["ch8-asymptotic"],
  // Ch 9
  "9.1": ["ch9-isi-nyquist"], "9.2": ["ch9-isi-nyquist"], "9.3": ["ch9-rc-rrc"],
  "9.4": ["ch9-isi-nyquist"], "9.5": ["ch9-rc-rrc"], "9.6": ["ch9-rc-rrc"],
  "9.7": ["ch9-rc-rrc"], "9.8": ["ch9-rc-rrc"], "9.9": ["ch9-isi-nyquist", "ch6-mf"],
  "9.10": ["ch9-isi-nyquist"], "9.11": ["ch9-rc-rrc"], "9.12": ["ch9-rc-rrc"],
  "9.13": ["ch9-isi-nyquist", "ch9-rc-rrc"], "9.14": ["ch9-rc-rrc"],
  // Ch 10
  "10.1": ["ch10-pam-bw", "ch4-basis"], "10.2": ["ch10-eye"], "10.4": ["ch10-pam-bw", "ch3-constellation"],
  "10.6": ["ch10-eye"], "10.7": ["ch10-eye"], "10.8": ["ch10-pam-bw"],
  "10.9": ["ch10-eye"], "10.10": ["ch10-pam-bw"], "10.11": ["ch10-eye"],
  "10.12": ["ch10-pam-bw", "ch7-pam-energy"], "10.13": ["ch10-pam-bw"],
  "10.14": ["ch4-projection-parseval", "ch4-basis"], "10.15": ["ch7-pam-energy", "ch8-asymptotic"],
  // Ch 11
  "11.1": ["ch11-mpsk"], "11.4": ["ch11-mpsk"], "11.5": ["ch4-basis"],
  "11.7": ["ch11-mpsk"], "11.8": ["ch11-mpsk", "ch7-ber-erfc"], "11.9": ["ch11-mpsk"],
  "11.10": ["ch11-mpsk"], "11.11": ["ch11-mpsk"], "11.13": ["ch11-mpsk", "ch8-asymptotic"],
  // Ch 12 (mixed exam bank)
  "12.1": ["ch2-nyquist"], "12.2": ["ch1-rates"], "12.3": ["ch2-nyquist"], "12.4": ["ch2-gaussian"],
  "12.5": ["ch1-rates"], "12.6": ["ch4-ergodic"], "12.7": ["ch11-mpsk"], "12.8": ["ch3-constellation"],
  "12.9": ["ch10-eye"], "12.10": ["ch9-rc-rrc", "ch9-isi-nyquist"], "12.11": ["ch3-constellation"],
  "12.12": ["ch9-isi-nyquist"], "12.13": ["ch11-mpsk"], "12.14": ["ch1-arch"],
  "12.15": ["ch4-ergodic", "ch9-isi-nyquist"], "12.16": ["ch10-eye"], "12.17": ["ch11-mpsk"],
  "12.18": ["ch1-energy-power"], "12.19": ["ch4-ergodic"], "12.20": ["ch5-irrel", "ch2-gaussian"],
  "12.21": ["ch9-rc-rrc"], "12.22": ["ch4-gram-schmidt"], "12.23": ["ch10-pam-bw"],
  "12.24": ["ch7-ber-erfc"], "12.25": ["ch4-ergodic"], "12.26": ["ch4-ergodic"],
  "12.27": ["ch3-constellation"], "12.28": ["ch6-receivers", "ch5-map-ml"], "12.29": ["ch10-pam-bw"],
  "12.30": ["ch1-energy-power"], "12.31": ["ch10-pam-bw", "ch8-psd"], "12.32": ["ch10-eye"],
  "12.33": ["ch11-mpsk", "ch1-rates"], "12.34": ["ch10-pam-bw", "ch3-constellation"], "12.35": ["ch6-mf"],
  "12.36": ["ch7-ber-erfc"], "12.37": ["ch3-constellation"], "12.38": ["ch1-arch"],
  "12.39": ["ch2-nyquist"], "12.40": ["ch7-ber-erfc"], "12.41": ["ch9-isi-nyquist"],
  "12.42": ["ch11-mpsk"], "12.43": ["ch11-mpsk", "ch4-basis"], "12.44": ["ch1-rates"],
  "12.45": ["ch1-arch"], "12.46": ["ch4-basis", "ch4-projection-parseval"], "12.47": ["ch9-rc-rrc"],
  "12.48": ["ch4-ergodic"], "12.49": ["ch2-gaussian"], "12.50": ["ch11-mpsk", "ch7-ber-erfc"],
  "12.51": ["ch4-ergodic"], "12.52": ["ch1-rates"], "12.53": ["ch10-pam-bw"],
  "12.54": ["ch10-pam-bw", "ch3-constellation"], "12.55": ["ch9-isi-nyquist"], "12.56": ["ch1-energy-power"],
  "12.57": ["ch4-ergodic"], "12.58": ["ch2-nyquist"], "12.59": ["ch6-mf"],
  "12.60": ["ch3-constellation"], "12.61": ["ch1-arch"], "12.62": ["ch11-mpsk"],
  "12.63": ["ch1-arch"], "12.64": ["ch9-rc-rrc"], "12.65": ["ch10-pam-bw", "ch9-rc-rrc"],
  "12.66": ["ch2-fourier"], "12.67": ["ch6-mf", "ch6-conv"], "12.68": ["ch10-pam-bw"],
  "12.69": ["ch1-energy-power"], "12.70": ["ch1-rates"], "12.71": ["ch11-mpsk"],
  "12.72": ["ch9-rc-rrc"], "12.73": ["ch6-mf"], "12.74": ["ch9-rc-rrc"],
  "12.75": ["ch9-isi-nyquist"], "12.76": ["ch7-ber-erfc"], "12.77": ["ch9-isi-nyquist"],
  "12.78": ["ch11-mpsk"], "12.79": ["ch1-energy-power"], "12.80": ["ch2-fourier", "ch6-conv"],
  "12.81": ["ch10-pam-bw", "ch11-mpsk"], "12.82": ["ch6-conv"], "12.83": ["ch4-ergodic"],
  "12.84": ["ch1-arch"], "12.85": ["ch1-arch"], "12.86": ["ch10-pam-bw", "ch3-constellation"],
  "12.87": ["ch1-arch"], "12.88": ["ch6-mf"], "12.89": ["ch4-basis", "ch4-gram-schmidt"]
};

const CH_DEFAULT = {
  1: ["ch1-arch", "ch1-rates"],
  2: ["ch2-nyquist", "ch2-fourier"],
  3: ["ch3-constellation", "ch3-labeling"],
  4: ["ch4-basis", "ch4-projection-parseval"],
  5: ["ch5-map-ml", "ch5-voronoi"],
  6: ["ch6-mf", "ch6-receivers"],
  7: ["ch7-ber-erfc", "ch7-pam-energy"],
  8: ["ch8-asymptotic", "ch8-psd"],
  9: ["ch9-isi-nyquist", "ch9-rc-rrc"],
  10: ["ch10-eye", "ch10-pam-bw"],
  11: ["ch11-mpsk"],
  12: ["ch1-rates", "ch6-mf"]
};

window.getRelatedFormulas = function getRelatedFormulas(subjectId, q) {
  if (!q || subjectId !== "ice") return [];
  const key = `${q.ch}.${q.n}`;
  if (EXPLICIT_MAP[key]) return EXPLICIT_MAP[key];

  const text = ((q.q && q.q.en) || "").toLowerCase();
  const scored = window.CHEATSHEET_ICE.map(card => {
    let score = 0;
    for (const kw of card.keywords) {
      if (text.includes(kw.toLowerCase())) score += 2;
    }
    if (card.ch === q.ch) score += 1;
    return { id: card.id, score };
  }).filter(x => x.score >= 2).sort((a, b) => b.score - a.score);

  if (scored.length) return scored.slice(0, 2).map(x => x.id);
  return CH_DEFAULT[q.ch] || ["ch1-rates"];
};
