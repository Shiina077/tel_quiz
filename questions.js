const CHAPTERS = [
  { id: 1, title: "Ch 1: Intro to Telecom", count: 18 },
  { id: 2, title: "Ch 2: Signals", count: 18 },
  { id: 3, title: "Ch 3: Digital Comm Systems", count: 16 },
  { id: 4, title: "Ch 4: Signal Space", count: 16 },
  { id: 5, title: "Ch 5: Decision Theory", count: 12 },
  { id: 6, title: "Ch 6: Receiver Architecture", count: 15 },
  { id: 7, title: "Ch 7: Receiver Performance", count: 10 },
  { id: 8, title: "Ch 8: Power Spectral Density", count: 11 },
  { id: 9, title: "Ch 9: Inter-Symbol Interference", count: 14 },
  { id: 10, title: "Ch 10: Pulse Amplitude Mod", count: 15 },
  { id: 11, title: "Ch 11: Phase Shift Keying", count: 13 },
  { id: 12, title: "Ch 12: ICE Google Form", count: 89 }
];

const QUESTIONS = [
  // ================= CHAPTER 1 (18 Qs) =================
  {
    ch: 1, n: 1, type: "single",
    q: "How is the concept of telecommunication understood?",
    opts: [
      "The process of conveying and sharing information between individuals to achieve mutual understanding.",
      "The process of turning data into seamless experiences across every digital scenario of modern life.",
      "The process of transmitting and exchanging information between two or more distant points via technical means such as radio waves, optical fiber, or the Internet.",
      "The process of encrypting and decrypting data to enhance physical-layer security."
    ],
    ans: [2],
    exp: "Telecommunication refers to transmitting/exchanging information over a distance using technical media (radio waves, optical fiber, Internet, etc.)."
  },
  {
    ch: 1, n: 2, type: "single",
    q: "How many main steps does digitization (converting an analog signal to a digital signal) consist of?",
    opts: [
      "Two steps: Sampling and Encoding.",
      "Three steps: Sampling, Quantization, and Encoding.",
      "Four steps: Collecting, Organizing, Summarizing, and Analyzing.",
      "One step: Quantization."
    ],
    ans: [1],
    exp: "Standard digitization consists of 3 steps: Sampling → Quantization → Encoding."
  },
  {
    ch: 1, n: 3, type: "single",
    q: "In the basic architecture of a digital communication system, what is the main purpose of the 'Source Coding' block?",
    opts: [
      "Add redundant bits to help detect and correct errors that may occur during transmission over the channel.",
      "Remove redundancy to minimize the number of bits required to represent the digitized signal.",
      "Convert a signal from analog form to digital form.",
      "Separate the signal into in-phase and quadrature components."
    ],
    ans: [1],
    exp: "Source coding compresses data by removing redundancy. Adding redundant bits for error correction is Channel Coding."
  },
  {
    ch: 1, n: 4, type: "single",
    q: "What is the role of the 'Channel Decoding' block at the receiver?",
    opts: [
      "Restore the original data from compressed form back to its full initial form (source decoding).",
      "Detect and correct errors in the channel-encoded signal using redundant bits.",
      "Maximize the signal-to-noise ratio at the sampling instant.",
      "Convert continuous amplitude values of a sampled signal into discrete values."
    ],
    ans: [1],
    exp: "Channel decoding uses the redundant bits added by channel coding to detect and correct transmission errors."
  },
  {
    ch: 1, n: 5, type: "single",
    q: "Which generation of mobile communication networks was the first to transition from analog to digital signals?",
    opts: ["1G.", "2G.", "3G.", "4G."],
    ans: [1],
    exp: "1G used analog signals; 2G (e.g., GSM) was the first digital mobile network generation."
  },
  {
    ch: 1, n: 6, type: "single",
    q: "Which of the following is a prominent characteristic of 5G networks?",
    opts: [
      "Maximum speed up to 2.4 kbps, supporting only analog voice calls.",
      "A network generation based on the Global System for Mobile Communications (GSM).",
      "Data transmission speeds up to 10 Gbps and latency of 1 ms.",
      "Provides speeds of 100 Mbps – 1 Gbps, opening the era of high-quality online video streaming."
    ],
    ans: [2],
    exp: "5G is characterized by peak speeds up to 10 Gbps (or higher) and ultra-low latency around 1 ms."
  },
  {
    ch: 1, n: 7, type: "single",
    q: "In satellite communications, which type of satellite operates at an altitude of 200 to 2,000 km with very low latency (under 50 ms)?",
    opts: [
      "GEO (Geostationary Earth Orbit).",
      "MEO (Medium Earth Orbit).",
      "LEO (Low Earth Orbit).",
      "GPS (Global Positioning System)."
    ],
    ans: [2],
    exp: "LEO satellites orbit at ~200–2,000 km, giving very low propagation delay (< 50 ms)."
  },
  {
    ch: 1, n: 8, type: "single",
    q: "A system has bandwidth $B = 20\\text{ MHz}$ and signal-to-noise ratio $\\text{SNR} = 30\\text{ dB}$. Calculate the channel capacity.",
    opts: ["199.345 [Mbps]", "99.084 [Mbps]", "99.084 [bps]", "199.345 [bps]"],
    ans: [0],
    exp: "$\\text{SNR} = 10^{30/10} = 1000$. $C = B \\log_2(1 + \\text{SNR}) = 20 \\times 10^6 \\times \\log_2(1001) \\approx 199.345\\text{ Mbps}$."
  },
  {
    ch: 1, n: 9, type: "single",
    q: "A channel uses bandwidth $B = 10\\text{ MHz}$ with signal power $P = 100\\text{ mW}$ and white noise power spectral density $N_0 = 10^{-9}\\text{ W/Hz}$. Calculate the Shannon channel capacity.",
    opts: ["132.88 [Mbps]", "34.59 [Mbps]", "132.88 [bps]", "34.59 [bps]"],
    ans: [1],
    exp: "Noise power $N = N_0 B = 10^{-9} \\times 10^7 = 0.01\\text{ W}$. $\\text{SNR} = P/N = 0.1 / 0.01 = 10$. $C = 10 \\times 10^6 \\times \\log_2(11) \\approx 34.59\\text{ Mbps}$."
  },
  {
    ch: 1, n: 10, type: "single",
    q: "A student studies a 5G network with target data rate $1.5\\text{ Gbps}$. Assuming $\\text{SNR} = 35\\text{ dB}$, calculate the minimum required bandwidth.",
    opts: ["130 [Hz]", "291 [MHz]", "130 [MHz]", "291 [Hz]"],
    ans: [2],
    exp: "$\\text{SNR} = 10^{3.5} \\approx 3162.28$. $\\log_2(1 + \\text{SNR}) \\approx 11.627$. $\\displaystyle B = \\frac{1.5 \\times 10^9}{11.627} \\approx 129.01\\text{ MHz} \\approx 130\\text{ MHz}$."
  },
  {
    ch: 1, n: 11, type: "single", flag: "corrected",
    q: "A discrete signal (discrete-time signal) is a signal with:",
    opts: [
      "Continuous time, discrete amplitude.",
      "Discrete time, continuous amplitude.",
      "Continuous time, continuous amplitude.",
      "Discrete time, discrete amplitude."
    ],
    ans: [1],
    exp: "CORRECTION vs PDF: The PDF selected 'Discrete time, discrete amplitude', which defines a DIGITAL signal. A 'discrete signal' (tín hiệu rời rạc) in signal theory strictly has discrete time and continuous amplitude."
  },
  {
    ch: 1, n: 12, type: "multi",
    q: "Select the reasons why most modern communication systems prefer digital signals over analog signals.",
    opts: [
      "Digital signals can be easily processed on computers.",
      "Digital signals have high noise immunity.",
      "Digital signals have complete (100%) immunity to noise.",
      "Digital signals can propagate faster than analog signals."
    ],
    ans: [0, 1],
    exp: "Digital signals are easy to process with computers/DSP and have high (not complete) noise immunity. Both propagate at the same physical medium speed."
  },
  {
    ch: 1, n: 13, type: "single",
    q: "Among the following satellite types, which has the highest latency?",
    opts: [
      "GEO (geostationary earth orbit).",
      "MEO (medium earth orbit).",
      "LEO (low earth orbit).",
      "All three satellite types have equal latency."
    ],
    ans: [0],
    exp: "GEO orbits at ~35,786 km, giving the highest propagation delay (~240–280 ms round-trip)."
  },
  {
    ch: 1, n: 14, type: "single",
    q: "Which spread spectrum technique is used in Bluetooth communication technology?",
    opts: [
      "DSSS (Direct Sequence Spread Spectrum).",
      "FHSS (Frequency Hopping Spread Spectrum).",
      "OFDM (Orthogonal Frequency Division Multiplexing).",
      "CDMA (Code Division Multiple Access)."
    ],
    ans: [1],
    exp: "Classic Bluetooth uses FHSS across 79 channels in the 2.4 GHz ISM band."
  },
  {
    ch: 1, n: 15, type: "single",
    q: "Which of the following statements about quantization is INCORRECT?",
    opts: [
      "Quantization converts a continuous-amplitude signal into a discrete-amplitude signal with a finite number of levels.",
      "Reducing the quantization step size decreases the average quantization error.",
      "As the number of quantization bits increases, the signal-to-quantization-noise ratio (SQNR) also increases.",
      "When the number of quantization levels decreases, representation accuracy increases because quantization noise decreases."
    ],
    ans: [3],
    exp: "Fewer quantization levels means a larger step size, which INCREASES quantization noise and DECREASES accuracy."
  },
  {
    ch: 1, n: 16, type: "multi",
    q: "Before transmission, a low-pass filter is often used to remove unnecessary high-frequency components. Which of the following statements are INCORRECT?",
    opts: [
      "When a sampled signal satisfies the Shannon–Nyquist theorem, a low-pass filter can be used to reconstruct the original signal.",
      "A low-pass filter removes out-of-band frequencies, avoiding wasted bandwidth without losing required information.",
      "A low-pass filter can completely eliminate all noise components in the signal.",
      "A low-pass filter always ensures the filtered signal suffers no distortion."
    ],
    ans: [2, 3],
    exp: "In-band noise still passes through a low-pass filter, and practical filters introduce phase/amplitude distortion."
  },
  {
    ch: 1, n: 17, type: "single",
    q: "[Extension] Hamming (7, 4) is a block code that adds 3 parity bits to 4 data bits to detect and correct 1-bit errors during transmission. Which block does it belong to?",
    opts: ["Source coding.", "Channel coding.", "Source decoding.", "Channel decoding."],
    ans: [1],
    exp: "Hamming codes add structured redundancy for error detection and correction, which is the role of Channel Coding."
  },
  {
    ch: 1, n: 18, type: "single",
    q: "Suppose quantization uses $n$ bits for a signal in $[x_{\\min}, x_{\\max}]$ with $B = x_{\\max} - x_{\\min}$. What is the maximum quantization error?",
    opts: ["$\\displaystyle \\frac{B}{2^n}$", "$\\displaystyle \\frac{B}{2n}$", "$\\displaystyle \\frac{B}{n^2}$", "$\\displaystyle \\frac{B}{2^{n+1}}$"],
    ans: [3],
    exp: "Step size $\\Delta = \\frac{B}{2^n}$. For uniform rounding quantization, the maximum error is $\\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}$."
  },

  // ================= CHAPTER 2 (18 Qs) =================
  {
    ch: 2, n: 1, type: "single",
    q: "Which feature accurately describes a continuous-time signal?",
    opts: [
      "The signal is defined only at discrete time instants.",
      "The signal is described only by a binary bit string.",
      "The signal has a well-defined value at every instant within a continuous time interval.",
      "The signal amplitude takes values only from a finite set."
    ],
    ans: [2],
    exp: "A continuous-time signal $x(t)$ is defined for every real time instant $t$ in a continuous interval."
  },
  {
    ch: 2, n: 2, type: "single",
    q: "What is the main difference between an analog signal and a digital signal?",
    opts: [
      "An analog signal has a continuous time domain; a digital signal has a discrete time domain.",
      "An analog signal has continuous amplitude; a digital signal has amplitude taking values from a finite set.",
      "An analog signal is easier to process by computer.",
      "A digital signal is unaffected by noise."
    ],
    ans: [1],
    exp: "Analog signals have continuous amplitude values, whereas digital signals take amplitudes from a finite discrete set."
  },
  {
    ch: 2, n: 3, type: "single",
    q: "Which steps are involved in converting a continuous-time analog signal into a digital signal?",
    opts: [
      "Phase synchronization, Low-pass filtering, and Encoding.",
      "Sampling, Quantization, and Encoding.",
      "Normalization, Fourier transform, and Sampling.",
      "Fourier transform and Matched filtering."
    ],
    ans: [1],
    exp: "Analog-to-digital conversion consists of Sampling, Quantization, and Encoding."
  },
  {
    ch: 2, n: 4, type: "single",
    q: "Which of the following is a prominent advantage of a wired channel compared to a wireless channel?",
    opts: [
      "Flexibility, easy deployment, and wide coverage.",
      "High reliability and ability to transmit data with very large bandwidth (e.g., optical fiber).",
      "Easily affected by interference from other wave sources and environmental factors.",
      "Easy to eavesdrop or steal data."
    ],
    ans: [1],
    exp: "Wired channels (especially fiber) offer very high bandwidth, low attenuation/interference, and high reliability."
  },
  {
    ch: 2, n: 5, type: "single",
    q: "Given $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$, what is the minimum sampling rate according to the Nyquist theorem?",
    opts: ["8 Hz.", "7 Hz.", "14 Hz.", "16 Hz."],
    ans: [3],
    exp: "Frequencies are $4\\text{ Hz}$, $7\\text{ Hz}$, and (from $\\cos^2(8\\pi t) = \\frac{1}{2} + \\frac{1}{2}\\cos(16\\pi t)$) $8\\text{ Hz}$. Thus $f_{\\max} = 8\\text{ Hz} \\Rightarrow f_{s,\\min} = 2 \\times 8 = 16\\text{ Hz}$."
  },
  {
    ch: 2, n: 6, type: "multi",
    q: "Which statements are TRUE about power signals?",
    opts: [
      "A power signal is a periodic signal.",
      "The power of a power signal is calculated by $\\displaystyle P_T = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |g(t)|^2\\,dt$.",
      "A periodic signal can be a power signal.",
      "A signal can be both an energy signal and a power signal."
    ],
    ans: [1, 2],
    exp: "Power signals don't have to be periodic (e.g., stationary noise), and energy and power signals are mutually exclusive."
  },
  {
    ch: 2, n: 7, type: "multi",
    q: "Which of the following signals are power signals?",
    opts: [
      "$s(t) = 2\\cos^2(2\\pi f_0 t)$",
      "$s(t) = \\text{const}$ (nonzero constant)",
      "$s(t) = e^{j2\\pi f_0 t}$",
      "$s(t) = P_T(t)$ (finite-duration rectangular pulse)"
    ],
    ans: [0, 1, 2],
    exp: "$2\\cos^2(2\\pi f_0 t)$, nonzero constant, and $e^{j2\\pi f_0 t}$ all have finite, positive average power. A finite rectangular pulse $P_T(t)$ is an energy signal."
  },
  {
    ch: 2, n: 8, type: "multi",
    q: "A digital communication system transmits binary data at bit rate $R_b = 8\\text{ Mbps}$. Calculate the bit duration $T_b$ of each bit.",
    opts: ["$0.125\\,\\mu\\text{s}$", "$0.125\\text{ s}$", "$125\\text{ ns}$", "$125\\text{ ps}$"],
    ans: [0, 2],
    exp: "$\\displaystyle T_b = \\frac{1}{R_b} = \\frac{1}{8 \\times 10^6} = 0.125 \\times 10^{-6}\\text{ s} = 0.125\\,\\mu\\text{s} = 125\\text{ ns}$."
  },
  {
    ch: 2, n: 9, type: "multi",
    q: "An analog signal has maximum frequency $f_{\\max} = 16\\text{ kHz}$. If the sampling rate is $f_s = 16\\text{ kHz}$, what happens?",
    opts: [
      "The output signal is recovered normally.",
      "No output is obtained at all.",
      "The original signal cannot be reconstructed.",
      "Aliasing occurs."
    ],
    ans: [2, 3],
    exp: "Since $f_s = 16\\text{ kHz} < 2f_{\\max} = 32\\text{ kHz}$, aliasing occurs and the original signal cannot be recovered."
  },
  {
    ch: 2, n: 10, type: "multi",
    q: "Determine the energy/power and type of the signal $x(t) = A e^{-at}$, with $A > 0$, $a > 0$, $t > 0$.",
    opts: [
      "$\\displaystyle \\frac{A^2}{a}$",
      "$\\displaystyle \\frac{A^2}{2a}$",
      "It is an energy signal.",
      "It is a power signal."
    ],
    ans: [1, 2],
    exp: "$\\displaystyle E = \\int_{0}^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a}$. Since $0 < E < \\infty$, it is an energy signal."
  },
  {
    ch: 2, n: 11, type: "single",
    q: "Given $\\displaystyle x(t) = \\operatorname{rect}(t) = \\begin{cases} 1, & -\\frac{1}{2} \\leq t \\leq \\frac{1}{2} \\\\ 0, & \\text{otherwise} \\end{cases}$, what is the amplitude spectrum $|X(f)|$?",
    opts: [
      "$\\displaystyle |X(f)| = \\frac{\\sin(\\pi f)}{\\pi f}$",
      "$\\displaystyle |X(f)| = \\begin{cases} \\frac{\\sin(\\pi f)}{\\pi f}, & f \\neq 0 \\\\ 1, & f = 0 \\end{cases}$",
      "$\\displaystyle |X(f)| = \\begin{cases} \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|, & f \\neq 0 \\\\ 1, & f = 0 \\end{cases}$",
      "$|X(f)| = 1$"
    ],
    ans: [2],
    exp: "The Fourier transform is $\\operatorname{sinc}(f) = \\frac{\\sin(\\pi f)}{\\pi f}$. The amplitude spectrum is its non-negative magnitude $\\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|$ (and $1$ at $f = 0$)."
  },
  {
    ch: 2, n: 12, type: "multi",
    q: "Which of the following signals are energy signals?",
    opts: [
      "$x_1(t) = \\sin(2\\pi t)$",
      "$x_2(t) = \\sin(2\\pi t) e^{-|t|}$",
      "$x_3(t) = e^{-t^2}$",
      "$x_4(t) = t e^{-|t|}$"
    ],
    ans: [1, 2, 3],
    exp: "$\\sin(2\\pi t)$ is periodic (a power signal, infinite energy). The other three decay rapidly as $|t| \\to \\infty$ and have finite energy."
  },
  {
    ch: 2, n: 13, type: "single",
    q: "To store a continuous signal $x(t)$ on a computer, we sample it with period $T_s > 0$ to get $x[n] = x(nT_s)$. Which statement is correct?",
    opts: [
      "If $x(t)$ is periodic, then $x[n]$ is always periodic.",
      "If the maximum frequency in the spectrum of $x(t)$ is $f_{\\max}$, the minimum sampling frequency to avoid aliasing is $2f_{\\max}$.",
      "If $x(t)$ is an energy signal, then $x[n]$ is always an energy signal.",
      "If $x[n]$ is periodic, then $x(t)$ is always periodic."
    ],
    ans: [1],
    exp: "By Nyquist–Shannon, $f_s \\geq 2f_{\\max}$ prevents aliasing. Periodicity of $x[n]$ requires $T_s / T_0$ to be rational."
  },
  {
    ch: 2, n: 14, type: "single",
    q: "An energy signal $x(t)$ has energy $E$. What is the energy of $y(t) = x(2t - 3)$?",
    opts: ["$E$", "$E / 2$", "$E / 4$", "$2E$"],
    ans: [1],
    exp: "Time shifting does not change energy, while time compression by factor $2$ divides energy by $2 \\Rightarrow E_y = E/2$."
  },
  {
    ch: 2, n: 15, type: "multi",
    q: "Given two energy signals $x(t)$ and $y(t)$ satisfying $x(t), y(t) > 0$ for all $t \\in \\mathbb{R}$. Which of the following are energy signals?",
    opts: [
      "$x(t) + y(t)$",
      "$2x(t) + 3y(t) \\cdot e^{-2|t|}$",
      "$x(t) \\cdot \\sin(2\\pi t)$",
      "$3x(t) + 1$"
    ],
    ans: [0, 1, 2],
    exp: "Linear combinations and bounded modulations of energy signals remain energy signals. Adding constant $1$ makes the energy integral diverge."
  },
  {
    ch: 2, n: 16, type: "multi",
    q: "Which of the following statements is correct?",
    opts: [
      "A periodic signal is always a power signal.",
      "A periodic signal is an energy signal.",
      "If $x(t)$ is a power signal, then $x(2t)$ is also a power signal.",
      "There exists an energy signal $x(t)$ such that $\\displaystyle \\lim_{t \\to +\\infty} x(t) = L > 0$."
    ],
    ans: [2],
    exp: "Time-scaling preserves average power, so $x(2t)$ is also a power signal. (Note: the identically zero periodic signal has $P = 0$.)"
  },
  {
    ch: 2, n: 17, type: "single",
    q: "For $x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos(4\\pi t + \\pi/3)$, what is the minimum required Nyquist sampling frequency?",
    opts: ["1", "1.5", "4", "2"],
    ans: [2],
    exp: "Frequency components are $1\\text{ Hz}$, $1.5\\text{ Hz}$, and $2\\text{ Hz}$. $f_{\\max} = 2\\text{ Hz} \\Rightarrow f_{s,\\min} = 2 \\times 2 = 4\\text{ Hz}$."
  },
  {
    ch: 2, n: 18, type: "multi",
    q: "Which of the following signals are periodic?",
    opts: [
      "$x(t) = 2\\cos(2t) + 3\\sin(2t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = 2\\cos(2n) - \\sin(2n),\\; \\forall n \\in \\mathbb{Z}$",
      "$x(t) = \\cos^2(2\\pi t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = \\cos^3(n\\pi/2 + \\pi/3),\\; \\forall n \\in \\mathbb{Z}$"
    ],
    ans: [0, 2, 3],
    exp: "For discrete-time $x[n] = 2\\cos(2n) - \\sin(2n)$, $\\omega_0 / (2\\pi) = 1/\\pi$ is irrational, so it is NOT periodic. The other three are periodic."
  },

  // ================= CHAPTER 3 (16 Qs) =================
  {
    ch: 3, n: 1, type: "single",
    q: "In a digital communication system, a binary stream has bit rate $R_b$. How is the duration $T_b$ of each bit determined?",
    opts: ["$T_b = R_b$", "$\\displaystyle T_b = \\frac{1}{R_b}$", "$\\displaystyle T_b = \\frac{R_b}{2}$", "$\\displaystyle T_b = \\frac{2}{R_b}$"],
    ans: [1],
    exp: "Bit duration is the reciprocal of bit rate: $T_b = \\frac{1}{R_b}$."
  },
  {
    ch: 3, n: 2, type: "single",
    q: "A signal constellation $M$ has $m$ signals used to transmit $k$ bits simultaneously. What are the relationships for $m$ and symbol duration $T$?",
    opts: ["$m = k^2,\\; T = k$", "$m = 2^k,\\; T = T_b / k$", "$m = 2^k,\\; T = kT_b$", "$m = kT_b,\\; T = 2^k$"],
    ans: [2],
    exp: "$k$ bits can form $m = 2^k$ distinct symbols, and each symbol spans $T = kT_b$ seconds."
  },
  {
    ch: 3, n: 3, type: "single",
    q: "In Hamming space, how is the Hamming distance $d_H(u, v)$ between two equal-length binary vectors $u$ and $v$ defined?",
    opts: [
      "Sum of squares of differing elements.",
      "Number of positions where the two strings have the same value.",
      "Number of positions where the two strings differ.",
      "Euclidean distance between the two vectors."
    ],
    ans: [2],
    exp: "Hamming distance counts the number of bit positions at which $u$ and $v$ differ."
  },
  {
    ch: 3, n: 4, type: "single",
    q: "Which metric is commonly used to evaluate digital communication quality by measuring the fraction of corrupted bits?",
    opts: ["Bit rate $R_b$", "Channel bandwidth $B$", "Complexity", "Bit Error Rate (BER)"],
    ans: [3],
    exp: "BER is the ratio of received erroneous bits to total transmitted bits."
  },
  {
    ch: 3, n: 5, type: "single",
    q: "What are the basic characteristics of m-PAM (Pulse Amplitude Modulation) in signal space and frequency domain?",
    opts: [
      "2-dimensional bandpass modulation",
      "1-dimensional bandpass modulation",
      "1-dimensional baseband modulation",
      "2-dimensional baseband modulation"
    ],
    ans: [2],
    exp: "m-PAM is a 1-dimensional baseband modulation scheme."
  },
  {
    ch: 3, n: 6, type: "multi",
    q: "An ideal random binary sequence is characterized by two basic conditions. Which conditions correctly describe it?",
    opts: [
      "The bits are statistically independent.",
      "$\\Pr(u[i] = 0) = \\Pr(u[i] = 1) = 0.5$.",
      "$\\Pr(u[i] = 1) = 1,\\; \\Pr(u[i] = 0) = 0$.",
      "The bit sequence must be strictly periodic."
    ],
    ans: [0, 1],
    exp: "An ideal random binary sequence consists of independent, equally likely bits ($p = 0.5$)."
  },
  {
    ch: 3, n: 7, type: "multi",
    q: "In a digital communication system, what roles do 'Binary Labeling' ($e: H_k \\leftrightarrow M$) and the 'Pulse Shaper' play?",
    opts: [
      "Binary labeling uses Gray labeling to reduce bit errors when confusing adjacent symbols.",
      "Binary labeling is a 1-to-1 mapping between $k$-bit binary vectors in Hamming space $H_k$ and $m$ signals in constellation $M$.",
      "The pulse shaper generates transmission waveforms with suitable bandwidth.",
      "The pulse shaper encodes binary data into analog waveforms."
    ],
    ans: [0, 1, 2, 3],
    exp: "All four statements accurately describe binary/Gray labeling and the pulse shaper in the transmitter architecture."
  },
  {
    ch: 3, n: 8, type: "multi",
    q: "For two binary vectors $u = (10110)$ and $v = (11011)$, determine $d_H(u, v)$ and its application.",
    opts: [
      "Hamming distance $d_H(u, v)$ is the number of positions where the two strings are identical.",
      "Hamming distance $d_H(u, v)$ is the number of positions where the two strings differ.",
      "$d_H(u, v) = 3$",
      "Hamming distance is used in coding theory to determine error detection and correction capability of codes."
    ],
    ans: [1, 2, 3],
    exp: "$u$ and $v$ differ at positions 2, 3, and 5, so $d_H(u, v) = 3$."
  },
  {
    ch: 3, n: 9, type: "multi", flag: "typo",
    q: "Given $M = \\{s_1(t) = V P_T \\cos(2\\pi f_0 t),\\; s_2(t) = V P_T \\sin(2\\pi f_0 t),\\; s_3(t) = -V P_T \\cos(2\\pi f_0 t),\\; s_4(t) = -V P_T \\cos(2\\pi f_0 t + \\pi/2)\\}$. Which Hamming labelings are valid?",
    opts: [
      "$s_1 \\leftrightarrow 1,\\; s_2 \\leftrightarrow 0,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 01$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 11,\\; s_3 \\leftrightarrow 01,\\; s_4 \\leftrightarrow 00$",
      "$s_1 \\leftrightarrow 00,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$"
    ],
    ans: [1, 2],
    exp: "Options 2 and 3 are valid 1-to-1 bijections from 2-bit vectors to the 4 symbols (Option 2 is also Gray-coded). Option 1 mixes 1-bit and 2-bit labels; Option 4 duplicates '10'. (Minor sign typo in PDF: $-\\cos(\\theta + \\pi/2) = +\\sin(\\theta)$ instead of $-\\sin(\\theta)$.)"
  },
  {
    ch: 3, n: 10, type: "multi",
    q: "What are the roles of Binary Labeling ($e: H_k \\leftrightarrow M$) and Gray Labeling in digital communication systems?",
    opts: [
      "Binary labeling is the process of converting binary sequence $u_T$ into analog signal $s(t)$.",
      "Gray labeling ensures all symbols in constellation $M$ have equal energy.",
      "Binary labeling is a 1-to-1 mapping between $k$-bit binary vectors and signals in the constellation.",
      "Gray labeling is commonly used to reduce bit errors when adjacent symbols are confused at the receiver."
    ],
    ans: [2, 3],
    exp: "Binary labeling is a 1-to-1 mapping $H_k \\leftrightarrow M$; Gray labeling minimizes bit errors between neighboring symbols."
  },
  {
    ch: 3, n: 11, type: "multi",
    q: "Consider an ideal random binary sequence $u_T = (u_T[0], u_T[1], \\ldots)$ where $u_T[i] \\in \\{0, 1\\}$ are independent. Which statements are correct?",
    opts: [
      "$E[u_T[i]] = 1/2,\\; \\forall i$",
      "$E[u_T[i]^2] = 1/4,\\; \\forall i$",
      "In the frequency domain, the power/energy spectrum of the sequence is flat across the entire band.",
      "The probability of a bit at position $i$ does not depend on any bit at position $j \\neq i$."
    ],
    ans: [0, 2, 3],
    exp: "$E[u_T[i]^2] = (0^2 + 1^2)/2 = 1/2$, NOT $1/4$. The other three statements are true."
  },
  {
    ch: 3, n: 12, type: "multi",
    q: "Consider Hamming space $H_k = \\{(u_0, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}$. Which statements are correct?",
    opts: [
      "$\\forall u, v \\in H_k,\\; d_H(u, v) = d_H(v, u)$",
      "$\\forall u, v \\in H_k,\\; d_H(u, v) = 0 \\Leftrightarrow u = v$",
      "$\\forall u \\in H_k,\\; d_H(u, u) = 0$",
      "$\\forall u, v, w \\in H_k,\\; d_H(u, v) \\leq d_H(u, w) + d_H(w, v)$"
    ],
    ans: [0, 1, 2, 3],
    exp: "All four statements are the standard metric axioms satisfied by Hamming distance."
  },
  {
    ch: 3, n: 13, type: "single",
    q: "In Hamming space $H_k = \\{(u_0, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}$, how many unordered pairs of vectors $\\{u, v\\}$ satisfy $d_H(u, v) = 1$?",
    opts: ["$2^k$", "$k \\cdot 2^{k-1}$", "$2^{k-1}$", "$k$"],
    ans: [1],
    exp: "Each of the $2^k$ vectors has $k$ neighbors at Hamming distance $1$. Dividing by $2$ for unordered pairs gives $k \\cdot 2^{k-1}$."
  },
  {
    ch: 3, n: 14, type: "single",
    q: "A system uses $M = \\{+3V P_T \\cos(2\\pi f_0 t),\\; +V P_T \\cos(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\cos(2\\pi f_0 t)\\}$. Which modulation method is used?",
    opts: [
      "Pulse Amplitude Modulation (PAM)",
      "Phase Shift Keying (PSK)",
      "Amplitude Shift Keying (ASK)",
      "Frequency Shift Keying (FSK)"
    ],
    ans: [2],
    exp: "Varying the amplitude of a carrier wave $\\cos(2\\pi f_0 t)$ across 4 levels corresponds to Amplitude Shift Keying (4-ASK)."
  },
  {
    ch: 3, n: 15, type: "multi",
    q: "Which of the following statements are correct about 4-ASK modulation?",
    opts: [
      "Each symbol represents two binary bits.",
      "Binary data is represented by 4 amplitude values of the carrier wave.",
      "Binary data is represented by 4 frequency values of the carrier wave.",
      "The symbol rate of 4-ASK is double the bit rate."
    ],
    ans: [0, 1],
    exp: "4-ASK carries $\\log_2(4) = 2$ bits/symbol using 4 amplitudes. Its symbol rate is HALF the bit rate ($R_s = R_b / 2$)."
  },
  {
    ch: 3, n: 16, type: "single",
    q: "In which modulation method are the two binary values represented by two different frequencies?",
    opts: ["2-PSK", "2-ASK", "2-FSK", "PAM"],
    ans: [2],
    exp: "2-FSK (Binary Frequency Shift Keying) represents 0 and 1 using two distinct carrier frequencies."
  },

  // ================= CHAPTER 4 (16 Qs) =================
  {
    ch: 4, n: 1, type: "single",
    q: "Signal space $S$ is spanned by $M = \\{3V P_T \\cos(2\\pi f_0 t),\\; V P_T \\cos(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\cos(2\\pi f_0 t)\\}$. What is the dimension of $S$?",
    opts: ["4", "2", "1", "3"],
    ans: [2],
    exp: "All 4 signals are scalar multiples of the single waveform $P_T(t)\\cos(2\\pi f_0 t)$, so $\\dim(S) = 1$."
  },
  {
    ch: 4, n: 2, type: "single",
    q: "Signal space $S$ has orthonormal basis $B = \\{b_1(t), b_2(t)\\}$. What is the energy of $s(t) = b_1(t) + 2b_2(t)$?",
    opts: ["$5$", "$\\sqrt{5}$", "$3$", "$\\sqrt{3}$"],
    ans: [0],
    exp: "By Parseval's identity in an orthonormal basis, $E = 1^2 + 2^2 = 5$."
  },
  {
    ch: 4, n: 3, type: "single",
    q: "Signal space $S$ has orthonormal basis $B = \\{b_1(t), b_2(t)\\}$. What is the vector representation of $s(t) = 3b_1(t) - 4b_2(t)$?",
    opts: ["$\\vec{s} = (4, 3)$", "$\\vec{s} = (-3, 4)$", "$\\vec{s} = (3, -4)$", "$\\vec{s} = (-4, -3)$"],
    ans: [2],
    exp: "The coordinates are the coefficients along $b_1$ and $b_2$: $\\vec{s} = (3, -4)$."
  },
  {
    ch: 4, n: 4, type: "single",
    q: "$M = \\{V P_T \\cos(2\\pi f_0 t),\\; V P_T \\sin(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\sin(2\\pi f_0 t)\\}$ with $f_0 = 1/T$. What is an orthonormal basis of $S$?",
    opts: [
      "$\\displaystyle \\left\\{\\sqrt{\\frac{2}{T}} P_T(t) \\cos(2\\pi f_0 t),\\; \\sqrt{\\frac{2}{T}} P_T(t) \\sin(2\\pi f_0 t)\\right\\}$",
      "$\\{V P_T(t) \\cos(2\\pi f_0 t),\\; V P_T(t) \\sin(2\\pi f_0 t)\\}$",
      "$\\{P_T(t) \\cos(2\\pi f_0 t),\\; 2P_T(t) \\sin(2\\pi f_0 t)\\}$",
      "$\\{V P_T(t) \\cos(2\\pi f_0 t),\\; -V P_T(t) \\cos(2\\pi f_0 t)\\}$"
    ],
    ans: [0],
    exp: "Over $[0, T]$ with $f_0 = 1/T$, $\\displaystyle \\int_{0}^{T} \\cos^2(2\\pi f_0 t)\\,dt = \\int_{0}^{T} \\sin^2(2\\pi f_0 t)\\,dt = \\frac{T}{2}$. Scaling by $\\sqrt{\\frac{2}{T}}$ gives unit energy."
  },
  {
    ch: 4, n: 5, type: "multi",
    q: "What can the Gram–Schmidt algorithm be used for?",
    opts: [
      "Determine the dimension of a signal space.",
      "Find an orthonormal basis of a signal space.",
      "Find the projection of a signal onto orthonormal basis vectors.",
      "Construct an orthonormal set of signals from an arbitrary set of signals."
    ],
    ans: [1, 3],
    exp: "Gram–Schmidt constructs an orthonormal set/basis from any given set of signals (and implicitly reveals the dimension as a byproduct)."
  },
  {
    ch: 4, n: 6, type: "multi",
    q: "Signal space $S$ is spanned by $\\{s_1, s_2, s_3, s_4\\}$. After Gram–Schmidt, we obtain orthonormal basis $\\{\\varphi_1, \\varphi_2\\}$. Which statements are correct?",
    opts: [
      "$S = \\{\\alpha_1 \\varphi_1(t) + \\alpha_2 \\varphi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1^2 \\varphi_1(t) + \\alpha_2^2 \\varphi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) + \\alpha_3 s_3(t) + \\alpha_4 s_4(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$"
    ],
    ans: [0, 3],
    exp: "$S$ is the linear span of either its orthonormal basis $\\{\\varphi_1, \\varphi_2\\}$ or its original generating set $\\{s_1, s_2, s_3, s_4\\}$."
  },
  {
    ch: 4, n: 7, type: "multi",
    q: "Which of the following statements about signal spaces are correct?",
    opts: [
      "Every signal in the signal space can be expressed as a linear combination of the basis signals.",
      "Every orthonormal signal set can be used as an orthonormal basis of the signal space.",
      "To find the vector representation of a signal, we can project it onto the orthonormal basis signals.",
      "Every orthonormal signal set is linearly independent."
    ],
    ans: [0, 2, 3],
    exp: "An orthonormal set must also SPAN the space to be a basis (otherwise it could have fewer vectors than $\\dim(S)$)."
  },
  {
    ch: 4, n: 8, type: "multi",
    q: "Given an orthonormal basis $\\{\\varphi_1(t), \\varphi_2(t)\\}$ of $S$, which sets can also be used as an orthonormal basis of $S$?",
    opts: [
      "$\\{\\varphi_1(t) - \\varphi_2(t),\\; \\varphi_1(t) + \\varphi_2(t)\\}$",
      "$\\{\\varphi_1(t) - \\varphi_2(t),\\; \\varphi_1(t) + 2\\varphi_2(t)\\}$",
      "$\\displaystyle \\left\\{\\frac{1}{\\sqrt{5}}(\\varphi_1(t) + 2\\varphi_2(t)),\\; \\frac{1}{\\sqrt{5}}(2\\varphi_1(t) - \\varphi_2(t))\\right\\}$",
      "$\\{\\varphi_2(t),\\; \\varphi_1(t)\\}$"
    ],
    ans: [2, 3],
    exp: "Option 1 has norm $\\sqrt{2}$ (not unit energy); Option 2 is not orthogonal. Options 3 and 4 are both orthogonal and unit-norm."
  },
  {
    ch: 4, n: 9, type: "multi",
    q: "Consider a random process $\\{X(t)\\} = \\{x_1(t), x_2(t), \\ldots\\}$. When is this process ergodic?",
    opts: [
      "All realizations/samples of the random process are mutually independent.",
      "Its statistical characteristics can be inferred from a single sufficiently long sequence of samples.",
      "All samples of the random process have the same probability distribution.",
      "For every realization $x_n(t)$, the time average equals the ensemble average ($\\bar{X}_n = \\bar{X}$)."
    ],
    ans: [1, 3],
    exp: "An ergodic process allows time averages from a single sufficiently long realization to equal ensemble averages."
  },
  {
    ch: 4, n: 10, type: "single",
    q: "What energy property must an orthonormal basis $B = \\{b_1(t), \\ldots, b_d(t)\\}$ satisfy?",
    opts: [
      "The integral of $b_j^2(t)$ over period $T$ equals $0$.",
      "The integral of the product $b_i(t) b_j(t)$ equals $1$.",
      "Each basis signal $b_j(t)$ must have unit energy, i.e., $\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$.",
      "The total energy of all basis signals equals $m$."
    ],
    ans: [2],
    exp: "Orthonormality requires unit energy ($\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$) for every basis signal."
  },
  {
    ch: 4, n: 11, type: "single",
    q: "Which algorithm is generally used to construct an orthonormal basis $B$ from a given constellation $M$?",
    opts: [
      "Nyquist–Shannon algorithm",
      "Viterbi algorithm",
      "Gram–Schmidt algorithm",
      "Quantization algorithm"
    ],
    ans: [2],
    exp: "The Gram–Schmidt orthogonalization procedure builds an orthonormal basis from any constellation $M$."
  },
  {
    ch: 4, n: 12, type: "single",
    q: "How is Signal Discretization (mapping continuous $a(t)$ to discrete coefficients $a_j$) performed?",
    opts: [
      "Computing the Fourier transform of the signal.",
      "Multiplying $a(t)$ by a Dirac impulse train.",
      "Computing the autocorrelation function $R_S(\\tau)$.",
      "Projecting $a(t)$ onto the orthonormal basis $b_j(t)$ to find $\\displaystyle a_j = \\int_{0}^{T} a(t) b_j(t)\\,dt$."
    ],
    ans: [3],
    exp: "Signal space discretization projects $a(t)$ onto each orthonormal basis function $b_j(t)$."
  },
  {
    ch: 4, n: 13, type: "single",
    q: "What is the relationship between the continuous-time signal energy $E_a(t)$ and the Euclidean vector energy $E_a$?",
    opts: ["$E_a(t) = \\sqrt{E_a}$", "$E_a(t) = E_a$", "$E_a(t) = 2E_a$", "$E_a(t) = d \\cdot E_a$"],
    ans: [1],
    exp: "By Parseval's identity in an orthonormal basis, signal energy is preserved: $E_a(t) = E_a$."
  },
  {
    ch: 4, n: 14, type: "single",
    q: "If a constellation $M$ has $m = 16$ signals and each signal carries $k$ bits, how is energy per bit $E_b$ calculated?",
    opts: ["$E_b = E_s / 4$", "$E_b = E_s$", "$E_b = E_s / 16$", "$E_b = k \\cdot E_s$"],
    ans: [0],
    exp: "For $m = 16$, $k = \\log_2(16) = 4$ bits/symbol, so $E_b = E_s / 4$."
  },
  {
    ch: 4, n: 15, type: "multi",
    q: "What properties characterize the Additive White Gaussian Noise (AWGN) channel model discussed in Chapter 4?",
    opts: [
      "Linear and time-invariant.",
      "Ideal frequency response $H(f) = 1$ (no attenuation).",
      "Additive Gaussian noise $n(t)$, i.e., $r(t) = s(t) + n(t)$.",
      "Noise $n(t)$ has a non-uniform PSD $G_n(f)$ across frequencies."
    ],
    ans: [0, 1, 2],
    exp: "White noise has a FLAT (constant) power spectral density $G_n(f) = N_0 / 2$ across all frequencies."
  },
  {
    ch: 4, n: 16, type: "multi",
    q: "Which properties are required for signals in an orthonormal basis $B = \\{b_1(t), \\ldots, b_d(t)\\}$?",
    opts: [
      "Pairwise orthogonal: $\\displaystyle \\int_{0}^{T} b_j(t) b_i(t)\\,dt = 0\\; (i \\neq j)$.",
      "Unit energy: $\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$.",
      "The number of basis elements $d$ must always equal the number of signals $m$ in $M$.",
      "The basis signals are not necessarily unique when using the Gram–Schmidt algorithm."
    ],
    ans: [0, 1, 3],
    exp: "Generally $d \\leq m$ (equal only when all $m$ signals are linearly independent). Gram–Schmidt output depends on input ordering."
  },

  // ================= CHAPTER 5 (12 Qs) =================
  {
    ch: 5, n: 1, type: "multi",
    q: "Over an AWGN channel $r(t) = s(t) + n(t)$, $n \\sim \\mathcal{N}(0, \\sigma^2)$ with $\\sigma^2 = N_0 / 2$, analyzed in signal space $S$ with orthonormal basis $B = \\{b_j\\}$. Which are TRUE?",
    opts: [
      "The received signal $r(t)$ generally does not lie in $S$ ($r(t) \\notin S$).",
      "Noise $n(t)$ can be projected onto $B$ to obtain $n_S(t) \\in S$, independent of the component $e(t) \\notin S$.",
      "The received vector $r$ (after projecting $r(t)$ onto $B$) contains sufficient statistics to recover $s_T$.",
      "The discrete noise components $n_j$ are statistically independent with variance $\\sigma^2 = N_0 / 2$."
    ],
    ans: [0, 1, 2, 3],
    exp: "By the theorem of irrelevance, only the projection onto $S$ matters for optimal detection in AWGN; out-of-space noise is independent."
  },
  {
    ch: 5, n: 2, type: "multi",
    q: "MAP and ML are two fundamental principles in receiver decision theory. Select the TRUE statements.",
    opts: [
      "The MAP criterion always yields the same solution as minimizing symbol error probability $P_s(s_R \\neq s_T)$.",
      "The ML criterion can only be used when the receiver knows the exact prior distribution $\\Pr(X = x)$.",
      "MAP and ML are equivalent if all transmitted signals $s_i$ are equally likely.",
      "The ML criterion finds $s_R$ maximizing the conditional likelihood $\\Pr(r = \\rho \\mid s_T = s_i)$."
    ],
    ans: [0, 2, 3],
    exp: "Knowing the prior distribution is required for MAP, NOT ML."
  },
  {
    ch: 5, n: 3, type: "multi",
    q: "For a digital system with constellation $M$ over AWGN, the ML criterion simplifies. Which statements are TRUE?",
    opts: [
      "ML is equivalent to choosing $s_R$ with the shortest Euclidean distance to received vector $\\rho$.",
      "The squared Euclidean distance is $\\displaystyle d_E^2(\\rho - s_i) = \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2$.",
      "ML is optimized by $\\displaystyle s_R = \\arg\\min_{s_i \\in M} d_E^2(\\rho - s_i)$.",
      "Discrete noise components $n_j$ follow Gaussian distribution with $\\mu = 0$ and $\\sigma^2 = N_0 / 2$."
    ],
    ans: [0, 1, 2, 3],
    exp: "All four statements accurately characterize ML detection in AWGN."
  },
  {
    ch: 5, n: 4, type: "multi",
    q: "After projecting $r(t)$ onto an orthonormal basis, we get $r = s_T + n$. Given $s_T = s_i$, which properties hold for $r$?",
    opts: [
      "Component $r_j$ is Gaussian with mean $E[r_j] = s_{ij}$ and variance $\\sigma_j^2 = N_0 / 2$.",
      "Two distinct components $r_i$ and $r_j$ ($i \\neq j$) are statistically independent.",
      "If $d$ is the signal-space dimension, the joint pdf $f_r(\\rho \\mid s_T = s_i)$ is the product of $d$ univariate Gaussian pdfs.",
      "The joint pdf is proportional to $d_E^2(\\rho - s_i)$."
    ],
    ans: [0, 1, 2],
    exp: "The joint pdf is proportional to $\\exp\\left(-\\frac{d_E^2(\\rho - s_i)}{N_0}\\right)$, NOT directly to $d_E^2$."
  },
  {
    ch: 5, n: 5, type: "multi",
    q: "Which statements are TRUE about Voronoi regions $V(s_i)$ in minimum-distance decision making?",
    opts: [
      "$V(s_i)$ is the set of points $\\rho \\in \\mathbb{R}^d$ where the receiver decides $s_R = s_i$.",
      "$V(s_i)$ is the set of points $\\rho$ whose distance to $s_i$ is greater than or equal to the distance to any other $s_j$.",
      "Voronoi boundaries consist of points equidistant to two or more neighboring signal points.",
      "The decision rule can be written as: Given $r = \\rho$, if $\\rho \\in V(s_i)$, decide $s_R = s_i$."
    ],
    ans: [0, 2, 3],
    exp: "In $V(s_i)$, distance to $s_i$ is LESS than or equal to the distance to any other $s_j$."
  },
  {
    ch: 5, n: 6, type: "single",
    q: "$M = \\{(-1, 0),\\; (1, 0),\\; (0, 1),\\; (0, -1)\\}$, $N_0 = 0.5$, received vector $r = (0.5, 0.4)$. Determine the ML decision.",
    opts: ["$(-1, 0)$", "$(1, 0)$", "$(0, 1)$", "$(0, -1)$"],
    ans: [1],
    exp: "Squared distances: to $(1, 0)$ is $0.25 + 0.16 = 0.41$ (minimum); to $(0, 1)$ is $0.25 + 0.36 = 0.61$."
  },
  {
    ch: 5, n: 7, type: "single",
    q: "Which statement BEST describes the Voronoi boundary and the effect of Gaussian noise in a minimum-distance receiver?",
    opts: [
      "The Voronoi boundary shifts with noise level to keep BER minimized.",
      "The Voronoi boundary is fixed geometrically by the constellation points; as noise increases, the probability of crossing it increases.",
      "The Voronoi region expands when noise increases, increasing $d_{\\min}$.",
      "The Voronoi boundary is where posterior probabilities are equal and remains zero as AWGN increases."
    ],
    ans: [1],
    exp: "Voronoi boundaries depend only on the constellation geometry; higher noise pushes more samples across them."
  },
  {
    ch: 5, n: 8, type: "single",
    q: "For an AWGN channel, what is the sufficient statistic that enables us to determine $s(t)$ from $r(t)$?",
    opts: [
      "The received signal $r(t)$ itself.",
      "The orthogonal projection of $r(t)$ onto the signal space $S$.",
      "Both of the above.",
      "None of the above."
    ],
    ans: [1],
    exp: "The orthogonal projection of $r(t)$ onto $S$ is the sufficient statistic (by the theorem of irrelevance)."
  },
  {
    ch: 5, n: 9, type: "multi",
    q: "Consider 2D constellation $M = \\{s_1=(1,0),\\; s_2=(1,1),\\; s_3=(0,1),\\; s_4=(-1,1),\\; s_5=(-1,0),\\; s_6=(-1,-1),\\; s_7=(0,-1),\\; s_8=(1,-1)\\}$. Which are correct?",
    opts: [
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\leq -1/2,\\; y \\geq 1/2\\}$",
      "$V(s_2) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\geq 0,\\; y \\geq 0\\}$",
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : -1 \\leq x \\leq 0,\\; 0 \\leq y \\leq 1\\}$",
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : (x+1)^2 + (y-1)^2 \\leq 1\\}$"
    ],
    ans: [0, 1],
    exp: "For $s_4 = (-1, 1)$, bisectors with $s_3 = (0, 1)$ and $s_5 = (-1, 0)$ are $x = -\\frac{1}{2}$ and $y = \\frac{1}{2}$. For $s_2 = (1, 1)$, $V(s_2) = \\{x \\geq \\frac{1}{2},\\; y \\geq \\frac{1}{2}\\} \\subseteq \\{x \\geq 0,\\; y \\geq 0\\}$."
  },
  {
    ch: 5, n: 10, type: "single",
    q: "Given $M = \\left\\{s_1=(1,0),\\; s_2=\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right),\\; s_3=(0,1),\\; s_4=\\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right),\\; \\ldots\\right\\}$ over AWGN with $N_0 = 0.5$ and received $r = (0.2, 0.7)$. What is the ML decision?",
    opts: [
      "$s_3 = (0, 1)$",
      "$\\displaystyle s_2 = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$",
      "$\\displaystyle s_4 = \\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$",
      "$s_1 = (1, 0)$"
    ],
    ans: [0],
    exp: "$d^2(r, s_3) = 0.2^2 + 0.3^2 = 0.13 < d^2(r, s_2) \\approx 0.507^2 + 0.007^2 \\approx 0.257$."
  },
  {
    ch: 5, n: 11, type: "single",
    q: "Consider 1D constellation $M = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$, $\\alpha > 0$. Which statement is correct?",
    opts: [
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\geq 0\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\leq 0\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\geq \\alpha\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\leq -\\alpha\\}$"
    ],
    ans: [1],
    exp: "The boundary is at $x = 0$; $V(s_2)$ is the half-line $\\{x \\leq 0\\}$."
  },
  {
    ch: 5, n: 12, type: "multi",
    q: "Consider Rayleigh fading $r(t) = h \\cdot s(t) + n(t)$ where $h \\in (0, 1)$ is the fading coefficient. Which statements are TRUE?",
    opts: [
      "With no noise, the received signal $r(t)$ has smaller amplitude than transmitted $s(t)$.",
      "With no noise, if $s(t)$ is an energy signal, $r(t)$ is also an energy signal with less energy than $s(t)$.",
      "If $n(t) \\sim \\mathcal{N}(0, N_0/2)$, ML still minimizes $d_E(r, s)$.",
      "The SNR of this Rayleigh fading channel is always greater than AWGN with the same noise."
    ],
    ans: [0, 1],
    exp: "Since $0 < h < 1$, both amplitude and energy ($h^2 E_s < E_s$) decrease, and SNR is lower than AWGN. ML must compare $r$ against $h \\cdot s$ (not $s$)."
  },

  // ================= CHAPTER 6 (15 Qs) =================
  {
    ch: 6, n: 1, type: "single",
    q: "For $r(t) = s(t) + n(t)$ with AWGN PSD $N_0/2$, how should a matched filter be designed to maximize SNR at sampling instant $T$?",
    opts: [
      "Impulse response is the time-reversed conjugate of $s(t)$: $h(t) = s^*(T - t)$.",
      "Impulse response equals the transmitted signal: $h(t) = s(t)$.",
      "Impulse response is the delta function $\\delta(t)$.",
      "Impulse response is a constant function."
    ],
    ans: [0],
    exp: "By Cauchy–Schwarz, $h(t) = s^*(T - t)$ maximizes SNR at $t = T$."
  },
  {
    ch: 6, n: 2, type: "multi",
    q: "Which statements are TRUE about a matched filter?",
    opts: [
      "A matched filter is a linear system.",
      "A matched filter can be used to find orthogonal projections of the received signal onto orthonormal basis signals.",
      "A matched filter is used to remove all noise from the received signal.",
      "A matched filter maximizes SNR at the decision sampling instant in AWGN."
    ],
    ans: [0, 1, 3],
    exp: "A matched filter maximizes SNR at $t = T$; it does not eliminate noise completely."
  },
  {
    ch: 6, n: 3, type: "multi",
    q: "For an LTI system with impulse response $h(t)$ and input $x(t)$, how is output $y(t)$ determined?",
    opts: [
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t) h(T - t)\\,dt$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(\\tau) h(t - \\tau)\\,d\\tau$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t - \\tau) h(\\tau)\\,d\\tau$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t - \\tau) h(t + \\tau)\\,d\\tau$"
    ],
    ans: [1, 2],
    exp: "Convolution is commutative: $\\displaystyle y(t) = \\int x(\\tau) h(t - \\tau)\\,d\\tau = \\int x(t - \\tau) h(\\tau)\\,d\\tau$."
  },
  {
    ch: 6, n: 4, type: "multi",
    q: "Given convolution $\\displaystyle z(t) = x(t) * y(t) = \\int x(\\tau) y(t - \\tau)\\,d\\tau$, which statements are correct?",
    opts: [
      "Commutative: $x(t) * y(t) = y(t) * x(t)$.",
      "Associative: $x(t) * [y(t) * z(t)] = [x(t) * y(t)] * z(t)$.",
      "Distributive: $x(t) * [y(t) + z(t)] = x(t) * y(t) + x(t) * z(t)$.",
      "Identity with delta impulse: $x(t) * \\delta(t) = x(t)$."
    ],
    ans: [0, 1, 2, 3],
    exp: "All four are fundamental algebraic properties of convolution."
  },
  {
    ch: 6, n: 5, type: "multi",
    q: "What are the disadvantages of using a matched filter in a receiver architecture?",
    opts: [
      "Requires prior knowledge of the transmitted signal waveform.",
      "May be ineffective in environments with non-white/various types of noise.",
      "Cannot maximize SNR in an AWGN channel.",
      "Can be computationally complex and require high processing resources."
    ],
    ans: [0, 1, 3],
    exp: "Matched filters DO maximize SNR in AWGN, so Option 3 is false. The other three are genuine drawbacks."
  },
  {
    ch: 6, n: 6, type: "single",
    q: "Given input signal $\\displaystyle s(t) = \\begin{cases} t, & 0 \\leq t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$. What is the corresponding matched filter impulse response $h(t)$?",
    opts: [
      "$\\displaystyle h(t) = \\begin{cases} t, & 0 \\leq t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} 1 - t, & 0 \\leq t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} -t, & 0 \\leq t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} t - 1, & 0 \\leq t < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$"
    ],
    ans: [1],
    exp: "$h(t) = s(T - t)$ with $T = 1$ gives $h(t) = 1 - t$ for $0 \\leq t < 1$."
  },
  {
    ch: 6, n: 7, type: "single",
    q: "For $s(t) = A$ ($0 \\leq t < T$), $0$ otherwise, with AWGN PSD $N_0 / 2$, what is the SNR at sampling instant $t = T$ using a matched filter?",
    opts: ["$\\displaystyle \\frac{2A^2 T}{N_0}$", "$\\displaystyle \\frac{A^2 T}{N_0}$", "$\\displaystyle \\frac{A^2}{N_0 T}$", "$\\displaystyle \\frac{A^2 T^2}{N_0}$"],
    ans: [0],
    exp: "Signal energy $E_s = A^2 T$. Maximum output $\\displaystyle \\text{SNR} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$."
  },
  {
    ch: 6, n: 8, type: "multi",
    q: "A signal-space receiver recovers transmitted signals using orthonormal basis $B = \\{b_j(t)\\}$. Which statements are TRUE?",
    opts: [
      "Performs $d$ projections of $r(t)$ onto the $d$ basis vectors to obtain vector $r = (r_1, \\ldots, r_d)$.",
      "Projecting $r(t)$ onto $b_j(t)$ can be implemented using a multiplier and integrator over $[0, T]$.",
      "Received vector $r$ is passed to a decision block selecting $s_R \\in M$ by minimum Euclidean distance (ML).",
      "The signal-space receiver is widely used and optimal in AWGN."
    ],
    ans: [0, 1, 2, 3],
    exp: "All four statements accurately describe the orthonormal-basis signal-space receiver."
  },
  {
    ch: 6, n: 9, type: "single",
    q: "In a signal-space receiver, what is the optimal decision criterion in AWGN?",
    opts: [
      "Choose the signal with the highest energy in $M$.",
      "Choose the signal with the smallest correlation with channel noise.",
      "Choose the signal with the smallest Euclidean distance to the received vector $r = (r_1, \\ldots, r_d)$.",
      "Choose the signal with the largest peak amplitude after the matched filter."
    ],
    ans: [2],
    exp: "For equally likely signals in AWGN, minimum Euclidean distance is ML-optimal."
  },
  {
    ch: 6, n: 10, type: "multi", flag: "typo",
    q: "The correlation receiver is mathematically equivalent to the matched filter receiver. Select the TRUE statements.",
    opts: [
      "Computes $\\displaystyle \\int_{0}^{T} r(t) s_i(t)\\,dt$ to measure similarity between $r(t)$ and each template $s_i(t)$.",
      "Optimal ML formula is $\\displaystyle s_R = \\arg\\max \\left(\\int_{0}^{T} r(t) s_i(t)\\,dt + E_{s_i}\\right)$.",
      "Uses a bank of correlators (note: PDF writes '$d$ correlators' for $M$ signals) and picks the maximum ML value.",
      "Optimal for AWGN and requires fewer computing resources than a matched filter."
    ],
    ans: [0, 2],
    exp: "NOTE: Option 2 has the WRONG sign ($+E_{s_i}$ instead of $-E_{s_i}/2$). In Option 3, strictly a correlation receiver uses $m$ correlators (one per signal), while a basis-projection receiver uses $d$ correlators."
  },
  {
    ch: 6, n: 11, type: "multi",
    q: "When extending the receiver to process a sequence of symbols over each interval $T$, which statements are TRUE?",
    opts: [
      "In interval $n$ ($[nT, (n+1)T]$), the receiver uses basis $B'$ shifted by $nT$ relative to the original basis.",
      "To compute projection $\\rho_j[n]$ using a matched filter, sample the output at $t = nT$.",
      "Symbol synchronization requires accurately recovering symbol rate $R = 1/T$ and phase.",
      "Inaccurate sampling due to poor symbol sync distorts $\\rho_j[n]$ and causes recovery errors."
    ],
    ans: [0, 2, 3],
    exp: "For interval $[nT, (n+1)T]$, sample the matched filter output at $t = (n+1)T$, NOT $t = nT$."
  },
  {
    ch: 6, n: 12, type: "multi",
    q: "Select the TRUE statements comparing receiver architectures in Chapter 6.",
    opts: [
      "Matched filters are optimal only in AWGN; performance degrades significantly in fading or colored noise.",
      "The correlation receiver is intuitive and requires fewer processing branches than the orthonormal-basis receiver when $m$ is large.",
      "Matched filters require exact knowledge of pulse shape, phase, and timing of the transmitted signal.",
      "Mathematically, matched filter and correlation receivers are equivalent and both ML-optimal in AWGN."
    ],
    ans: [0, 2, 3],
    exp: "When $m > d$ is large, a correlation receiver requires MORE branches ($m$) than an orthonormal-basis receiver ($d$)."
  },
  {
    ch: 6, n: 13, type: "single",
    q: "Given orthonormal basis $b(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, if $s_1(t) = 5 P_T(t)$ with no noise, what is projection $r_1$ (matched filter output at $t = T$)?",
    opts: ["$\\displaystyle r_1 = \\frac{1}{\\sqrt{5}}$", "$\\displaystyle r_1 = \\frac{5}{\\sqrt{10}}$", "$r_1 = 5\\sqrt{T}$", "$r_1 = 5$"],
    ans: [2],
    exp: "$\\displaystyle r_1 = \\int_{0}^{T} 5 P_T(t) \\cdot \\frac{1}{\\sqrt{T}} P_T(t)\\,dt = \\frac{5T}{\\sqrt{T}} = 5\\sqrt{T}$."
  },
  {
    ch: 6, n: 14, type: "multi",
    q: "Given $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\leq t \\leq T \\\\ 0, & \\text{otherwise} \\end{cases}$, define the matched filter with $A = 1$.",
    opts: [
      "$h(t) = \\rho(T - t)$",
      "$\\displaystyle h(t) = \\frac{\\rho(T - t)}{\\sqrt{T}}$",
      "$\\displaystyle h(t) = \\frac{\\rho(t)}{\\sqrt{T}}$",
      "$h(t) = P(t)$"
    ],
    ans: [0, 3],
    exp: "With $A = 1$, $h(t) = \\rho(T - t)$, which for the symmetric rectangular pulse on $[0, T]$ equals $P(t)$."
  },
  {
    ch: 6, n: 15, type: "single",
    q: "Given $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\leq t \\leq T \\\\ 0, & \\text{otherwise} \\end{cases}$, determine the matched filter output $y(t) = \\rho(t) \\otimes h(t)$.",
    opts: [
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2 T, & T < t \\leq 2T \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(T - t), & T < t \\leq 2T \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(2T - t), & T < t \\leq 2T \\\\ 0, & \\text{otherwise} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(t - T), & T < t \\leq 2T \\\\ 0, & \\text{otherwise} \\end{cases}$"
    ],
    ans: [2],
    exp: "Convolving two rectangles of height $A$ and width $T$ yields a triangle peaking at $A^2 T$ at $t = T$: $A^2 t$ on $[0, T]$ and $A^2(2T - t)$ on $(T, 2T]$."
  },

  // ================= CHAPTER 7 (10 Qs) =================
  {
    ch: 7, n: 1, type: "single",
    q: "A 4-symbol constellation $M = \\{s_1, s_2, s_3, s_4\\}$ transmits $u_T = (00011011)$ and receives $u_R = (01011110)$. What is the symbol error probability?",
    opts: ["$3/4$", "$3/8$", "$1/4$", "$5/8$"],
    ans: [0],
    exp: "Split into 2-bit symbols: (00→01 err), (01→01 ok), (10→11 err), (11→10 err). $3$ errors out of $4$ symbols $= 3/4$."
  },
  {
    ch: 7, n: 2, type: "multi",
    q: "Given $\\displaystyle P_b(e)\\big|_{\\text{orthogonal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$ and $\\displaystyle P_b(e)\\big|_{\\text{antipodal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$, which statements are TRUE?",
    opts: [
      "For a fixed BER, an orthogonal system requires twice the $E_b / N_0$ of an antipodal system.",
      "For a fixed $E_b / N_0$, an antipodal system has a higher BER than an orthogonal system.",
      "For a fixed $E_b / N_0$, an antipodal system has a lower BER than an orthogonal system.",
      "For a fixed BER, an orthogonal system requires half the $E_b / N_0$ of an antipodal system."
    ],
    ans: [0, 2],
    exp: "Antipodal modulation has a $3\\text{ dB}$ (factor of $2$) energy advantage over orthogonal modulation."
  },
  {
    ch: 7, n: 3, type: "single",
    q: "What is the formula for the complementary error function $\\operatorname{erfc}(x)$?",
    opts: [
      "$\\displaystyle \\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-(x-\\mu)^2 / (2\\sigma^2)}$",
      "$\\displaystyle \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-z^2}\\,dz$",
      "$\\displaystyle \\frac{1}{\\sqrt{\\pi}} \\int_{-x}^{\\infty} e^{-z^2}\\,dz$",
      "$\\displaystyle \\frac{1}{\\sqrt{\\pi\\sigma^2}} e^{-(x-\\mu)^2 / (2\\sigma^2)}$"
    ],
    ans: [1],
    exp: "By definition, $\\displaystyle \\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-z^2}\\,dz$."
  },
  {
    ch: 7, n: 4, type: "multi",
    q: "Which formulas give the symbol error probability $P_s(e)$ (assuming all $s_i$ are equally likely)?",
    opts: [
      "$\\displaystyle P_s(e) = \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)\\, P(s_T = s_i)$",
      "$\\displaystyle P_s(e) = \\frac{1}{m} \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)$",
      "$P_s(e) = P(s_R \\neq s_T \\mid s_T = s_i)$",
      "$\\displaystyle P_s(e) = \\sum_{j \\neq i} P(\\rho \\in V(s_j) \\mid s_T = s_i)$"
    ],
    ans: [0, 1],
    exp: "A is the law of total probability; B simplifies A when all $m$ symbols have equal prior probability $1/m$."
  },
  {
    ch: 7, n: 5, type: "multi",
    q: "Given $M = \\{s_1(t) = 5 P_T(t),\\; s_2(t) = -5 P_T(t)\\}$ with noise $n \\sim \\mathcal{N}(0, N_0)$. Which statements are correct?",
    opts: [
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$"
    ],
    ans: [0, 1],
    exp: "$E_s = 25T$, so half-distance is $5\\sqrt{T}$. With $\\sigma^2 = N_0$, $\\displaystyle P_s(e) = P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{5\\sqrt{T}}{\\sigma\\sqrt{2}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$."
  },
  {
    ch: 7, n: 6, type: "single",
    q: "For random variable $X \\sim \\mathcal{N}(\\mu, \\sigma)$, which statement is TRUE about its pdf?",
    opts: [
      "$\\displaystyle f_X(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$.",
      "$f_X(x)$ reaches its maximum at $x = \\mu + \\sigma$.",
      "$f_X(x)$ is a quadratic polynomial.",
      "$f_X(x)$ does not depend on $\\sigma$."
    ],
    ans: [0],
    exp: "Standard Gaussian pdf peaks at $x = \\mu$ and depends on both $\\mu$ and $\\sigma$."
  },
  {
    ch: 7, n: 7, type: "single",
    q: "Given $\\displaystyle \\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-t^2}\\,dt$ and $X \\sim \\mathcal{N}(\\mu, \\sigma)$, express $P(X > x)$ using $\\operatorname{erfc}(\\cdot)$.",
    opts: [
      "$\\displaystyle P(X > x) = \\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = 1 - \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = 1 - \\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$"
    ],
    ans: [3],
    exp: "$\\displaystyle P(X > x) = Q\\left(\\frac{x - \\mu}{\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$."
  },
  {
    ch: 7, n: 8, type: "single",
    q: "1D 4-PAM constellation $M = \\{-3\\alpha, -\\alpha, \\alpha, 3\\alpha\\}$, $\\alpha > 0$, AWGN with $\\sigma^2 = N_0 / 2$. What is $P_s(e)$ under ML?",
    opts: [
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 3\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$"
    ],
    ans: [2],
    exp: "For $m$-PAM, $\\displaystyle P_s(e) = \\frac{m-1}{m}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$. With $m = 4 \\Rightarrow \\displaystyle \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$."
  },
  {
    ch: 7, n: 9, type: "single",
    q: "1D 16-PAM constellation $M = \\{(2k - 1 - 16)\\alpha,\\; k = 1, \\ldots, 16\\}$, $\\sigma^2 = N_0 / 2$. What is $P_s(e)$ in terms of $E_b / N_0$?",
    opts: [
      "$\\displaystyle P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{85N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{5N_0}}\\right)$"
    ],
    ans: [1],
    exp: "$\\displaystyle E_s = \\frac{(m^2 - 1)\\alpha^2}{3} = 85\\alpha^2$. Since $k = 4$, $E_b = \\frac{85}{4}\\alpha^2 \\Rightarrow \\alpha^2 = \\frac{4}{85}E_b$. Thus $\\displaystyle P_s = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$."
  },
  {
    ch: 7, n: 10, type: "single",
    q: "2D constellation $M = \\{(\\alpha,0),\\; (0,\\alpha),\\; (-\\alpha,0),\\; (0,-\\alpha)\\}$, $\\sigma^2 = N_0 / 2$ per axis. What is $P_s(e)$ as $E_b / N_0 \\to +\\infty$?",
    opts: [
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: [0],
    exp: "$E_s = \\alpha^2$, $E_b = \\alpha^2 / 2$, $d_{\\min} = \\alpha\\sqrt{2}$, $A_{\\min} = 2$. Union bound: $\\displaystyle P_s \\approx 2 \\times \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$."
  },

  // ================= CHAPTER 8 (11 Qs) =================
  {
    ch: 8, n: 1, type: "single",
    q: "For $s(t) = e^{-|t|}$, what is its amplitude spectrum $|S(f)|$?",
    opts: [
      "$\\displaystyle |S(f)| = \\frac{1}{\\pi(1 + 4\\pi^2 f^2)}$",
      "$\\displaystyle |S(f)| = \\frac{2}{1 + 4\\pi^2 f^2}$",
      "$\\displaystyle |S(f)| = \\frac{1}{1 + 4\\pi^2 f^2}$",
      "$\\displaystyle |S(f)| = \\frac{2\\pi}{1 + 4\\pi^2 f^2}$"
    ],
    ans: [1],
    exp: "The Fourier transform of $e^{-a|t|}$ is $\\displaystyle \\frac{2a}{a^2 + (2\\pi f)^2}$. With $a = 1$: $\\displaystyle \\frac{2}{1 + 4\\pi^2 f^2}$."
  },
  {
    ch: 8, n: 2, type: "single", flag: "typo",
    q: "For $s(t) = A \\cos(2\\pi f_0 t) e^{-j2\\pi f_1 t}$, what is its Fourier transform $S(f)$?",
    opts: [
      "$\\displaystyle S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$",
      "$S(f) = A[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$\\displaystyle S(f) = \\frac{A}{2}[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$S(f) = A[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$"
    ],
    ans: [0],
    exp: "CORRECTION vs PDF: Multiplying by $e^{-j2\\pi f_1 t}$ shifts the spectrum LEFT ($f \\to f + f_1$), giving $\\displaystyle S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$ (Option A). The PDF selected C, which corresponds to $e^{+j2\\pi f_1 t}$."
  },
  {
    ch: 8, n: 3, type: "single",
    q: "For $s(t) = A \\cos(2\\pi f_0 t)$, $0 \\leq t \\leq T$, what is its power spectral density $S_s(f)$?",
    opts: [
      "$\\displaystyle S_s(f) = \\frac{A^2 T}{4} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2 T}{2} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2}{4T} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2}{2T} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$"
    ],
    ans: [0],
    exp: "$\\displaystyle S_s(f) = \\frac{|S(f)|^2}{T} = \\frac{A^2 T}{4}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$."
  },
  {
    ch: 8, n: 4, type: "multi",
    q: "For the Power Spectral Density (PSD) of a wide-sense stationary random signal, which statements are TRUE?",
    opts: [
      "PSD is obtained by taking the Fourier transform of the autocorrelation function.",
      "PSD of white noise is equal at all frequencies.",
      "PSD can be used to calculate the total energy of the signal.",
      "PSD can be used to calculate the average power of the signal."
    ],
    ans: [0, 1, 3],
    exp: "By Wiener–Khinchin, PSD is the FT of autocorrelation and integrates to average POWER (not total energy, which is infinite for WSS signals)."
  },
  {
    ch: 8, n: 5, type: "multi",
    q: "1D 16-PAM constellation $M = \\{(2k - 1 - 16)\\alpha,\\; k = 1, \\ldots, 16\\}$. Which are valid Gray labelings?",
    opts: [
      "$s_1 \\to 0000,\\; s_2 \\to 0001,\\; s_3 \\to 0010,\\; \\ldots,\\; s_{16} \\to 1111$",
      "$s_1 \\to 0000,\\; s_2 \\to 1000,\\; s_3 \\to 1100,\\; s_4 \\to 0100,\\; s_5 \\to 0110,\\; s_6 \\to 1110,\\; s_7 \\to 1010,\\; s_8 \\to 0010,\\; s_9 \\to 0011,\\; s_{10} \\to 1011,\\; s_{11} \\to 1111,\\; s_{12} \\to 0111,\\; s_{13} \\to 0101,\\; s_{14} \\to 1101,\\; s_{15} \\to 1001,\\; s_{16} \\to 0001$",
      "$s_1 \\to 0000,\\; s_2 \\to 0011,\\; s_3 \\to 0110,\\; \\ldots,\\; s_{16} \\to 0111$",
      "$s_1 \\to 0000,\\; s_2 \\to 0001,\\; s_3 \\to 0011,\\; s_4 \\to 0010,\\; s_5 \\to 0110,\\; s_6 \\to 0111,\\; s_7 \\to 0101,\\; s_8 \\to 0100,\\; s_9 \\to 1100,\\; s_{10} \\to 1101,\\; s_{11} \\to 1111,\\; s_{12} \\to 1110,\\; s_{13} \\to 1010,\\; s_{14} \\to 1011,\\; s_{15} \\to 1001,\\; s_{16} \\to 1000$"
    ],
    ans: [1, 3],
    exp: "In both B (bit-reversed Gray code) and D (standard binary reflected Gray code), every adjacent pair differs by exactly 1 bit."
  },
  {
    ch: 8, n: 6, type: "single",
    q: "2D 8-point constellation $M = \\{(\\alpha,\\alpha),(\\alpha,0),(\\alpha,-\\alpha),(0,-\\alpha),(-\\alpha,-\\alpha),(-\\alpha,0),(-\\alpha,\\alpha),(0,\\alpha)\\}$, $\\sigma^2 = N_0 / 2$ per axis. $P_s(e)$ as $E_b / N_0 \\to +\\infty$?",
    opts: [
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: [2],
    exp: "$\\displaystyle E_s = \\frac{4 \\cdot 2\\alpha^2 + 4 \\cdot \\alpha^2}{8} = 1.5\\alpha^2$. With $k = 3$, $E_b = \\frac{\\alpha^2}{2} \\Rightarrow \\alpha^2 = 2E_b$. Each point has $A_{\\min} = 2$ neighbors at $d_{\\min} = \\alpha$. So $\\displaystyle P_s \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$."
  },
  {
    ch: 8, n: 7, type: "single",
    q: "In AWGN, which statement is TRUE comparing BER performance of binary antipodal vs. orthogonal constellations?",
    opts: [
      "Orthogonal signals outperform antipodal signals at all $E_b / N_0$.",
      "Antipodal signals perform better, gaining about $3\\text{ dB}$ in $E_b / N_0$ over orthogonal signals for the same BER.",
      "Both have identical theoretical performance.",
      "Orthogonal signals require less than half the received power of antipodal signals for the same error rate."
    ],
    ans: [1],
    exp: "Antipodal modulation provides a $3\\text{ dB}$ $E_b / N_0$ advantage over orthogonal modulation."
  },
  {
    ch: 8, n: 8, type: "single",
    q: "For $\\displaystyle s(t) = \\sum a[n] p(t - nT)$ where $a[n]$ are i.i.d. zero-mean symbols with variance $\\sigma_a^2$ and $P(f) = \\mathcal{F}\\{p(t)\\}$, what is the PSD $G_s(f)$?",
    opts: [
      "$\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} |P(f)|^2$",
      "$G_s(f) = \\sigma_a^2 T |P(f)|^2$",
      "$\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} P(f)$",
      "$G_s(f) = \\sigma_a^2 T P(f)$"
    ],
    ans: [0],
    exp: "For zero-mean i.i.d. symbols, the PSD is $\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} |P(f)|^2$."
  },
  {
    ch: 8, n: 9, type: "single",
    q: "What is the primary purpose of Gray labeling in modulation schemes?",
    opts: [
      "Ensure adjacent symbols (minimum Euclidean distance) differ by only 1 bit, minimizing BER when a symbol is confused with a neighbor.",
      "Increase Euclidean distance between constellation points.",
      "Flatten the power spectrum in the frequency domain.",
      "Simplify matched filter structure at the receiver."
    ],
    ans: [0],
    exp: "Gray labeling minimizes the Hamming distance (to 1 bit) between nearest-neighbor symbols."
  },
  {
    ch: 8, n: 10, type: "multi",
    q: "4-point constellation $s_1=(A,A)$, $s_2=(-A,A)$, $s_3=(-A,-A)$, $s_4=(A,-A)$ with Gray labeling $s_1 \\leftrightarrow 00$, $s_2 \\leftrightarrow 01$, $s_3 \\leftrightarrow 11$, $s_4 \\leftrightarrow 10$. Which are TRUE as $E_b / N_0 \\to \\infty$?",
    opts: [
      "$d_{\\min} = 2A$",
      "$A_{\\min} = 2$",
      "$w_{\\min} = 2$",
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    ans: [0, 1, 2, 3],
    exp: "$d_{\\min} = 2A$, each symbol has $A_{\\min} = 2$ nearest neighbors with total Hamming distance $w_{\\min} = 1 + 1 = 2$, and $\\displaystyle P_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },
  {
    ch: 8, n: 11, type: "single",
    q: "In the system above (Q10), if we swap the labels of $s_3$ and $s_4$ (so $s_3 \\leftrightarrow 10$, $s_4 \\leftrightarrow 11$), what is the new BER?",
    opts: [
      "$\\displaystyle \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{5}{8}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{7}{8}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    ans: [0],
    exp: "Each symbol now has one neighbor differing by 1 bit and one differing by 2 bits (sum $= 3$). Thus $\\displaystyle P_b(e) \\approx \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },

  // ================= CHAPTER 9 (14 Qs) =================
  {
    ch: 9, n: 1, type: "single",
    q: "What does ISI stand for?",
    opts: [
      "Inter Signaling Interference.",
      "Inter Symbol Interference.",
      "Inter Signal Interference.",
      "Inter System Interference."
    ],
    ans: [1],
    exp: "ISI stands for Inter-Symbol Interference."
  },
  {
    ch: 9, n: 2, type: "single",
    q: "Which of the following can cause Inter-Symbol Interference (ISI)?",
    opts: [
      "Filtering matched to the channel.",
      "Too high frequency.",
      "Data transmission rate being too fast.",
      "Transmitted signal amplitude being too large."
    ],
    ans: [2],
    exp: "Transmitting symbols too fast through a bandlimited channel causes pulses to spread and overlap (ISI)."
  },
  {
    ch: 9, n: 3, type: "single",
    q: "Which is the impulse response $h(t)$ of a Root Raised Cosine (RRC) filter with roll-off factor $\\alpha$?",
    opts: [
      "$\\displaystyle h(t) = \\frac{4\\alpha}{\\pi\\sqrt{T}} \\cdot \\frac{\\cos\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right) + \\frac{T}{4\\alpha t}\\sin\\left(\\frac{(1-\\alpha)\\pi t}{T}\\right)}{1 - \\left(\\frac{4\\alpha t}{T}\\right)^2}$",
      "$\\displaystyle h(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T} \\cdot \\frac{\\cos(\\alpha\\pi t / T)}{1 - (2\\alpha t / T)^2}$",
      "$\\displaystyle h(t) = \\frac{\\sin\\left(\\frac{(1-\\alpha)\\pi t}{T}\\right) + 2\\alpha\\frac{t}{T}\\cos\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right)}{\\frac{\\pi t}{T}\\left(1 - \\left(\\frac{2\\alpha t}{T}\\right)^2\\right)}$",
      "$\\displaystyle h(t) = \\frac{\\sin\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right)}{\\pi t / T}$"
    ],
    ans: [0],
    exp: "Option A is the Root Raised Cosine (RRC) impulse response. (Option B is the standard Raised Cosine filter.)"
  },
  {
    ch: 9, n: 4, type: "single",
    q: "What is the Nyquist criterion in the time domain?",
    opts: [
      "The signal spectrum must be strictly bandlimited to avoid aliasing.",
      "After filtering, the impulse response must equal 0 at all symbol sampling instants except at the center instant.",
      "The sampling period must exceed twice the highest signal frequency.",
      "The filter magnitude response must be completely flat in the passband."
    ],
    ans: [1],
    exp: "For zero ISI, the overall pulse $h(kT)$ must be $1$ for $k = 0$ and $0$ for all $k \\neq 0$."
  },
  {
    ch: 9, n: 5, type: "single",
    q: "What is the time-domain impulse response of an ideal low-pass filter?",
    opts: [
      "$h(t) = e^{-j2\\pi f_0 t}$",
      "$\\displaystyle h(t) = \\frac{\\sin(\\pi t)}{\\pi t}$",
      "$\\displaystyle h(t) = \\begin{cases} 2f_0, & t = 0 \\\\ \\frac{\\sin(2\\pi f_0 t)}{\\pi t}, & t \\neq 0 \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} 1, & t = 0 \\\\ 0, & t \\neq 0 \\end{cases}$"
    ],
    ans: [2],
    exp: "The inverse Fourier transform of $\\operatorname{rect}\\left(\\frac{f}{2f_0}\\right)$ is $\\displaystyle 2f_0\\operatorname{sinc}(2f_0 t) = \\frac{\\sin(2\\pi f_0 t)}{\\pi t}$ (and $2f_0$ at $t = 0$)."
  },
  {
    ch: 9, n: 6, type: "multi",
    q: "Why can an ideal low-pass filter NOT be realized in practice?",
    opts: [
      "It has an infinite-duration impulse response in time, making it physically unrealizable (non-causal).",
      "It is a causal system, so it can be realized in practice.",
      "Its bandwidth is too narrow for practical signals.",
      "It requires an absolute frequency cutoff (infinite slope), impossible with real components."
    ],
    ans: [0, 3],
    exp: "Ideal LPFs are non-causal with infinite impulse duration and require an infinitely steep brick-wall cutoff."
  },
  {
    ch: 9, n: 7, type: "single",
    q: "How is the $-3\\text{ dB}$ cutoff frequency of a low-pass filter defined?",
    opts: [
      "The frequency where the filter response equals 0.",
      "The highest frequency of the input signal.",
      "The frequency where output signal power equals 0.",
      "The frequency where the magnitude response drops to $1/\\sqrt{2}$ of its maximum passband value."
    ],
    ans: [3],
    exp: "$-3\\text{ dB}$ corresponds to half power, which is $1/\\sqrt{2} \\approx 0.707$ in amplitude."
  },
  {
    ch: 9, n: 8, type: "single",
    q: "Which statement is TRUE about the application of a Root Raised Cosine (RRC) filter?",
    opts: [
      "Removes all high-frequency components from the received signal.",
      "Reduces Inter-Symbol Interference (ISI) in the received signal.",
      "Boosts low-frequency components of the desired signal.",
      "Minimizes all frequency noise in the received signal."
    ],
    ans: [1],
    exp: "RRC pulse shaping (matched at TX and RX to form RC) suppresses ISI."
  },
  {
    ch: 9, n: 9, type: "single",
    q: "For $x(t) = p(t) * h(t)$ with matched filter $h(t) = p(T - t)$, what is the minimum max frequency (Nyquist bandwidth) for zero ISI?",
    opts: ["$\\displaystyle \\frac{1}{4T}$", "$\\displaystyle \\frac{1}{3T}$", "Less than $\\displaystyle \\frac{1}{2T}$", "$\\displaystyle \\frac{1}{2T}$"],
    ans: [3],
    exp: "The minimum baseband bandwidth required for zero ISI is the Nyquist bandwidth $\\frac{1}{2T}$."
  },
  {
    ch: 9, n: 10, type: "single",
    q: "To achieve zero ISI, what condition must the overall frequency response $X(f)$ satisfy under the Nyquist criterion?",
    opts: [
      "The sum of shifted copies of $X(f)$ spaced by $1/T$ must equal a constant (specifically $T$).",
      "$X(f)$ must be an ideal rectangle of width $1/T$.",
      "$X(f)$ must be $0$ for all $f > 1/(2T)$.",
      "The sum of time-domain samples must equal 1."
    ],
    ans: [0],
    exp: "Nyquist frequency-domain criterion: $\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = T$ (constant)."
  },
  {
    ch: 9, n: 11, type: "single",
    q: "A Raised Cosine filter has symbol rate $R = 1/T = 2\\text{ MHz}$ and roll-off factor $\\alpha = 0.25$. What is its absolute baseband bandwidth?",
    opts: ["1 MHz", "1.25 MHz", "2 MHz", "2.25 MHz"],
    ans: [1],
    exp: "$\\displaystyle B = \\frac{1 + \\alpha}{2T} = \\frac{(1 + 0.25) \\times 2\\text{ MHz}}{2} = 1.25\\text{ MHz}$."
  },
  {
    ch: 9, n: 12, type: "single",
    q: "Why do practical systems split a Root Raised Cosine (RRC) filter evenly between TX and RX instead of using one Raised Cosine filter?",
    opts: [
      "To reduce computational complexity at the receiver.",
      "To make carrier recovery easier at the receiver.",
      "So the overall response satisfies the Nyquist zero-ISI criterion while acting as a matched filter maximizing SNR at the receiver.",
      "To completely eliminate colored noise from the channel."
    ],
    ans: [2],
    exp: "TX RRC $\\times$ RX RRC $=$ RC (zero ISI), and RX RRC is matched to TX RRC (maximum SNR in AWGN)."
  },
  {
    ch: 9, n: 13, type: "multi", flag: "typo",
    q: "Which of the following conclusions are TRUE?",
    opts: [
      "The Raised Cosine filter (PDF writes 'RRC') satisfies the Nyquist criterion for all roll-off factors $\\alpha \\in [0, 1]$.",
      "The signal $y(t) = s(t) \\otimes h(t)$ (with matched filter $h(t)$ and $s(t) = 1$, $0 \\leq t < T$) satisfies the time-domain Nyquist criterion.",
      "The signal $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ has power $A^2$.",
      "The signal $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ has energy $A^2$."
    ],
    ans: [0, 1, 2],
    exp: "NOTE: Technically the Raised Cosine (RC) filter satisfies Nyquist, not a single RRC. A rectangular pulse convolved with its matched filter gives a triangle zero at all non-peak multiples of $T$. Complex exponential has power $A^2$ (infinite energy)."
  },
  {
    ch: 9, n: 14, type: "single",
    q: "What is the bandwidth of an ideal low-pass Nyquist filter?",
    opts: ["$\\displaystyle \\frac{1 + \\alpha}{2T}$", "$\\displaystyle \\frac{1 + \\alpha}{T}$", "$\\displaystyle \\frac{1}{T}$", "$\\displaystyle \\frac{1}{2T}$"],
    ans: [3],
    exp: "An ideal low-pass Nyquist filter has $\\alpha = 0$, giving baseband bandwidth $\\frac{1}{2T}$."
  },

  // ================= CHAPTER 10 (15 Qs) =================
  {
    ch: 10, n: 1, type: "single",
    q: "What is the dimension of the signal space for $m$-PAM modulation?",
    opts: ["1", "2", "3", "4"],
    ans: [0],
    exp: "$m$-PAM is a 1-dimensional modulation scheme."
  },
  {
    ch: 10, n: 2, type: "single",
    q: "What is Time jitter?",
    opts: [
      "Variation of signal amplitude over time.",
      "Random fluctuation of sampling instants or signal transition instants relative to their ideal timing positions.",
      "Linear phase distortion of the system.",
      "Signal power attenuation through the channel."
    ],
    ans: [1],
    exp: "Time jitter refers to random timing deviations around ideal sampling or transition instants."
  },
  {
    ch: 10, n: 3, type: "single",
    q: "What is Linear modulation?",
    opts: [
      "A modulation technique where the transmitted signal is a linear sum of data-bearing pulses with amplitude or phase varying linearly with the symbol sequence.",
      "A technique where the carrier frequency varies with the data.",
      "A technique where the transmitted signal amplitude is always constant.",
      "A technique applicable only to analog signals."
    ],
    ans: [0],
    exp: "Linear modulation constructs $s(t)$ as a linear superposition of shifted pulses weighted by the symbols."
  },
  {
    ch: 10, n: 4, type: "multi",
    q: "Which of the following modulation schemes belong to Linear modulation?",
    opts: ["PAM", "ASK", "PSK", "FSK"],
    ans: [0, 1, 2],
    exp: "PAM, ASK, and PSK are linear modulations. FSK is a non-linear modulation."
  },
  {
    ch: 10, n: 5, type: "single",
    q: "What is Baseband modulation?",
    opts: [
      "A technique where the carrier frequency is shifted to a high-frequency band for transmission.",
      "A technique that changes only the carrier phase.",
      "A technique where the signal is transmitted directly in a low-frequency band around 0 Hz without a high-frequency carrier.",
      "A technique applicable only to analog signals."
    ],
    ans: [2],
    exp: "Baseband transmission sends signals directly around 0 Hz without upconverting to a carrier."
  },
  {
    ch: 10, n: 6, type: "single",
    q: "What information can an Eye-diagram provide?",
    opts: [
      "The modulation method used.",
      "Timing variations between signals.",
      "Signal-to-noise ratio (SNR).",
      "All of the above."
    ],
    ans: [3],
    exp: "An eye diagram reveals modulation levels, timing jitter, ISI, noise margin, and SNR."
  },
  {
    ch: 10, n: 7, type: "single",
    q: "In an Eye-diagram, what does a wide-open eye indicate?",
    opts: [
      "Average signal amplitude is larger than nominal.",
      "Small ISI, wide sampling region, and low sensitivity to noise.",
      "Sampling instant is heavily offset from optimal.",
      "Phase noise dominates the system."
    ],
    ans: [1],
    exp: "A wide-open eye indicates minimal ISI, generous timing margin, and high noise immunity."
  },
  {
    ch: 10, n: 8, type: "multi",
    q: "Why is $m$-ASK rarely used in practice?",
    opts: [
      "Poor immunity to amplitude noise and channel fading.",
      "Requires much larger bandwidth than other modulation schemes.",
      "Cannot be implemented in digital communication systems.",
      "Lower spectral efficiency compared to $m$-PAM and modern $m$-QAM."
    ],
    ans: [0, 3],
    exp: "$m$-ASK is very susceptible to amplitude noise/fading and is less spectrally efficient than modern schemes like $m$-QAM."
  },
  {
    ch: 10, n: 9, type: "multi",
    q: "What are the basic characteristics of an Eye-diagram?",
    opts: [
      "Peak distortion, reflecting the maximum amplitude distortion of the signal.",
      "Noise margin, indicating noise immunity at the sampling instant.",
      "Distortion of zero crossings, reflecting timing error and jitter.",
      "Vertical and horizontal eye opening, related to ISI and timing offsets."
    ],
    ans: [0, 1, 2, 3],
    exp: "All four are standard key metrics read directly from an eye diagram."
  },
  {
    ch: 10, n: 10, type: "single",
    q: "A baseband channel has bandwidth $B$, using 4-PAM and RRC TX/RX filters with roll-off $\\alpha$. What are max bit rate $R_b$ and spectral efficiency $\\eta$?",
    opts: [
      "$\\displaystyle R_b = \\frac{2B}{1+\\alpha},\\; \\eta = \\frac{2}{1+\\alpha}\\text{ (bit/s/Hz)}$",
      "$\\displaystyle R_b = \\frac{4B}{1+\\alpha},\\; \\eta = \\frac{4}{1+\\alpha}\\text{ (bit/s/Hz)}$",
      "$R_b = 2B(1+\\alpha),\\; \\eta = 2(1+\\alpha)\\text{ (bit/s/Hz)}$",
      "$\\displaystyle R_b = \\frac{B}{1+\\alpha},\\; \\eta = \\frac{1}{1+\\alpha}\\text{ (bit/s/Hz)}$"
    ],
    ans: [1],
    exp: "$\\displaystyle R_s = \\frac{2B}{1+\\alpha}$. For 4-PAM, $k = 2$ bits/symbol, so $\\displaystyle R_b = 2R_s = \\frac{4B}{1+\\alpha}$ and $\\displaystyle \\eta = \\frac{R_b}{B} = \\frac{4}{1+\\alpha}$."
  },
  {
    ch: 10, n: 11, type: "single",
    q: "In a receiver eye diagram, what does the vertical opening of the 'eye' reflect?",
    opts: [
      "System sensitivity to timing jitter.",
      "Transition rate and system bandwidth.",
      "Noise immunity (directly related to SNR); a wider eye means less noise sensitivity.",
      "Signal distortion at zero crossings."
    ],
    ans: [2],
    exp: "Vertical eye opening directly measures the noise margin / SNR immunity."
  },
  {
    ch: 10, n: 12, type: "single",
    q: "When increasing modulation order $m$ in $m$-PAM (e.g., 2-PAM → 4-PAM → 8-PAM) over the same baseband channel, what happens?",
    opts: [
      "Both spectral efficiency and reliability increase.",
      "Spectral efficiency decreases, reliability increases.",
      "Spectral efficiency increases, but reliability decreases (higher error probability at the same $E_b / N_0$).",
      "Spectral efficiency decreases, reliability is unchanged."
    ],
    ans: [2],
    exp: "Increasing $m$ packs more bits per symbol (higher $\\eta$) but shrinks spacing between levels (higher error rate for fixed $E_b / N_0$)."
  },
  {
    ch: 10, n: 13, type: "single",
    q: "For $m$-PAM ($m = 2^k$) with RRC roll-off $\\alpha$, what is the spectral efficiency $\\eta$?",
    opts: ["$\\eta = 2k$", "$\\displaystyle \\eta = \\frac{k}{1 + \\alpha}$", "$\\displaystyle \\eta = \\frac{2k}{1 + \\alpha}$", "$\\displaystyle \\eta = \\frac{k}{2(1 + \\alpha)}$"],
    ans: [2],
    exp: "Baseband $\\displaystyle R_s = \\frac{2B}{1 + \\alpha}$ and $R_b = k R_s \\Rightarrow \\displaystyle \\eta = \\frac{R_b}{B} = \\frac{2k}{1 + \\alpha}$."
  },
  {
    ch: 10, n: 14, type: "multi",
    q: "Given three PAM signals on $[0, 4]$: $s_1 = +\\frac{1}{2}$ on $[0, 2)$, $-\\frac{1}{2}$ on $[2, 4)$; $s_2 = +\\frac{1}{2}$ on $[0, 4)$; $s_3 = +\\frac{1}{2}$ on $[0, 1] \\cup [2, 3]$, $-\\frac{1}{2}$ on $[1, 2] \\cup [3, 4]$. Which are TRUE?",
    opts: [
      "Signal $s_1$ has energy $E_{s_1} = 1$.",
      "Signals $s_1, s_2, s_3$ are mutually orthogonal.",
      "Signal $s_3$ has energy $E_{s_3} = 1$.",
      "Signal $s_2$ has energy $E_{s_2} = 1$."
    ],
    ans: [0, 1, 2, 3],
    exp: "Each signal has energy $4 \\times (\\frac{1}{2})^2 = 1$, and all pairwise inner products equal $0$ (mutually orthonormal)."
  },
  {
    ch: 10, n: 15, type: "multi",
    q: "For 4-PAM constellation $M = \\{-3\\alpha, -\\alpha, \\alpha, 3\\alpha\\}$, which conclusions are TRUE?",
    opts: [
      "A valid Gray labeling is $00 \\leftrightarrow -3\\alpha,\\; 01 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 10 \\leftrightarrow 3\\alpha$.",
      "Symbol error probability is $\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "Bit error probability with the labeling in A is $\\displaystyle P_b(e) \\approx \\frac{3}{8}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "A valid Gray labeling is $00 \\leftrightarrow -3\\alpha,\\; 10 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 01 \\leftrightarrow 3\\alpha$."
    ],
    ans: [0, 1, 2, 3],
    exp: "Both A and D are valid Gray codes (adjacent symbols differ by 1 bit). $\\displaystyle P_s = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$ and $\\displaystyle P_b \\approx \\frac{P_s}{2} = \\frac{3}{8}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$."
  },

  // ================= CHAPTER 11 (13 Qs) =================
  {
    ch: 11, n: 1, type: "multi", flag: "corrected",
    q: "Which of the following constellations can be generated by $m$-PSK modulation?",
    opts: [
      "$\\{s_k = A e^{j(\\pi/7 + 2\\pi k/8)},\\; k = 0, 1, \\ldots, 7\\}$",
      "$\\{s_k = A e^{j(\\pi/5 + 2\\pi k/16)},\\; k = 0, 1, \\ldots, 15\\}$",
      "$\\{s_k = A_k e^{j(\\pi/6)},\\; k = 0, 1, \\ldots, 7\\}$",
      "$\\{s_{k_1, k_2} = (2k_1 - 1) + j(2k_2 - 1),\\; k_1, k_2 \\in \\{0, 1\\}\\}$"
    ],
    ans: [0, 1, 3],
    exp: "CORRECTION vs PDF: The PDF missed option D! The 4 points $\\{1+j, 1-j, -1+j, -1-j\\}$ all lie on a circle of radius $\\sqrt{2}$ equally spaced by $\\pi/2$, which IS 4-PSK (QPSK, identical to 4-QAM)."
  },
  {
    ch: 11, n: 2, type: "single",
    q: "How many bits per symbol does BPSK modulate?",
    opts: ["2 bits/symbol.", "1 bit/symbol.", "8 bits/symbol.", "4 bits/symbol."],
    ans: [1],
    exp: "Binary PSK ($m = 2$) carries $\\log_2(2) = 1$ bit per symbol."
  },
  {
    ch: 11, n: 3, type: "single",
    q: "What are modulation methods used for?",
    opts: [
      "Transmitting different signals separately.",
      "Ensuring information can be transmitted over long distances.",
      "Enabling feasible antenna sizes.",
      "Reducing bandwidth."
    ],
    ans: [1],
    exp: "Modulation shifts signals to suitable carrier frequencies for long-distance transmission (note: it also enables practical antenna sizes in general)."
  },
  {
    ch: 11, n: 4, type: "single",
    q: "What type of modulation is $m$-PSK?",
    opts: [
      "High-pass modulation.",
      "Bandpass (passband) modulation.",
      "Low-pass modulation.",
      "Band-stop modulation."
    ],
    ans: [1],
    exp: "$m$-PSK modulates a high-frequency carrier's phase, making it a bandpass (passband) modulation."
  },
  {
    ch: 11, n: 5, type: "single",
    q: "Which statement is correct about a basis of a signal space in telecommunications?",
    opts: [
      "A signal space can be fully determined by a subset of the basis signals.",
      "The basis signals are orthogonal and every signal in the space can be represented as a linear combination of them.",
      "Basis signals may be non-orthogonal as long as they have unit energy.",
      "None of the above."
    ],
    ans: [1],
    exp: "An orthogonal basis consists of orthogonal signals that span the entire signal space."
  },
  {
    ch: 11, n: 6, type: "multi", flag: "corrected",
    q: "Which statements are correct about an orthonormal basis of a vector space?",
    opts: [
      "The same set of linearly independent vectors, ordered differently, produces a different orthonormal basis (via Gram–Schmidt).",
      "The same set of linearly independent vectors, ordered differently, produces the same orthonormal basis.",
      "For any basis of a finite-dimensional vector space, there exists an inner product under which it is orthonormal.",
      "For any basis of a finite-dimensional vector space, there always exists a linear transformation mapping it to an orthonormal basis."
    ],
    ans: [0, 2, 3],
    exp: "CORRECTION vs PDF: The PDF selected B ('same orthonormal basis'). Gram–Schmidt depends on input order, so reordering vectors generally produces a DIFFERENT orthonormal basis (A)."
  },
  {
    ch: 11, n: 7, type: "single",
    q: "In $m$-PSK modulation, when $m$ increases (at fixed $E_b / N_0$), what happens to the error probability?",
    opts: ["Increases.", "Decreases.", "Unchanged.", "Undetermined."],
    ans: [0],
    exp: "Higher $m$ places constellation points closer together on the circle, increasing error probability."
  },
  {
    ch: 11, n: 8, type: "single",
    q: "For 4-PSK modulation, what is the symbol error probability as $E_b / N_0 \\to +\\infty$?",
    opts: [
      "$\\displaystyle P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: [3],
    exp: "For 4-PSK (QPSK), $\\displaystyle P_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ at high SNR."
  },
  {
    ch: 11, n: 9, type: "single",
    q: "Which accurately describes the $m$-PSK constellation in a 2D signal space?",
    opts: [
      "Points lie on a straight line symmetric about the origin.",
      "Points lie on concentric squares with different amplitudes.",
      "Points are equally spaced on a circle (same amplitude, different phases).",
      "Points share the same phase with different amplitudes."
    ],
    ans: [2],
    exp: "$m$-PSK points have constant radius (amplitude) and equally spaced phase angles $2\\pi k / m$."
  },
  {
    ch: 11, n: 10, type: "single",
    q: "When increasing $m$ in $m$-PSK (e.g., 4-PSK → 8-PSK → 16-PSK) while keeping bit energy $E_b$ constant, what happens?",
    opts: [
      "Spectral efficiency decreases, error rate decreases.",
      "Spectral efficiency increases, but BER increases (worse performance).",
      "Spectral efficiency increases and BER decreases.",
      "No change in efficiency or error probability."
    ],
    ans: [1],
    exp: "Higher $m$ gives more bits/symbol (better spectral efficiency) at the cost of higher BER for fixed $E_b$."
  },
  {
    ch: 11, n: 11, type: "single",
    q: "Under ideal conditions (Nyquist filter, $\\alpha = 0$), what is the spectral efficiency $\\eta$ of 4-PSK?",
    opts: ["1 bps/Hz", "2 bps/Hz", "4 bps/Hz", "0.5 bps/Hz"],
    ans: [1],
    exp: "For passband $m$-PSK with $\\alpha = 0$, $\\eta = \\log_2(m) = \\log_2(4) = 2\\text{ bps/Hz}$."
  },
  {
    ch: 11, n: 12, type: "multi", flag: "typo",
    q: "For $M = \\{s_1(t) = 10\\cos(2\\pi f_0 t),\\; s_2(t) = 10\\cos(2\\pi f_0 t - \\pi)\\}$, select the TRUE statements.",
    opts: [
      "Orthonormal basis is $\\displaystyle b(t) = \\frac{10}{\\sqrt{50T}} \\cos(2\\pi f_0 t)$.",
      "Energy of $s_1$ is $E_{s_1} = 100T$.",
      "Energy of $s_2$ is $E_{s_2} = 50T$.",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{50T}{2N_0}}\\right)$ when noise $n \\sim \\mathcal{N}(0, 2N_0)$."
    ],
    ans: [0, 2, 3],
    exp: "$\\displaystyle E_s = \\int_{0}^{T} 100\\cos^2(2\\pi f_0 t)\\,dt = 50T$, so $b(t) = s_1(t) / \\sqrt{50T}$. NOTE: In D, literally using $\\sigma^2 = 2N_0$ gives $4N_0$ in the denominator ($2\\sigma^2 = 4N_0$); the PDF key intended D as true (likely typo for $\\mathcal{N}(0, N_0)$)."
  },
  {
    ch: 11, n: 13, type: "multi", flag: "typo",
    q: "4-PSK with $s_1 = \\alpha_1 b_1 + \\beta_1 b_2$, $s_2 = -\\alpha_1 b_1 + \\beta_1 b_2$, $s_3 = -\\alpha_1 b_1 - \\beta_1 b_2$, $s_4 = \\alpha_1 b_1 - \\beta_1 b_2$ and independent noise $n_{b_1}, n_{b_2} \\sim \\mathcal{N}(0, N_0 / 2)$. Which are TRUE?",
    opts: [
      "Symbol energy is $E_s = \\alpha_1^2 + \\beta_1^2$.",
      "Symbol energy is $\\displaystyle E_s = \\frac{\\alpha_1^2 + \\beta_1^2}{2}$.",
      "Symbol error probability is $\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$.",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$."
    ],
    ans: [0, 2],
    exp: "$E_s = \\alpha_1^2 + \\beta_1^2$. NOTE: Option C is the high-SNR union bound; the exact formula is $\\displaystyle \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$. Option D omits the second $\\frac{1}{2}\\operatorname{erfc}$ term."
  },

  // ================= CHAPTER 12: ICE GOOGLE FORM (89 unique verified Qs) =================
  {
    ch: 12, n: 1, type: "single",
    q: "According to the Nyquist–Shannon sampling theorem, the aliasing phenomenon occurs if:",
    opts: [
      "The sampling rate is less than twice the system bandwidth.",
      "The aliasing effect is supported by another theorem, not the Nyquist–Shannon theorem.",
      "The sampling rate is at least twice the system bandwidth.",
      "The signal is sparsely sampled."
    ],
    ans: [0],
    exp: "Aliasing occurs when $f_s < 2B$ (below the Nyquist rate), causing spectral replicas to overlap."
  },
  {
    ch: 12, n: 2, type: "single",
    q: "If the signal frequency is $m$ times the bit-stream transmission rate $R$, how many bits are transmitted in one signal period?",
    opts: [
      "$\\displaystyle \\frac{1}{m} R$ (bits)",
      "$\\displaystyle \\frac{1}{mR}$ (bits)",
      "$mR$ (bits)",
      "$\\displaystyle \\frac{1}{m}$ (bits)"
    ],
    ans: [3],
    exp: "$f = mR \\Rightarrow$ period $T = \\frac{1}{mR}$. Bits transmitted per period $= R \\times T = \\frac{R}{mR} = \\frac{1}{m}$ bits."
  },
  {
    ch: 12, n: 3, type: "single", flag: "typo",
    q: "[Form Q68] Which waveform(s) show flat-top sampling / sample-and-hold pulses? (1) Continuous analog $y(t)$; (2) Staircase zero-order hold; (3) Natural sampling pulse train (curved tops); (4) Flat-top sampling pulse train (horizontal tops).",
    opts: [
      "(2)",
      "(4)",
      "(2) and (4)"
    ],
    ans: [1],
    exp: "Form note: The original question stem was cut off in the Google Form image. Waveform (4) is standard flat-top PAM sampling, while (2) is staircase sample-and-hold (zero-order hold)."
  },
  {
    ch: 12, n: 4, type: "single",
    q: "Given two independent Gaussian random variables $X_1 \\sim \\mathcal{N}(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim \\mathcal{N}(\\mu_2, \\sigma_2^2)$, what is the distribution of $X = X_1 + X_2$?",
    opts: [
      "Gaussian with variance $\\sigma^2 = \\max(\\sigma_1^2, \\sigma_2^2)$",
      "Gaussian with variance $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$",
      "Not Gaussian with variance $\\sigma^2 = \\min(\\sigma_1^2, \\sigma_2^2)$",
      "Gaussian with variance $\\sigma^2 = \\min(\\sigma_1^2, \\sigma_2^2)$"
    ],
    ans: [1],
    exp: "The sum of independent Gaussian random variables is Gaussian, and its variance equals the sum of the individual variances: $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$."
  },
  {
    ch: 12, n: 5, type: "single",
    q: "The number of bits transmitted in one second is called:",
    opts: [
      "Coding rate",
      "Modulation rate",
      "Data transmission rate",
      "None of the above"
    ],
    ans: [2],
    exp: "Data transmission rate (bit rate, bps) measures bits transmitted per second."
  },
  {
    ch: 12, n: 6, type: "single",
    q: "What is an ergodic process?",
    opts: [
      "All of the above",
      "Time properties and statistical properties are similar",
      "Time properties can be studied from statistical properties",
      "Statistical properties can be studied from time properties"
    ],
    ans: [0],
    exp: "For an ergodic random process, time averages equal ensemble (statistical) averages, so each can be inferred from the other."
  },
  {
    ch: 12, n: 7, type: "single",
    q: "Based on the BER vs. $E_b / N_0$ (dB) graph comparing BPSK/QPSK, 8-PSK, and 16-PSK, which statement is TRUE?",
    opts: [
      "16-PSK has the worst BER performance.",
      "BPSK and QPSK have the same (and best) BER performance.",
      "QPSK has a data transmission rate twice that of BPSK (for the same symbol rate/bandwidth).",
      "All of the above"
    ],
    ans: [3],
    exp: "BPSK and QPSK share the same BER vs. $E_b / N_0$ curve (QPSK sends 2 bits/symbol), while higher-order $m$-PSK (8-PSK, 16-PSK) degrades progressively."
  },
  {
    ch: 12, n: 8, type: "single",
    q: "Two binary values are represented by two different carrier frequencies in:",
    opts: ["PSK", "ASK", "FSK", "None of the above"],
    ans: [2],
    exp: "Frequency Shift Keying (FSK) encodes binary 0 and 1 using distinct carrier frequencies."
  },
  {
    ch: 12, n: 9, type: "single",
    q: "An eye diagram provides information about:",
    opts: [
      "Signal-to-noise ratio (SNR)",
      "Information modulation method",
      "All of the above",
      "Clock jitter (timing variation between signals)"
    ],
    ans: [3],
    exp: "Corrected/best answer: Eye diagrams directly reveal noise margin, ISI, optimal sampling instant, and clock jitter — they do NOT identify the modulation method uniquely."
  },
  {
    ch: 12, n: 10, type: "single", flag: "typo",
    q: "Examples of filters that satisfy the Nyquist criterion for zero ISI:",
    opts: [
      "Both raised cosine and root raised cosine filters",
      "Raised cosine filter",
      "Root raised cosine filter",
      "Cosine filter"
    ],
    ans: [1],
    exp: "Note: Strictly, the Raised Cosine (RC) filter satisfies the Nyquist zero-ISI criterion. A single Root Raised Cosine (RRC) filter does NOT — only a matched TX+RX pair of RRC filters produces an overall RC response."
  },
  {
    ch: 12, n: 11, type: "single",
    q: "What modulation shows constant carrier amplitude with high frequency during Logic 1 and low frequency during Logic 0?",
    opts: ["FSK", "PSK", "ASK", "RZ"],
    ans: [0],
    exp: "Switching carrier frequency between high (1) and low (0) at constant amplitude is Binary FSK."
  },
  {
    ch: 12, n: 12, type: "single",
    q: "Which expression is the Nyquist criterion for zero ISI in the frequency domain?",
    opts: [
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{2n}{T}\\right) = T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = 0.5T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{2T}\\right) = T$"
    ],
    ans: [0],
    exp: "The folded spectrum summed over shifts of $1/T$ must equal the constant $T$ for zero ISI at symbol instants $kT$."
  },
  {
    ch: 12, n: 13, type: "single",
    q: "For a digital communication system with bit rate $M\\text{ kbps}$ and 8-PSK modulation, the minimum (Nyquist) passband bandwidth is:",
    opts: ["$2M\\text{ kHz}$", "$M/3\\text{ kHz}$", "$M/2\\text{ kHz}$", "$M\\text{ kHz}$"],
    ans: [1],
    exp: "8-PSK carries $\\log_2(8) = 3$ bits/symbol $\\Rightarrow$ symbol rate $R_s = M/3\\text{ kbaud} \\Rightarrow$ minimum passband bandwidth $B = R_s = M/3\\text{ kHz}$."
  },
  {
    ch: 12, n: 14, type: "single",
    q: "What conditions must be satisfied for a good digital communication system?",
    opts: [
      "All of the above",
      "High reliability",
      "Low transmission power",
      "High transmission rate"
    ],
    ans: [0],
    exp: "A good digital communication system balances high data rate, low BER (high reliability), and low transmit power."
  },
  {
    ch: 12, n: 15, type: "single",
    q: "What causes the received signal to differ from the transmitted signal (choose the best answer)?",
    opts: [
      "The appearance of artificial interference phenomena",
      "The appearance of natural interference phenomena",
      "The appearance of noise",
      "The appearance of noise and interference sources"
    ],
    ans: [3],
    exp: "Both random noise (e.g., thermal noise) and interference (natural and artificial) distort the received signal."
  },
  {
    ch: 12, n: 16, type: "single",
    q: "What is the purpose of an eye diagram?",
    opts: [
      "None of the above",
      "To determine the optimal sampling instant at the output of the matched filter",
      "To determine the sampling rate at the output of the matched filter",
      "To determine the signal transmission time"
    ],
    ans: [1],
    exp: "The maximum vertical eye opening shows the optimal sampling instant with best noise margin and minimal ISI."
  },
  {
    ch: 12, n: 17, type: "single",
    q: "What is 2-PSK (BPSK)?",
    opts: [
      "Binary data is represented by 2 changing values of the phase angle of a cosine signal",
      "Binary data is represented by 2 changing values of the phase angle",
      "Binary data is represented by 2 changing values of the frequency",
      "None of the above"
    ],
    ans: [0],
    exp: "BPSK encodes binary 0/1 using two phase values ($0$ and $\\pi$) of a sinusoidal/cosine carrier."
  },
  {
    ch: 12, n: 18, type: "single",
    q: "Compute the average power of the periodic sawtooth signal $g(t) = t$ for $-1 < t < 1$ (period $T = 2$).",
    opts: ["$1/6$", "$1/3$", "$1/\\sqrt{3}$", "$1$"],
    ans: [1],
    exp: "$\\displaystyle P = \\frac{1}{T} \\int_{-1}^{1} t^2\\,dt = \\frac{1}{2} \\left[\\frac{t^3}{3}\\right]_{-1}^{1} = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$."
  },
  {
    ch: 12, n: 19, type: "single",
    q: "What does AWGN stand for?",
    opts: [
      "Add White Gauss Noise",
      "Additive White Gauss Noise",
      "Additive White Gaussian Noise",
      "Additional White Gaussian Noise"
    ],
    ans: [2],
    exp: "AWGN = Additive White Gaussian Noise."
  },
  {
    ch: 12, n: 20, type: "single",
    q: "If the continuous received signal follows a normal (Gaussian) distribution, its discrete projection onto a basis vector follows a:",
    opts: [
      "Uniform distribution",
      "Exponential distribution",
      "Normal (Gaussian) distribution",
      "None of the above"
    ],
    ans: [2],
    exp: "A linear projection (inner product/integral) of a Gaussian process yields a Gaussian random variable."
  },
  {
    ch: 12, n: 21, type: "single",
    q: "A Root Raised Cosine (RRC) filter pair (TX + RX) can:",
    opts: [
      "Reduce/eliminate inter-symbol interference in the received signal",
      "Increase the low-frequency component of the desired signal",
      "Minimize all frequency noise from the received signal",
      "None of the above"
    ],
    ans: [0],
    exp: "Paired TX and RX RRC filters form a Raised Cosine filter that satisfies Nyquist's zero-ISI criterion while acting as a matched filter."
  },
  {
    ch: 12, n: 22, type: "single",
    q: "What is the Gram–Schmidt algorithm used for?",
    opts: [
      "To construct an orthogonal basis for the signal constellation",
      "To construct an orthonormal basis for the signal constellation",
      "To construct linear combination representations of signals in the constellation",
      "None of the above"
    ],
    ans: [1],
    exp: "Gram–Schmidt orthogonalizes AND normalizes a set of signals into a minimum-dimension orthonormal basis (unit energy)."
  },
  {
    ch: 12, n: 23, type: "single",
    q: "ASK is rarely used in modems because:",
    opts: [
      "It is very sensitive to noise",
      "It only cares about amplitude",
      "It only switches between ON and OFF states",
      "None of the above"
    ],
    ans: [0],
    exp: "Noise and fading add directly to signal amplitude, making ASK highly susceptible to errors."
  },
  {
    ch: 12, n: 24, type: "single",
    q: "For a given error probability, binary orthogonal 2-FSK requires how many TIMES more power/$E_b$ than 2-PSK?",
    opts: ["1 time", "0 times", "2 times", "3 times"],
    ans: [2],
    exp: "2-FSK is $3\\text{ dB}$ inferior to 2-PSK (antipodal); $3\\text{ dB}$ in linear power ratio is $10^{3/10} \\approx 2$ times."
  },
  {
    ch: 12, n: 25, type: "single",
    q: "To minimize thermal noise, the operating temperature of a receiver should ideally be:",
    opts: [
      "Does not affect receiving capability",
      "Low",
      "High",
      "None of the above"
    ],
    ans: [1],
    exp: "Thermal noise power $N = kTB$ is proportional to absolute temperature $T$, so lower temperature reduces noise."
  },
  {
    ch: 12, n: 26, type: "single",
    q: "What properties are assumed for noise in this course?",
    opts: [
      "White, additive, Gaussian, and ergodic",
      "White, additive, Gaussian",
      "White, additive, Gaussian, and artificial",
      "White, additive"
    ],
    ans: [0],
    exp: "In the course model, channel noise is modeled as additive, white, Gaussian, and ergodic (stationary WGN is ergodic in mean/autocorrelation)."
  },
  {
    ch: 12, n: 27, type: "single",
    q: "ASK is a result of combining shift keying with:",
    opts: [
      "Analog modulation",
      "Amplitude modulation",
      "Digital modulation",
      "None of the above"
    ],
    ans: [1],
    exp: "Amplitude Shift Keying (ASK) is the digital form of amplitude modulation."
  },
  {
    ch: 12, n: 28, type: "single",
    q: "What is the procedure for determining the received bits at the receiver?",
    opts: [
      "Use Voronoi and Maximum Likelihood, combined with inverse mapping",
      "Project the received signal onto the orthonormal basis, determine the 'closest' constellation vector, and apply inverse mapping to recover the bits",
      "None of the above",
      "Use the Maximum Likelihood criterion"
    ],
    ans: [1],
    exp: "The optimal AWGN receiver projects $r(t)$ onto the orthonormal basis, picks the nearest signal point (minimum Euclidean distance / ML), and applies inverse binary labeling."
  },
  {
    ch: 12, n: 29, type: "single",
    q: "For a digital communication system with bit rate $M\\text{ kbps}$, 16-PAM modulation, and an RRC filter with roll-off factor $\\alpha$, the baseband system bandwidth is:",
    opts: [
      "$\\displaystyle \\frac{M(1 + \\alpha)}{8}\\text{ kHz}$",
      "$\\displaystyle \\frac{M(1 + \\alpha)}{2}\\text{ kHz}$",
      "$M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{2M(1 + \\alpha)}{3}\\text{ kHz}$"
    ],
    ans: [0],
    exp: "16-PAM has $k = 4$ bits/symbol $\\Rightarrow R_s = M/4\\text{ kbaud}$. Baseband RRC bandwidth $\\displaystyle B = \\frac{R_s(1 + \\alpha)}{2} = \\frac{M(1 + \\alpha)}{8}\\text{ kHz}$."
  },
  {
    ch: 12, n: 30, type: "single",
    q: "Which statement is TRUE about a typical energy signal $g(t)$?",
    opts: [
      "An energy signal is always a discontinuous function",
      "An energy signal has amplitude approaching $0$ as $t \\to \\pm\\infty$",
      "An energy signal has unbounded amplitude as $t \\to \\infty$",
      "None of the above"
    ],
    ans: [1],
    exp: "For $\\displaystyle \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt < \\infty$ to converge, well-behaved energy signals decay toward $0$ as $|t| \\to \\infty$."
  },
  {
    ch: 12, n: 31, type: "single",
    q: "What is the bandwidth of a signal?",
    opts: [
      "The frequency range licensed by the frequency authority for the transmission channel",
      "The data transmission rate of the information source",
      "The frequency range where most of the signal's energy is concentrated",
      "The maximum transmission rate of the channel"
    ],
    ans: [2],
    exp: "Signal bandwidth is the span of frequencies containing the significant/majority portion of the signal's energy or power."
  },
  {
    ch: 12, n: 32, type: "single",
    q: "Time jitter is:",
    opts: [
      "Deviation in the position/timing of pulses",
      "Frequency variation",
      "Amplitude variation",
      "All of the above"
    ],
    ans: [0],
    exp: "Time jitter is random deviation in pulse/symbol timing (zero-crossings) from ideal periodic instants."
  },
  {
    ch: 12, n: 33, type: "single",
    q: "BPSK modulates how many bits per symbol?",
    opts: ["1 bit/symbol", "4 bits/symbol", "2 bits/symbol", "None of the above"],
    ans: [0],
    exp: "BPSK has 2 constellation points $\\Rightarrow \\log_2(2) = 1$ bit/symbol."
  },
  {
    ch: 12, n: 34, type: "single",
    q: "Which statement is TRUE about Linear modulation?",
    opts: [
      "Both: shifts signal spectrum to carrier frequency, and centers baseband bandwidth around $f_0$ and $-f_0$",
      "Only: the bandwidth of the baseband signal is centered around $f_0$ and $-f_0$",
      "Only: shifts the signal spectrum to the corresponding carrier frequency",
      "None of the above"
    ],
    ans: [0],
    exp: "Linear passband modulation translates the baseband spectrum to be centered symmetrically around $+f_0$ and $-f_0$."
  },
  {
    ch: 12, n: 35, type: "single",
    q: "Which statements are TRUE about a matched filter?",
    opts: [
      "It measures the correlation between the received signal and its impulse response",
      "Its characteristics are matched to the input pulse shape",
      "Its impulse response depends on the shape of the transmitted signal",
      "All of the above"
    ],
    ans: [3],
    exp: "$h(t) = s(T - t)$ matches the signal shape and maximizes output SNR by computing the correlation with $s(t)$ at $t = T$."
  },
  {
    ch: 12, n: 36, type: "single",
    q: "For a given error probability, 2-FSK performs worse than 2-PSK by:",
    opts: ["1 dB", "3 dB", "2 dB", "0 dB"],
    ans: [1],
    exp: "Orthogonal binary FSK requires $3\\text{ dB}$ higher $E_b / N_0$ than antipodal BPSK for the same BER."
  },
  {
    ch: 12, n: 37, type: "single",
    q: "The cardinality (size $m$) of a signal constellation tells us:",
    opts: [
      "The number of bits per symbol in a one-to-one mapping using Hamming space ($k = \\log_2 m$)",
      "The length of the binary bit sequence and the Hamming space",
      "The modulation scheme",
      "All of the above"
    ],
    ans: [0],
    exp: "With $m$ constellation signals, each symbol carries $k = \\log_2(m)$ bits; cardinality alone does not uniquely specify the modulation scheme."
  },
  {
    ch: 12, n: 38, type: "single",
    q: "Which of the following is considered a digital message (as stored/represented digitally)?",
    opts: [
      "Music file (digital audio file)",
      "Analog video tape recording",
      "Reading of a room thermometer",
      "Analog audio recording"
    ],
    ans: [0],
    exp: "A digital music file consists of discrete binary digits; continuous thermometer readings and analog recordings are analog."
  },
  {
    ch: 12, n: 39, type: "single",
    q: "For a sampling rate $f_s = 2{,}000\\text{ samples/s}$, what is the Nyquist sampling period $T_s$?",
    opts: ["0.4 ms", "0.2 ms", "0.5 ms", "0.3 ms"],
    ans: [2],
    exp: "$\\displaystyle T_s = \\frac{1}{f_s} = \\frac{1}{2000} = 0.0005\\text{ s} = 0.5\\text{ ms}$."
  },
  {
    ch: 12, n: 40, type: "single",
    q: "What does BER stand for?",
    opts: [
      "Bit Error Rate",
      "Bit Evaluation Rate",
      "Bit Error Relay",
      "Bit Efficient Rate"
    ],
    ans: [0],
    exp: "BER = Bit Error Rate (probability or fraction of received bits decoded in error)."
  },
  {
    ch: 12, n: 41, type: "single",
    q: "The phenomenon in which the tail of one symbol overlaps into an adjacent symbol interval is called:",
    opts: [
      "Inter-wave interference",
      "Inter-symbol interference",
      "Inter-carrier interference",
      "Inter-bit interference"
    ],
    ans: [1],
    exp: "Pulse tails spilling into neighboring symbol periods cause Inter-Symbol Interference (ISI)."
  },
  {
    ch: 12, n: 42, type: "single",
    q: "In $m$-PSK modulation, the error probability increases as $m$ increases because:",
    opts: [
      "The maximum likelihood detector does not work well",
      "Thermal noise increases",
      "For finite energy, the Voronoi decision regions shrink (symbols get closer)",
      "None of the above"
    ],
    ans: [2],
    exp: "More points packed on the same constant-energy circle reduce minimum Euclidean distance and shrink Voronoi regions."
  },
  {
    ch: 12, n: 43, type: "single",
    q: "How many basis vectors does the orthonormal basis of 8-PSK have?",
    opts: ["4", "3", "2", "1"],
    ans: [2],
    exp: "All $m$-PSK constellations with $m \\geq 3$ lie on a circle in a 2D signal space ($\\cos$ and $\\sin$ carriers), so $N = 2$ basis vectors."
  },
  {
    ch: 12, n: 44, type: "single",
    q: "The symbol rate (baud rate) indicates:",
    opts: [
      "Maximum symbol reception rate",
      "Symbol transmission rate (symbols per second)",
      "Maximum bandwidth allocated to the system",
      "Maximum allowable ISI value"
    ],
    ans: [1],
    exp: "Symbol rate $R_s = 1/T$ measures how many symbols are transmitted per second."
  },
  {
    ch: 12, n: 45, type: "single",
    q: "The process of mapping continuous-amplitude analog samples into discrete finite levels is called:",
    opts: ["Discretization", "Quantization", "Digitization", "Modulation"],
    ans: [1],
    exp: "Sampling discretizes time; Quantization maps continuous sample amplitudes to a finite set of discrete levels."
  },
  {
    ch: 12, n: 46, type: "single",
    q: "Why do we represent signals using an orthonormal basis?",
    opts: [
      "To transmit the bit stream more efficiently",
      "To convert determining transmitted bits into finding the corresponding vector in coordinate space",
      "To convert determining transmitted bits into drawing signal waveforms",
      "To easily receive the bit stream"
    ],
    ans: [1],
    exp: "Orthonormal bases turn waveform detection into simple Euclidean geometry (nearest vector) while preserving energies and inner products."
  },
  {
    ch: 12, n: 47, type: "single",
    q: "Compared to an ideal low-pass filter, a raised-cosine / root-raised-cosine system:",
    opts: [
      "Increases the system bandwidth by a factor of $(1 + \\alpha)$",
      "Decreases the system bandwidth by a factor of $(1 + \\alpha)$",
      "Keeps the system bandwidth unchanged",
      "Decreases the system bandwidth by a factor of $\\alpha$"
    ],
    ans: [0],
    exp: "Excess bandwidth ratio $\\alpha$ expands minimum Nyquist bandwidth by a factor of $(1 + \\alpha)$."
  },
  {
    ch: 12, n: 48, type: "single",
    q: "In the communication model $u_T \\to s(t) \\to r(t) = s(t) + n(t)$, which statement is correct?",
    opts: [
      "Recovering $s(t)$ from $r(t)$ is a lossless (error-free) process",
      "Recovering $u_T$ from $s(t)$ is a lossy process",
      "Recovering $s(t)$ from $r(t)$ is a lossy (error-prone) process",
      "None of the above"
    ],
    ans: [2],
    exp: "Because random noise $n(t)$ contaminates $r(t)$, estimating $s(t)$ from $r(t)$ is inherently imperfect (error-prone)."
  },
  {
    ch: 12, n: 49, type: "single",
    q: "Given independent $X_1 \\sim \\mathcal{N}(0, \\sigma_1^2)$ and $X_2 \\sim \\mathcal{N}(0, \\sigma_2^2)$, what is the distribution of $X = X_1 \\cdot X_2$?",
    opts: [
      "Not a Gaussian distribution with variance $\\sigma^2 = \\sigma_1^2 \\cdot \\sigma_2^2$",
      "Gaussian distribution with variance $\\sigma^2 = \\sigma_1^2 \\cdot \\sigma_2^2$",
      "Gaussian distribution with variance $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$",
      "Not a Gaussian distribution with variance $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$"
    ],
    ans: [0],
    exp: "The product of two independent zero-mean Gaussians is NOT Gaussian, and $\\operatorname{Var}(X_1 X_2) = E[X_1^2] E[X_2^2] = \\sigma_1^2 \\sigma_2^2$."
  },
  {
    ch: 12, n: 50, type: "single",
    q: "Which statement about BPSK is TRUE?",
    opts: [
      "It may include both phase shift keying and frequency shift keying",
      "It is a typical pulse amplitude modulation",
      "It is a typical phase shift keying",
      "None of the above"
    ],
    ans: [2],
    exp: "BPSK (Binary Phase Shift Keying) is the foundational phase-shift keying modulation."
  },
  {
    ch: 12, n: 51, type: "single",
    q: "What is the 'white' property of AWGN?",
    opts: [
      "None of the above",
      "Noise PSD is uniform at high frequencies and varies at low frequencies",
      "Noise PSD is constant (uniform) across all frequencies",
      "Noise PSD is uniform at low frequencies and varies at high frequencies"
    ],
    ans: [2],
    exp: "Like white light containing equal power at all wavelengths, white noise has flat $\\text{PSD} = N_0 / 2$ across all frequencies."
  },
  {
    ch: 12, n: 52, type: "single",
    q: "SNR refers to:",
    opts: [
      "Serial-to-notch ratio",
      "Signal-to-noise ratio",
      "Serial-to-noise ratio"
    ],
    ans: [1],
    exp: "SNR = Signal-to-Noise Ratio ($P_{\\text{signal}} / P_{\\text{noise}}$)."
  },
  {
    ch: 12, n: 53, type: "single", flag: "typo",
    q: "For a digital communication system with bit rate $M\\text{ kbps}$ and 8-PAM modulation, the system bandwidth option in the form is:",
    opts: ["$2M\\text{ kHz}$", "$M/2\\text{ kHz}$", "$M/3\\text{ kHz}$", "$M\\text{ kHz}$"],
    ans: [2],
    exp: "Exam note: 8-PAM has 3 bits/symbol $\\Rightarrow R_s = M/3\\text{ kbaud}$. The form expects $M/3\\text{ kHz}$ (strict baseband ideal Nyquist bandwidth is $R_s/2 = M/6\\text{ kHz}$; $M/3\\text{ kHz}$ equals the symbol rate / double-sided passband width)."
  },
  {
    ch: 12, n: 54, type: "single",
    q: "Baseband signal modulation has a carrier (oscillator) frequency of:",
    opts: ["$f_0 = 0\\text{ Hz}$", "$f_0 \\neq 0\\text{ Hz}$", "$f_0 = 10\\text{ Hz}$", "$f_0 = 50\\text{ Hz}$"],
    ans: [0],
    exp: "Baseband transmission sits centered around DC ($f_0 = 0\\text{ Hz}$) with no carrier shift."
  },
  {
    ch: 12, n: 55, type: "single",
    q: "Why does ISI occur?",
    opts: [
      "Due to filtering/band-limiting the signal to fit the channel",
      "Due to the frequency being too high",
      "Due to the signal amplitude being too large",
      "Due to transmitting data too fast"
    ],
    ans: [0],
    exp: "Band-limiting (filtering) a pulse spreads it out in time, causing adjacent symbols' tails to overlap (ISI)."
  },
  {
    ch: 12, n: 56, type: "single",
    q: "The complex exponential signal $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ is:",
    opts: [
      "An energy signal with energy $0.5A^2$",
      "A power signal with power $A^2$",
      "Not a power signal because it is not periodic",
      "An energy signal with energy $A^2$"
    ],
    ans: [1],
    exp: "$|x(t)|^2 = A^2$ constant for all $t \\Rightarrow$ infinite energy and finite average power $P = A^2$."
  },
  {
    ch: 12, n: 57, type: "single",
    q: "A white noise channel has one-sided noise $\\text{PSD} = 2.5 \\times 10^{-3}\\text{ W/Hz}$ and bandwidth $B = 4\\text{ kHz}$. What is the noise power?",
    opts: ["10 W", "5 W", "10 mW", "5 mW"],
    ans: [0],
    exp: "$N = N_0 \\cdot B = (2.5 \\times 10^{-3}) \\times 4000 = 10\\text{ W}$."
  },
  {
    ch: 12, n: 58, type: "single",
    q: "Which phenomenon describes aliasing?",
    opts: [
      "Peak overlap",
      "Amplitude overlap",
      "Spectral overlap",
      "Phase overlap"
    ],
    ans: [2],
    exp: "Undersampling causes shifted spectral copies to overlap — spectral overlap."
  },
  {
    ch: 12, n: 59, type: "single",
    q: "For $s(t) = A$ on $[0, 1]$ and $[2, 4]$ ($0$ elsewhere) with AWGN PSD $N_0/2\\text{ [W/Hz]}$, what is the maximum SNR at the matched filter output?",
    opts: ["$\\displaystyle \\frac{6A^2}{N_0}$", "$\\displaystyle \\frac{2A^2}{N_0}$", "$\\displaystyle \\frac{4A^2}{N_0}$", "$\\displaystyle \\frac{A^2}{N_0}$"],
    ans: [0],
    exp: "Energy $E_s = A^2(1 + 2) = 3A^2$. Max matched-filter $\\displaystyle \\text{SNR} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0}$."
  },
  {
    ch: 12, n: 60, type: "single",
    q: "Modulation is used to:",
    opts: [
      "Reduce bandwidth",
      "Separate differing transmissions",
      "Allow the use of practical antennas",
      "Ensure information can be transmitted over a long distance"
    ],
    ans: [2],
    exp: "Shifting baseband signals to high carrier frequencies dramatically shrinks wavelength so practical-sized antennas can radiate efficiently (and also enables FDM/long-range links)."
  },
  {
    ch: 12, n: 61, type: "single",
    q: "What are the disadvantages of digital communication?",
    opts: [
      "Lower cost",
      "More complex",
      "Requires more bandwidth",
      "Requires more bandwidth AND is more complex"
    ],
    ans: [3],
    exp: "Digital systems trade higher bandwidth and greater hardware/processing complexity for noise immunity and flexibility."
  },
  {
    ch: 12, n: 62, type: "single",
    q: "In $m$-PSK, as the modulation order $m$ increases (at fixed $E_b / N_0$), the error probability will:",
    opts: ["Increase or decrease", "Decrease", "Increase", "None of the above"],
    ans: [2],
    exp: "Higher $m$ packs constellation points closer together on the circle, increasing symbol/bit error probability."
  },
  {
    ch: 12, n: 63, type: "single",
    q: "What is a major advantage of digital communication over analog communication (choose the best answer)?",
    opts: [
      "Noise immunity and facilitating advanced signal processing techniques",
      "Lower cost and complexity",
      "Noise immunity and improving original message fidelity above the source",
      "Noise immunity and increased information security only"
    ],
    ans: [0],
    exp: "Digital communication resists cumulative noise via regeneration and enables compression, coding, encryption, and DSP."
  },
  {
    ch: 12, n: 64, type: "single",
    q: "Which statement about the frequency response of a low-pass filter is TRUE?",
    opts: [
      "Passes all frequencies below the cutoff frequency",
      "Passes all frequencies above a predetermined frequency",
      "Passes all frequencies equally",
      "Passes all frequencies above the cutoff frequency"
    ],
    ans: [0],
    exp: "A low-pass filter passes low frequencies ($|f| < f_c$) and attenuates higher frequencies."
  },
  {
    ch: 12, n: 65, type: "single",
    q: "A PAM system with an ideal low-pass filter has spectral efficiency $\\eta_{\\text{id}}$; the corresponding raised-cosine system (roll-off $\\alpha$) has $\\eta$. Which relation is correct?",
    opts: [
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{2}{1 + \\alpha}$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = 2 + \\alpha$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = 1 + \\alpha$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{1}{1 + \\alpha}$"
    ],
    ans: [2],
    exp: "$B_{\\text{rc}} = (1 + \\alpha) B_{\\text{id}}$, and $\\displaystyle \\eta = \\frac{R_b}{B} \\Rightarrow \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{B_{\\text{rc}}}{B_{\\text{id}}} = 1 + \\alpha$."
  },
  {
    ch: 12, n: 66, type: "single",
    q: "Which statement is TRUE about time-domain and frequency-domain signal representations?",
    opts: [
      "They give us information about channel capacity",
      "They give us a complete understanding of the properties of a signal",
      "They give us information about source and channel properties",
      "They give us information about the signal spectrum for receiver design"
    ],
    ans: [1],
    exp: "Together, the time and frequency representations completely characterize a signal."
  },
  {
    ch: 12, n: 67, type: "single",
    q: "If $s(t) = e^{-|t|}$ is fed into its matched filter, what is the Fourier spectrum of the output signal?",
    opts: [
      "$\\displaystyle \\frac{2}{1 + \\omega^2}$",
      "$\\displaystyle \\frac{2}{(1 + \\omega^2)^2}$",
      "$\\displaystyle \\frac{4}{(1 + \\omega^2)^2}$",
      "$\\displaystyle \\frac{1}{1 + \\omega^2}$"
    ],
    ans: [2],
    exp: "$\\displaystyle \\mathcal{F}\\{e^{-|t|}\\} = \\frac{2}{1 + \\omega^2}$. Matched filter $\\displaystyle H(\\omega) = S^*(\\omega) = \\frac{2}{1 + \\omega^2} \\Rightarrow Y(\\omega) = |S(\\omega)|^2 = \\frac{4}{(1 + \\omega^2)^2}$."
  },
  {
    ch: 12, n: 68, type: "single",
    q: "$m$-PAM is generally classified as:",
    opts: [
      "High-pass modulation",
      "Low-pass (baseband) modulation",
      "Band-stop modulation",
      "Band-pass modulation"
    ],
    ans: [1],
    exp: "Pulse Amplitude Modulation ($m$-PAM) is typically centered around $f = 0\\text{ Hz}$ (baseband/low-pass)."
  },
  {
    ch: 12, n: 69, type: "single",
    q: "A power signal is a signal that:",
    opts: [
      "Is periodic and has finite energy",
      "Is periodic and exists only over a finite time interval",
      "None of the above",
      "Has infinite energy (with finite non-zero average power)"
    ],
    ans: [3],
    exp: "Power signals have $0 < P < \\infty$ and therefore infinite total energy $E = \\infty$."
  },
  {
    ch: 12, n: 70, type: "single",
    q: "Data rate is defined as:",
    opts: [
      "Average number of information bits per second",
      "Information per unit time",
      "Rate of information",
      "All of the above"
    ],
    ans: [3],
    exp: "All three phrases describe data rate (bits per second)."
  },
  {
    ch: 12, n: 71, type: "single",
    q: "What is $m$-PSK?",
    opts: [
      "Binary data is represented by $m$ distinct phase angles of a cosine carrier signal",
      "Binary data is represented by $m$ changing phase angles (carrier unspecified)",
      "None of the above",
      "Binary data is represented by $m$ changing frequencies"
    ],
    ans: [0],
    exp: "$m$-PSK encodes $\\log_2(m)$ bits per symbol using $m$ equally spaced phase angles of a sinusoidal carrier."
  },
  {
    ch: 12, n: 72, type: "single",
    q: "What is the main advantage of an ideal low-pass (sinc) Nyquist filter?",
    opts: [
      "Easy to implement",
      "Uses minimum possible bandwidth",
      "Maximum transmission time",
      "All of the above"
    ],
    ans: [1],
    exp: "The ideal brick-wall filter achieves the theoretical minimum Nyquist bandwidth ($\\alpha = 0$), though it is non-causal and unrealizable."
  },
  {
    ch: 12, n: 73, type: "single",
    q: "A pulse $s(t)$ is a linear ramp rising from $(0, 0)$ to $(T, 1)$ and $0$ elsewhere. What is the impulse response $h(t)$ of its matched filter?",
    opts: [
      "Symmetric triangle from $t = 0$ to $2T$ peaking at $(T, 1)$",
      "Linear ramp rising from $(0, 0)$ to $(T, 1)$",
      "Linear ramp decreasing from $(0, 1)$ to $(T, 0)$"
    ],
    ans: [2],
    exp: "The causal matched filter is time-reversed and shifted: $h(t) = s(T - t)$, which is a falling ramp from $(0, 1)$ to $(T, 0)$."
  },
  {
    ch: 12, n: 74, type: "single", flag: "typo",
    q: "The frequency response (note: form says impulse response) of a root-raised-cosine filter is defined by:",
    opts: [
      "A rectangular function",
      "A sine function",
      "A root raised cosine function",
      "A raised cosine function"
    ],
    ans: [2],
    exp: "Form note: The square-root raised-cosine shape defines the FREQUENCY response $|H_{\\text{RRC}}(f)| = \\sqrt{H_{\\text{RC}}(f)}$, not literally the time-domain impulse response."
  },
  {
    ch: 12, n: 75, type: "single",
    q: "Inter-symbol interference (ISI) occurs in:",
    opts: [
      "Only the time domain",
      "Both the time and frequency domains",
      "Only the frequency domain",
      "None of the above"
    ],
    ans: [0],
    exp: "ISI is overlap of symbol waveforms in the time domain (caused by band-limiting in frequency, and observed as pulse overlap in time)."
  },
  {
    ch: 12, n: 76, type: "single",
    q: "When does SER (Symbol Error Rate) directly equal BER (Bit Error Rate)?",
    opts: [
      "None of the above",
      "Symbol duration is $m$ times bit duration",
      "Symbol rate and bit rate are equal (1 bit/symbol)",
      "Bit duration is $m$ times symbol duration"
    ],
    ans: [2],
    exp: "When $R_s = R_b$ (binary modulation, 1 bit/symbol), each symbol error is exactly one bit error, so $\\text{SER} = \\text{BER}$."
  },
  {
    ch: 12, n: 77, type: "single",
    q: "What does ISI stand for?",
    opts: [
      "Inter Signaling Interference",
      "Inter Symbol Interference",
      "Inter Signal Interference",
      "None of the above"
    ],
    ans: [1],
    exp: "ISI = Inter-Symbol Interference."
  },
  {
    ch: 12, n: 78, type: "single", flag: "typo",
    q: "For bit rate $M\\text{ kbps}$, 16-PSK modulation, and RRC roll-off factor $\\alpha$, what is the passband system bandwidth?",
    opts: [
      "$M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{2M(1 + \\alpha)}{3}\\text{ kHz}$",
      "$2M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{M(1 + \\alpha)}{2}\\text{ kHz}$"
    ],
    ans: [0],
    exp: "Form typo alert: 16-PSK carries $\\log_2(16) = 4$ bits/symbol $\\Rightarrow R_s = M/4\\text{ kbaud} \\Rightarrow$ exact passband RRC bandwidth is $\\displaystyle B = R_s(1 + \\alpha) = \\frac{M(1 + \\alpha)}{4}\\text{ kHz}$ (not listed among the four Google Form options)."
  },
  {
    ch: 12, n: 79, type: "single",
    q: "Which statement is TRUE for a power signal $g(t)$?",
    opts: [
      "A power signal always converges to a positive value",
      "A power signal can be a periodic function",
      "A signal can be both an energy signal and a power signal",
      "A power signal diverges as $t \\to \\infty$"
    ],
    ans: [1],
    exp: "Periodic signals (with non-zero power per period) are classic examples of power signals. No non-zero signal is both energy and power."
  },
  {
    ch: 12, n: 80, type: "single",
    q: "Convolution in the time domain corresponds to multiplication in the:",
    opts: ["Plane domain", "Frequency domain", "Spatial domain", "Time domain"],
    ans: [1],
    exp: "By the convolution theorem, $x(t) * h(t) \\leftrightarrow X(f) \\cdot H(f)$."
  },
  {
    ch: 12, n: 81, type: "single",
    q: "Which modulation scheme is most affected by AWGN (at equal average power)?",
    opts: ["ASK", "FSK", "PSK", "All are equally affected by AWGN"],
    ans: [0],
    exp: "ASK encodes data directly in amplitude and is the most susceptible to additive noise compared to constant-envelope FSK and PSK."
  },
  {
    ch: 12, n: 82, type: "single",
    q: "The input and output of a linear time-invariant (LTI) filter are related by:",
    opts: ["Bandpass", "Fourier transform", "Convolution", "Inversion"],
    ans: [2],
    exp: "For an LTI system, $y(t) = x(t) * h(t)$ (convolution with its impulse response)."
  },
  {
    ch: 12, n: 83, type: "single",
    q: "Which characteristic belongs to white noise with PSD $N_0 / 2$?",
    opts: [
      "Its PDF is Gaussian (not guaranteed by whiteness alone)",
      "Its PSD is $\\frac{N_0}{2}\\delta(f)$",
      "Its autocorrelation depends only on $\\tau$ (true for any WSS, not unique to white noise)",
      "Its autocorrelation function is $\\frac{N_0}{2}\\delta(\\tau)$"
    ],
    ans: [3],
    exp: "Inverse Fourier transform of flat PSD $S_n(f) = N_0 / 2$ is the impulse autocorrelation $R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$."
  },
  {
    ch: 12, n: 84, type: "single",
    q: "Digital communication is __________ to environmental changes compared to analog.",
    opts: ["independent", "less sensitive", "none of the above", "sensitive"],
    ans: [1],
    exp: "Digital signals tolerate noise and distortion much better than analog signals, making them less sensitive (not completely independent)."
  },
  {
    ch: 12, n: 85, type: "single",
    q: "A complete general communication system consists of:",
    opts: [
      "Information source, Channel, Receiver, Output transducer",
      "Message, Transmitter, Channel, Receiver",
      "Input transducer, Transmitter, Channel, Receiver, Output transducer",
      "Transmitter, Channel, Receiver"
    ],
    ans: [2],
    exp: "End-to-end block chain: Input transducer → Transmitter → Channel → Receiver → Output transducer."
  },
  {
    ch: 12, n: 86, type: "single",
    q: "In 4-ASK modulation:",
    opts: [
      "Binary data is represented by 4 signal amplitude levels",
      "Binary data is represented by 4 amplitude levels of a cosine carrier",
      "Binary data is represented by 4 signal frequency levels",
      "Binary data is represented by 4 signal value levels"
    ],
    ans: [1],
    exp: "4-ASK is a passband modulation using 4 distinct amplitude levels of a sinusoidal/cosine carrier (2 bits/symbol)."
  },
  {
    ch: 12, n: 87, type: "single",
    q: "In which layer of the TCP/IP model are digital communication techniques (modulation, line coding, signals) mainly located?",
    opts: [
      "Physical layer",
      "Data Link layer",
      "None of the above",
      "All layers except the application layer"
    ],
    ans: [0],
    exp: "Modulation, demodulation, pulse shaping, and bit-to-signal conversion occur at the Physical Layer."
  },
  {
    ch: 12, n: 88, type: "single",
    q: "What is a matched filter used for?",
    opts: [
      "To determine the vector representation directly without basis",
      "To compute the projection of the received signal onto the orthonormal basis functions",
      "To compute Voronoi regions",
      "To counteract ISI directly"
    ],
    ans: [1],
    exp: "A bank of matched filters (sampled at $t = T$) computes the exact inner-product projections of $r(t)$ onto the orthonormal basis while maximizing SNR."
  },
  {
    ch: 12, n: 89, type: "single",
    q: "An orthonormal basis constructed from a signal constellation is:",
    opts: [
      "A set of mutually orthogonal signals with finite energy and minimum size",
      "None of the above",
      "A set of orthogonal signals",
      "A set of mutually orthogonal signals with unit energy and the minimum number of elements sufficient to represent the constellation"
    ],
    ans: [3],
    exp: "Orthonormal means mutually orthogonal AND each basis signal has unit energy ($E = 1$), spanning the signal space minimally."
  }
];
