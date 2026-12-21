const CHAPTERS_VI = {
  1: "Chương 1: Giới thiệu Kỹ thuật Truyền thông",
  2: "Chương 2: Tín hiệu",
  3: "Chương 3: Hệ thống truyền thông số",
  4: "Chương 4: Không gian tín hiệu",
  5: "Chương 5: Lý thuyết quyết định",
  6: "Chương 6: Kiến trúc bộ thu",
  7: "Chương 7: Hiệu năng bộ thu",
  8: "Chương 8: Mật độ phổ công suất tín hiệu",
  9: "Chương 9: Nhiễu liên ký hiệu (ISI)",
  10: "Chương 10: Điều chế biên độ xung (PAM)",
  11: "Chương 11: Điều chế khóa dịch pha (PSK)",
  12: "Chương 12: Google Form ICE"
};

const QUESTIONS_VI = {
  "1-1": {
    q: "Khái niệm viễn thông (telecommunication) được hiểu là gì?",
    opts: [
      "Quá trình truyền đạt và chia sẻ thông tin giữa các cá nhân nhằm đạt được sự thấu hiểu lẫn nhau.",
      "Quá trình chuyển dữ liệu thành trải nghiệm liền mạch trong mọi kịch bản số của đời sống hiện đại.",
      "Quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua các phương tiện kỹ thuật như sóng vô tuyến, cáp quang, hoặc mạng Internet.",
      "Quá trình mã hóa và giải mã dữ liệu để tăng cường bảo mật lớp vật lý."
    ],
    exp: "Viễn thông chỉ quá trình truyền tải/trao đổi thông tin ở khoảng cách xa thông qua các phương tiện kỹ thuật (sóng vô tuyến, cáp quang, Internet, v.v.)."
  },
  "1-2": {
    q: "Quá trình số hóa (chuyển đổi tín hiệu tương tự sang tín hiệu số) bao gồm mấy bước chính?",
    opts: [
      "Hai bước: Lấy mẫu và Mã hóa.",
      "Ba bước: Lấy mẫu, Lượng tử hóa và Mã hóa.",
      "Bốn bước: Thu thập, Tổ chức dữ liệu, Tóm tắt và Phân tích.",
      "Một bước: Lượng tử hóa."
    ],
    exp: "Quá trình số hóa chuẩn gồm 3 bước: Lấy mẫu → Lượng tử hóa → Mã hóa."
  },
  "1-3": {
    q: "Trong kiến trúc cơ bản của hệ thống truyền thông số, mục đích chính của khối \"Mã hóa nguồn\" (Source Coding) là gì?",
    opts: [
      "Thêm vào các bit dư thừa để giúp phát hiện và sửa lỗi có thể xảy ra trong quá trình truyền tín hiệu qua kênh.",
      "Loại bỏ phần dư thừa (redundancy) để giảm thiểu số bit cần thiết để biểu diễn tín hiệu đã số hóa.",
      "Chuyển đổi tín hiệu từ dạng tương tự sang tín hiệu số.",
      "Phân tách tín hiệu thành các thành phần đồng pha và vuông pha."
    ],
    exp: "Mã hóa nguồn nén dữ liệu bằng cách loại bỏ phần dư thừa. Việc thêm bit dư thừa để sửa lỗi thuộc khối Mã hóa kênh."
  },
  "1-4": {
    q: "Khối \"Giải mã kênh\" (Channel Decoding) ở phía thu có vai trò gì?",
    opts: [
      "Khôi phục lại dữ liệu gốc từ dạng nén về dạng đầy đủ ban đầu (Giải mã nguồn).",
      "Phát hiện và sửa lỗi trong tín hiệu đã được mã hóa kênh bằng cách sử dụng các bit dư thừa.",
      "Tối đa hóa tỷ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu.",
      "Chuyển đổi các giá trị biên độ liên tục của tín hiệu lấy mẫu thành các giá trị rời rạc."
    ],
    exp: "Giải mã kênh sử dụng các bit dư thừa được thêm vào bởi mã hóa kênh để phát hiện và sửa lỗi truyền dẫn."
  },
  "1-5": {
    q: "Thế hệ mạng truyền thông di động nào là thế hệ đầu tiên chuyển từ việc sử dụng tín hiệu tương tự (analog) sang sử dụng tín hiệu số (digital)?",
    opts: [
      "1G.",
      "2G.",
      "3G.",
      "4G."
    ],
    exp: "1G sử dụng tín hiệu tương tự; 2G (ví dụ: GSM) là thế hệ mạng di động số đầu tiên."
  },
  "1-6": {
    q: "Một trong những đặc trưng nổi bật của mạng 5G là gì?",
    opts: [
      "Tốc độ tối đa lên tới 2.4 kbps, chỉ hỗ trợ gọi thoại tương tự.",
      "Là thế hệ mạng dựa trên hệ thống toàn cầu cho thông tin di động (GSM).",
      "Tốc độ truyền dữ liệu lên tới 10 Gbps và độ trễ (latency) là 1 ms.",
      "Cung cấp tốc độ 100 Mbps – 1 Gbps, mở ra kỷ nguyên xem video trực tuyến chất lượng cao."
    ],
    exp: "Mạng 5G đặc trưng bởi tốc độ đỉnh lên tới 10 Gbps (hoặc cao hơn) và độ trễ cực thấp khoảng 1 ms."
  },
  "1-7": {
    q: "Trong truyền thông vệ tinh, loại vệ tinh nào hoạt động ở độ cao từ 200 đến 2.000 km và có đặc điểm độ trễ rất thấp (dưới 50 ms)?",
    opts: [
      "GEO (Geostationary Earth Orbit).",
      "MEO (Medium Earth Orbit).",
      "LEO (Low Earth Orbit).",
      "GPS (Global Positioning System)."
    ],
    exp: "Vệ tinh LEO hoạt động ở quỹ đạo ~200–2.000 km nên có độ trễ lan truyền rất thấp (< 50 ms)."
  },
  "1-8": {
    q: "Cho hệ thống có băng thông $B = 20\\text{ MHz}$ và tỷ số tín hiệu trên nhiễu $\\text{SNR} = 30\\text{ dB}$. Tính dung lượng kênh.",
    opts: [
      "199.345 [Mbps]",
      "99.084 [Mbps]",
      "99.084 [bps]",
      "199.345 [bps]"
    ],
    exp: "$\\text{SNR} = 10^{30/10} = 1000$. $C = B \\log_2(1 + \\text{SNR}) = 20 \\times 10^6 \\times \\log_2(1001) \\approx 199.345\\text{ Mbps}$."
  },
  "1-9": {
    q: "Một kênh truyền sử dụng băng thông $B = 10\\text{ MHz}$ với công suất tín hiệu truyền $P = 100\\text{ mW}$ và nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\text{ W/Hz}$. Tính dung lượng kênh theo công thức Shannon.",
    opts: [
      "132.88 [Mbps]",
      "34.59 [Mbps]",
      "132.88 [bps]",
      "34.59 [bps]"
    ],
    exp: "Công suất nhiễu $N = N_0 B = 10^{-9} \\times 10^7 = 0.01\\text{ W}$. $\\text{SNR} = P/N = 0.1 / 0.01 = 10$. $C = 10 \\times 10^6 \\times \\log_2(11) \\approx 34.59\\text{ Mbps}$."
  },
  "1-10": {
    q: "Một sinh viên nghiên cứu mạng 5G với tốc độ truyền dữ liệu kỳ vọng $1.5\\text{ Gbps}$. Giả sử $\\text{SNR} = 35\\text{ dB}$, hãy tính băng thông tối thiểu cần thiết.",
    opts: [
      "130 [Hz]",
      "291 [MHz]",
      "130 [MHz]",
      "291 [Hz]"
    ],
    exp: "$\\text{SNR} = 10^{3.5} \\approx 3162.28$. $\\log_2(1 + \\text{SNR}) \\approx 11.627$. $\\displaystyle B = \\frac{1.5 \\times 10^9}{11.627} \\approx 129.01\\text{ MHz} \\approx 130\\text{ MHz}$."
  },
  "1-11": {
    q: "Tín hiệu rời rạc (discrete-time signal) là tín hiệu có:",
    opts: [
      "Thời gian liên tục, biên độ rời rạc.",
      "Thời gian rời rạc, biên độ liên tục.",
      "Thời gian liên tục, biên độ liên tục.",
      "Thời gian rời rạc, biên độ rời rạc."
    ],
    exp: "Đính chính so với PDF: PDF chọn \"Thời gian rời rạc, biên độ rời rạc\", vốn là định nghĩa của tín hiệu SỐ. Trong lý thuyết tín hiệu, \"tín hiệu rời rạc\" có thời gian rời rạc và biên độ liên tục."
  },
  "1-12": {
    q: "Chọn những lý do khiến hầu hết các hệ thống truyền thông hiện đại đều ưu tiên sử dụng tín hiệu số thay vì tín hiệu tương tự.",
    opts: [
      "Tín hiệu số có thể dễ dàng xử lý trên máy tính.",
      "Tín hiệu số có khả năng chống nhiễu cao.",
      "Tín hiệu số có khả năng chống nhiễu hoàn toàn (100%).",
      "Tín hiệu số có thể truyền đi nhanh hơn tín hiệu tương tự."
    ],
    exp: "Tín hiệu số dễ xử lý bằng máy tính/DSP và có khả năng chống nhiễu cao (không phải hoàn toàn). Cả hai loại đều lan truyền với cùng tốc độ trong môi trường vật lý."
  },
  "1-13": {
    q: "Trong các loại vệ tinh sau, vệ tinh nào có độ trễ cao nhất?",
    opts: [
      "GEO (quỹ đạo địa tĩnh – geostationary earth orbit).",
      "MEO (quỹ đạo trung bình – medium earth orbit).",
      "LEO (quỹ đạo thấp – low earth orbit).",
      "Cả ba loại vệ tinh có độ trễ ngang nhau."
    ],
    exp: "Vệ tinh GEO hoạt động ở độ cao ~35.786 km nên có độ trễ lan truyền cao nhất (~240–280 ms khứ hồi)."
  },
  "1-14": {
    q: "Kỹ thuật trải phổ nào được sử dụng trong công nghệ truyền thông Bluetooth?",
    opts: [
      "DSSS (Direct Sequence Spread Spectrum).",
      "FHSS (Frequency Hopping Spread Spectrum).",
      "OFDM (Orthogonal Frequency Division Multiplexing).",
      "CDMA (Code Division Multiple Access)."
    ],
    exp: "Bluetooth cổ điển sử dụng kỹ thuật FHSS trên 79 kênh trong băng tần ISM 2.4 GHz."
  },
  "1-15": {
    q: "Trong các phát biểu sau đây về quá trình lượng tử hóa (quantization), phát biểu nào là KHÔNG chính xác?",
    opts: [
      "Lượng tử hóa biến tín hiệu có biên độ liên tục thành tín hiệu có biên độ rời rạc với số mức hữu hạn.",
      "Giảm kích thước bước lượng tử (quantization step) sẽ làm giảm sai số lượng tử trung bình.",
      "Khi số bit lượng tử hóa tăng, tỷ số tín hiệu trên nhiễu lượng tử (SQNR) cũng tăng.",
      "Khi số mức lượng tử giảm, độ chính xác biểu diễn tăng do nhiễu lượng tử giảm."
    ],
    exp: "Ít mức lượng tử hơn đồng nghĩa với bước lượng tử lớn hơn, làm tăng nhiễu lượng tử và giảm độ chính xác."
  },
  "1-16": {
    q: "Trước khi truyền tín hiệu, người ta thường sử dụng bộ lọc thông thấp (low-pass filter) để loại bỏ các thành phần tần số cao không cần thiết. Những phát biểu nào dưới đây là KHÔNG chính xác?",
    opts: [
      "Khi tín hiệu lấy mẫu thỏa mãn định lý Shannon–Nyquist, bộ lọc thông thấp có thể được dùng để tái tạo lại tín hiệu ban đầu.",
      "Bộ lọc thông thấp giúp loại bỏ các thành phần tần số ngoài băng, tránh lãng phí băng thông mà không làm mất thông tin cần truyền.",
      "Bộ lọc thông thấp có thể loại bỏ hoàn toàn mọi thành phần nhiễu trong tín hiệu.",
      "Bộ lọc thông thấp luôn đảm bảo tín hiệu sau lọc không bị méo dạng."
    ],
    exp: "Nhiễu nằm trong băng tần vẫn đi qua bộ lọc thông thấp, và các bộ lọc thực tế đều gây ra méo pha/méo biên độ."
  },
  "1-17": {
    q: "[Mở rộng] Mã Hamming (7, 4) là một mã khối thêm vào 4 bit dữ liệu gốc 3 bit kiểm tra chẵn lẻ để phát hiện và sửa lỗi 1 bit trong quá trình truyền. Mã này thuộc khối nào?",
    opts: [
      "Mã hóa nguồn.",
      "Mã hóa kênh.",
      "Giải mã nguồn.",
      "Giải mã kênh."
    ],
    exp: "Mã Hamming thêm phần dư thừa có cấu trúc để phát hiện và sửa lỗi, đây là vai trò của khối Mã hóa kênh."
  },
  "1-18": {
    q: "Giả sử quá trình lượng tử hóa sử dụng $n$ bit cho tín hiệu nằm trong khoảng $[x_{\\min}, x_{\\max}]$ với $B = x_{\\max} - x_{\\min}$. Sai số lượng tử tối đa là bao nhiêu?",
    opts: [
      "$\\displaystyle \\frac{B}{2^n}$",
      "$\\displaystyle \\frac{B}{2n}$",
      "$\\displaystyle \\frac{B}{n^2}$",
      "$\\displaystyle \\frac{B}{2^{n+1}}$"
    ],
    exp: "Bước lượng tử $\\Delta = \\frac{B}{2^n}$. Với lượng tử hóa đều có làm tròn, sai số tối đa là $\\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}$."
  },
  "2-1": {
    q: "Đặc điểm nào mô tả chính xác tín hiệu liên tục theo thời gian?",
    opts: [
      "Tín hiệu chỉ được xác định tại các thời điểm rời rạc.",
      "Tín hiệu chỉ được mô tả bởi chuỗi bit nhị phân.",
      "Tín hiệu có giá trị xác định tại mọi thời điểm trong một khoảng thời gian liên tục.",
      "Biên độ tín hiệu chỉ nhận giá trị trong một tập hữu hạn."
    ],
    exp: "Tín hiệu liên tục theo thời gian $x(t)$ được xác định tại mọi thời điểm thực $t$ trong một khoảng liên tục."
  },
  "2-2": {
    q: "Sự khác biệt chính giữa tín hiệu tương tự (analog) và tín hiệu số (digital) là gì?",
    opts: [
      "Tín hiệu tương tự có miền thời gian liên tục; tín hiệu số có miền thời gian rời rạc.",
      "Tín hiệu tương tự có biên độ liên tục; tín hiệu số có biên độ nhận giá trị trong một tập hữu hạn.",
      "Tín hiệu tương tự dễ xử lý bằng máy tính hơn.",
      "Tín hiệu số không bị ảnh hưởng bởi nhiễu."
    ],
    exp: "Tín hiệu tương tự có biên độ liên tục, trong khi tín hiệu số nhận giá trị biên độ thuộc một tập hữu hạn rời rạc."
  },
  "2-3": {
    q: "Quá trình chuyển đổi tín hiệu tương tự liên tục theo thời gian thành tín hiệu số gồm những bước nào?",
    opts: [
      "Đồng bộ pha, Lọc thông thấp và Mã hóa.",
      "Lấy mẫu, Lượng tử hóa và Mã hóa.",
      "Chuẩn hóa, Biến đổi Fourier và Lấy mẫu.",
      "Biến đổi Fourier và Lọc phối hợp."
    ],
    exp: "Quá trình chuyển đổi tương tự sang số gồm Lấy mẫu, Lượng tử hóa và Mã hóa."
  },
  "2-4": {
    q: "Ưu điểm nổi bật của kênh truyền hữu tuyến (có dây) so với kênh vô tuyến (không dây) là gì?",
    opts: [
      "Linh hoạt, dễ triển khai và vùng phủ sóng rộng.",
      "Độ tin cậy cao và khả năng truyền dữ liệu với băng thông rất lớn (ví dụ: cáp quang).",
      "Dễ bị ảnh hưởng bởi nhiễu từ các nguồn sóng khác và yếu tố môi trường.",
      "Dễ bị nghe lén hoặc đánh cắp dữ liệu."
    ],
    exp: "Kênh hữu tuyến (đặc biệt là cáp quang) có băng thông rất lớn, suy hao/nhiễu thấp và độ tin cậy cao."
  },
  "2-5": {
    q: "Cho tín hiệu $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$. Tốc độ lấy mẫu tối thiểu theo định lý Nyquist là bao nhiêu?",
    opts: [
      "8 Hz.",
      "7 Hz.",
      "14 Hz.",
      "16 Hz."
    ],
    exp: "Các thành phần tần số là $4\\text{ Hz}$, $7\\text{ Hz}$ và (từ $\\cos^2(8\\pi t) = \\frac{1}{2} + \\frac{1}{2}\\cos(16\\pi t)$) $8\\text{ Hz}$. Do đó $f_{\\max} = 8\\text{ Hz} \\Rightarrow f_{s,\\min} = 2 \\times 8 = 16\\text{ Hz}$."
  },
  "2-6": {
    q: "Những phát biểu nào là ĐÚNG về tín hiệu công suất?",
    opts: [
      "Tín hiệu công suất là tín hiệu tuần hoàn.",
      "Công suất của tín hiệu công suất được tính bởi $\\displaystyle P_T = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |g(t)|^2\\,dt$.",
      "Một tín hiệu tuần hoàn có thể là tín hiệu công suất.",
      "Một tín hiệu có thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất."
    ],
    exp: "Tín hiệu công suất không nhất thiết phải tuần hoàn (ví dụ: nhiễu dừng), và hai loại tín hiệu năng lượng và tín hiệu công suất loại trừ lẫn nhau."
  },
  "2-7": {
    q: "Những tín hiệu nào sau đây là tín hiệu công suất?",
    opts: [
      "$s(t) = 2\\cos^2(2\\pi f_0 t)$",
      "$s(t) = \\text{const}$ (hằng số khác không)",
      "$s(t) = e^{j2\\pi f_0 t}$",
      "$s(t) = P_T(t)$ (xung chữ nhật độ rộng hữu hạn)"
    ],
    exp: "$2\\cos^2(2\\pi f_0 t)$, hằng số khác không và $e^{j2\\pi f_0 t}$ đều có công suất trung bình hữu hạn, dương. Xung chữ nhật độ rộng hữu hạn $P_T(t)$ là tín hiệu năng lượng."
  },
  "2-8": {
    q: "Một hệ thống truyền thông số truyền dữ liệu nhị phân với tốc độ bit $R_b = 8\\text{ Mbps}$. Tính thời lượng $T_b$ của mỗi bit.",
    opts: [
      "$0.125\\,\\mu\\text{s}$",
      "$0.125\\text{ s}$",
      "$125\\text{ ns}$",
      "$125\\text{ ps}$"
    ],
    exp: "$\\displaystyle T_b = \\frac{1}{R_b} = \\frac{1}{8 \\times 10^6} = 0.125 \\times 10^{-6}\\text{ s} = 0.125\\,\\mu\\text{s} = 125\\text{ ns}$."
  },
  "2-9": {
    q: "Một tín hiệu tương tự có tần số cực đại $f_{\\max} = 16\\text{ kHz}$. Nếu tốc độ lấy mẫu là $f_s = 16\\text{ kHz}$, điều gì sẽ xảy ra?",
    opts: [
      "Tín hiệu đầu ra được khôi phục bình thường.",
      "Không thu được đầu ra.",
      "Không thể khôi phục lại tín hiệu gốc.",
      "Xảy ra hiện tượng chồng phổ (aliasing)."
    ],
    exp: "Vì $f_s = 16\\text{ kHz} < 2f_{\\max} = 32\\text{ kHz}$, hiện tượng chồng phổ (aliasing) xảy ra và không thể khôi phục lại tín hiệu gốc."
  },
  "2-10": {
    q: "Xác định năng lượng/công suất và phân loại tín hiệu $x(t) = A e^{-at}$, với $A > 0$, $a > 0$, $t > 0$.",
    opts: [
      "$\\displaystyle \\frac{A^2}{a}$",
      "$\\displaystyle \\frac{A^2}{2a}$",
      "Đây là tín hiệu năng lượng.",
      "Đây là tín hiệu công suất."
    ],
    exp: "$\\displaystyle E = \\int_{0}^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a}$. Vì $0 < E < \\infty$ nên đây là tín hiệu năng lượng."
  },
  "2-11": {
    q: "Cho $\\displaystyle x(t) = \\operatorname{rect}(t) = \\begin{cases} 1, & -\\frac{1}{2} \\leq t \\leq \\frac{1}{2} \\\\ 0, & \\text{ngược lại} \\end{cases}$, phổ biên độ $|X(f)|$ là gì?",
    opts: [
      "$\\displaystyle |X(f)| = \\frac{\\sin(\\pi f)}{\\pi f}$",
      "$\\displaystyle |X(f)| = \\begin{cases} \\frac{\\sin(\\pi f)}{\\pi f}, & f \\neq 0 \\\\ 1, & f = 0 \\end{cases}$",
      "$\\displaystyle |X(f)| = \\begin{cases} \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|, & f \\neq 0 \\\\ 1, & f = 0 \\end{cases}$",
      "$|X(f)| = 1$"
    ],
    exp: "Biến đổi Fourier là $\\operatorname{sinc}(f) = \\frac{\\sin(\\pi f)}{\\pi f}$. Phổ biên độ là giá trị độ lớn không âm $\\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|$ (và bằng $1$ tại $f = 0$)."
  },
  "2-12": {
    q: "Những tín hiệu nào sau đây là tín hiệu năng lượng?",
    opts: [
      "$x_1(t) = \\sin(2\\pi t)$",
      "$x_2(t) = \\sin(2\\pi t) e^{-|t|}$",
      "$x_3(t) = e^{-t^2}$",
      "$x_4(t) = t e^{-|t|}$"
    ],
    exp: "$\\sin(2\\pi t)$ là tín hiệu tuần hoàn (tín hiệu công suất, năng lượng vô hạn). Ba tín hiệu còn lại suy giảm nhanh khi $|t| \\to \\infty$ và có năng lượng hữu hạn."
  },
  "2-13": {
    q: "Để lưu trữ một tín hiệu liên tục $x(t)$ trên máy tính, ta lấy mẫu với chu kỳ $T_s > 0$ thu được $x[n] = x(nT_s)$. Phát biểu nào là đúng?",
    opts: [
      "Nếu $x(t)$ tuần hoàn thì $x[n]$ luôn tuần hoàn.",
      "Nếu tần số cực đại trong phổ của $x(t)$ là $f_{\\max}$, tần số lấy mẫu tối thiểu để tránh chồng phổ (aliasing) là $2f_{\\max}$.",
      "Nếu $x(t)$ là tín hiệu năng lượng thì $x[n]$ luôn là tín hiệu năng lượng.",
      "Nếu $x[n]$ tuần hoàn thì $x(t)$ luôn tuần hoàn."
    ],
    exp: "Theo định lý Nyquist–Shannon, $f_s \\geq 2f_{\\max}$ giúp tránh chồng phổ. Tính tuần hoàn của $x[n]$ đòi hỏi tỷ số $T_s / T_0$ là số hữu tỷ."
  },
  "2-14": {
    q: "Một tín hiệu năng lượng $x(t)$ có năng lượng $E$. Năng lượng của $y(t) = x(2t - 3)$ là bao nhiêu?",
    opts: [
      "$E$",
      "$E / 2$",
      "$E / 4$",
      "$2E$"
    ],
    exp: "Dịch thời gian không làm thay đổi năng lượng, còn nén thời gian theo hệ số $2$ làm chia năng lượng cho $2 \\Rightarrow E_y = E/2$."
  },
  "2-15": {
    q: "Cho hai tín hiệu năng lượng $x(t)$ và $y(t)$ thỏa mãn $x(t), y(t) > 0$ với mọi $t \\in \\mathbb{R}$. Những tín hiệu nào sau đây là tín hiệu năng lượng?",
    opts: [
      "$x(t) + y(t)$",
      "$2x(t) + 3y(t) \\cdot e^{-2|t|}$",
      "$x(t) \\cdot \\sin(2\\pi t)$",
      "$3x(t) + 1$"
    ],
    exp: "Tổ hợp tuyến tính và phép điều chế bị chặn của các tín hiệu năng lượng vẫn là tín hiệu năng lượng. Cộng thêm hằng số $1$ khiến tích phân năng lượng phân kỳ."
  },
  "2-16": {
    q: "Phát biểu nào sau đây là đúng?",
    opts: [
      "Tín hiệu tuần hoàn luôn là tín hiệu công suất.",
      "Tín hiệu tuần hoàn là tín hiệu năng lượng.",
      "Nếu $x(t)$ là tín hiệu công suất thì $x(2t)$ cũng là tín hiệu công suất.",
      "Tồn tại tín hiệu năng lượng $x(t)$ sao cho $\\displaystyle \\lim_{t \\to +\\infty} x(t) = L > 0$."
    ],
    exp: "Co giãn trục thời gian bảo toàn công suất trung bình nên $x(2t)$ cũng là tín hiệu công suất. (Lưu ý: tín hiệu tuần hoàn bằng không đồng nhất có $P = 0$.)"
  },
  "2-17": {
    q: "Với $x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos(4\\pi t + \\pi/3)$, tần số lấy mẫu Nyquist tối thiểu cần thiết là bao nhiêu?",
    opts: [
      "1",
      "1.5",
      "4",
      "2"
    ],
    exp: "Các thành phần tần số là $1\\text{ Hz}$, $1.5\\text{ Hz}$ và $2\\text{ Hz}$. $f_{\\max} = 2\\text{ Hz} \\Rightarrow f_{s,\\min} = 2 \\times 2 = 4\\text{ Hz}$."
  },
  "2-18": {
    q: "Những tín hiệu nào sau đây là tuần hoàn?",
    opts: [
      "$x(t) = 2\\cos(2t) + 3\\sin(2t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = 2\\cos(2n) - \\sin(2n),\\; \\forall n \\in \\mathbb{Z}$",
      "$x(t) = \\cos^2(2\\pi t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = \\cos^3(n\\pi/2 + \\pi/3),\\; \\forall n \\in \\mathbb{Z}$"
    ],
    exp: "Với tín hiệu rời rạc $x[n] = 2\\cos(2n) - \\sin(2n)$, $\\omega_0 / (2\\pi) = 1/\\pi$ là số vô tỷ nên không tuần hoàn. Ba tín hiệu còn lại đều tuần hoàn."
  },
  "3-1": {
    q: "Trong hệ thống truyền thông số, một dòng nhị phân có tốc độ bit $R_b$. Thời lượng $T_b$ của mỗi bit được xác định như thế nào?",
    opts: [
      "$T_b = R_b$",
      "$\\displaystyle T_b = \\frac{1}{R_b}$",
      "$\\displaystyle T_b = \\frac{R_b}{2}$",
      "$\\displaystyle T_b = \\frac{2}{R_b}$"
    ],
    exp: "Thời lượng bit là nghịch đảo của tốc độ bit: $T_b = \\frac{1}{R_b}$."
  },
  "3-2": {
    q: "Một chùm tín hiệu $M$ có $m$ tín hiệu dùng để truyền đồng thời $k$ bit. Mối quan hệ của $m$ và thời lượng ký hiệu $T$ là gì?",
    opts: [
      "$m = k^2,\\; T = k$",
      "$m = 2^k,\\; T = T_b / k$",
      "$m = 2^k,\\; T = kT_b$",
      "$m = kT_b,\\; T = 2^k$"
    ],
    exp: "$k$ bit có thể tạo thành $m = 2^k$ ký hiệu phân biệt, và mỗi ký hiệu kéo dài $T = kT_b$ giây."
  },
  "3-3": {
    q: "Trong không gian Hamming, khoảng cách Hamming $d_H(u, v)$ giữa hai vector nhị phân cùng độ dài $u$ và $v$ được định nghĩa như thế nào?",
    opts: [
      "Tổng bình phương các phần tử khác nhau.",
      "Số vị trí mà hai chuỗi có cùng giá trị.",
      "Số vị trí mà hai chuỗi có giá trị khác nhau.",
      "Khoảng cách Euclid giữa hai vector."
    ],
    exp: "Khoảng cách Hamming đếm số vị trí bit mà tại đó $u$ và $v$ khác nhau."
  },
  "3-4": {
    q: "Chỉ số nào thường được dùng để đánh giá chất lượng truyền thông số bằng cách đo tỷ lệ bit bị lỗi?",
    opts: [
      "Tốc độ bit $R_b$",
      "Băng thông kênh $B$",
      "Độ phức tạp",
      "Tỷ lệ lỗi bit (BER)"
    ],
    exp: "BER là tỷ số giữa số bit nhận bị lỗi và tổng số bit đã truyền."
  },
  "3-5": {
    q: "Đặc trưng cơ bản của điều chế m-PAM (Pulse Amplitude Modulation – điều chế biên độ xung) trong không gian tín hiệu và miền tần số là gì?",
    opts: [
      "Điều chế băng thông (bandpass) 2 chiều",
      "Điều chế băng thông (bandpass) 1 chiều",
      "Điều chế băng gốc (baseband) 1 chiều",
      "Điều chế băng gốc (baseband) 2 chiều"
    ],
    exp: "m-PAM là phương thức điều chế băng gốc (baseband) 1 chiều."
  },
  "3-6": {
    q: "Một chuỗi nhị phân ngẫu nhiên lý tưởng được đặc trưng bởi hai điều kiện cơ bản. Những điều kiện nào mô tả đúng?",
    opts: [
      "Các bit độc lập về mặt thống kê.",
      "$\\Pr(u[i] = 0) = \\Pr(u[i] = 1) = 0.5$.",
      "$\\Pr(u[i] = 1) = 1,\\; \\Pr(u[i] = 0) = 0$.",
      "Chuỗi bit bắt buộc phải tuần hoàn chặt."
    ],
    exp: "Chuỗi nhị phân ngẫu nhiên lý tưởng gồm các bit độc lập và đồng khả năng ($p = 0.5$)."
  },
  "3-7": {
    q: "Trong hệ thống truyền thông số, khối \"Gán nhãn nhị phân\" ($e: H_k \\leftrightarrow M$) và \"Bộ tạo dạng xung\" (Pulse Shaper) có vai trò gì?",
    opts: [
      "Gán nhãn nhị phân sử dụng gán nhãn Gray để giảm lỗi bit khi nhầm lẫn giữa các ký hiệu kề nhau.",
      "Gán nhãn nhị phân là ánh xạ 1-1 giữa các vector nhị phân $k$ bit trong không gian Hamming $H_k$ và $m$ tín hiệu trong chùm tín hiệu $M$.",
      "Bộ tạo dạng xung sinh ra các dạng sóng truyền dẫn có băng thông phù hợp.",
      "Bộ tạo dạng xung biến đổi dữ liệu nhị phân thành các dạng sóng tương tự."
    ],
    exp: "Cả bốn phát biểu đều mô tả chính xác về gán nhãn nhị phân/Gray và bộ tạo dạng xung trong kiến trúc máy phát."
  },
  "3-8": {
    q: "Với hai vector nhị phân $u = (10110)$ và $v = (11011)$, hãy xác định $d_H(u, v)$ và ứng dụng của nó.",
    opts: [
      "Khoảng cách Hamming $d_H(u, v)$ là số vị trí mà hai chuỗi giống nhau.",
      "Khoảng cách Hamming $d_H(u, v)$ là số vị trí mà hai chuỗi khác nhau.",
      "$d_H(u, v) = 3$",
      "Khoảng cách Hamming được sử dụng trong lý thuyết mã hóa để xác định khả năng phát hiện và sửa lỗi của mã."
    ],
    exp: "$u$ và $v$ khác nhau tại các vị trí 2, 3 và 5 nên $d_H(u, v) = 3$."
  },
  "3-9": {
    q: "Cho $M = \\{s_1(t) = V P_T \\cos(2\\pi f_0 t),\\; s_2(t) = V P_T \\sin(2\\pi f_0 t),\\; s_3(t) = -V P_T \\cos(2\\pi f_0 t),\\; s_4(t) = -V P_T \\cos(2\\pi f_0 t + \\pi/2)\\}$. Những phép gán nhãn Hamming nào là hợp lệ?",
    opts: [
      "$s_1 \\leftrightarrow 1,\\; s_2 \\leftrightarrow 0,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 01$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 11,\\; s_3 \\leftrightarrow 01,\\; s_4 \\leftrightarrow 00$",
      "$s_1 \\leftrightarrow 00,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$"
    ],
    exp: "Đáp án 2 và 3 là các song ánh 1-1 hợp lệ từ tập vector 2 bit tới 4 ký hiệu (đáp án 2 đồng thời là mã Gray). Đáp án 1 trộn lẫn nhãn 1 bit và 2 bit; đáp án 4 bị lặp nhãn \"10\". (Lỗi đánh máy nhỏ về dấu trong PDF: $-\\cos(\\theta + \\pi/2) = +\\sin(\\theta)$ thay vì $-\\sin(\\theta)$.)"
  },
  "3-10": {
    q: "Vai trò của Gán nhãn nhị phân ($e: H_k \\leftrightarrow M$) và Gán nhãn Gray trong hệ thống truyền thông số là gì?",
    opts: [
      "Gán nhãn nhị phân là quá trình chuyển đổi chuỗi nhị phân $u_T$ thành tín hiệu tương tự $s(t)$.",
      "Gán nhãn Gray đảm bảo tất cả các ký hiệu trong chùm tín hiệu $M$ có năng lượng bằng nhau.",
      "Gán nhãn nhị phân là ánh xạ 1-1 giữa các vector nhị phân $k$ bit và các tín hiệu trong chùm tín hiệu.",
      "Gán nhãn Gray thường được sử dụng để giảm lỗi bit khi các ký hiệu kề nhau bị nhầm lẫn tại máy thu."
    ],
    exp: "Gán nhãn nhị phân là ánh xạ 1-1 $H_k \\leftrightarrow M$; gán nhãn Gray giúp giảm thiểu số bit lỗi giữa các ký hiệu lân cận."
  },
  "3-11": {
    q: "Xét chuỗi nhị phân ngẫu nhiên lý tưởng $u_T = (u_T[0], u_T[1], \\ldots)$ với các $u_T[i] \\in \\{0, 1\\}$ độc lập. Những phát biểu nào là đúng?",
    opts: [
      "$E[u_T[i]] = 1/2,\\; \\forall i$",
      "$E[u_T[i]^2] = 1/4,\\; \\forall i$",
      "Trong miền tần số, phổ công suất/năng lượng của chuỗi phẳng trên toàn bộ băng tần.",
      "Xác suất của một bit tại vị trí $i$ không phụ thuộc vào bất kỳ bit nào tại vị trí $j \\neq i$."
    ],
    exp: "$E[u_T[i]^2] = (0^2 + 1^2)/2 = 1/2$, không phải $1/4$. Ba phát biểu còn lại đều đúng."
  },
  "3-12": {
    q: "Xét không gian Hamming $H_k = \\{(u_0, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}$. Những phát biểu nào là đúng?",
    opts: [
      "$\\forall u, v \\in H_k,\\; d_H(u, v) = d_H(v, u)$",
      "$\\forall u, v \\in H_k,\\; d_H(u, v) = 0 \\Leftrightarrow u = v$",
      "$\\forall u \\in H_k,\\; d_H(u, u) = 0$",
      "$\\forall u, v, w \\in H_k,\\; d_H(u, v) \\leq d_H(u, w) + d_H(w, v)$"
    ],
    exp: "Cả bốn phát biểu đều là các tiên đề metric chuẩn mà khoảng cách Hamming thỏa mãn."
  },
  "3-13": {
    q: "Trong không gian Hamming $H_k = \\{(u_0, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}$, có bao nhiêu cặp vector không phân biệt thứ tự $\\{u, v\\}$ thỏa mãn $d_H(u, v) = 1$?",
    opts: [
      "$2^k$",
      "$k \\cdot 2^{k-1}$",
      "$2^{k-1}$",
      "$k$"
    ],
    exp: "Mỗi vector trong số $2^k$ vector có $k$ vector lân cận ở khoảng cách Hamming bằng $1$. Chia cho $2$ đối với các cặp không phân biệt thứ tự thu được $k \\cdot 2^{k-1}$."
  },
  "3-14": {
    q: "Một hệ thống sử dụng $M = \\{+3V P_T \\cos(2\\pi f_0 t),\\; +V P_T \\cos(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\cos(2\\pi f_0 t)\\}$. Phương pháp điều chế nào được sử dụng?",
    opts: [
      "Điều chế biên độ xung (PAM)",
      "Khóa dịch pha (PSK)",
      "Khóa dịch biên độ (ASK)",
      "Khóa dịch tần (FSK)"
    ],
    exp: "Thay đổi biên độ của sóng mang $\\cos(2\\pi f_0 t)$ theo 4 mức tương ứng với điều chế khóa dịch biên độ (4-ASK)."
  },
  "3-15": {
    q: "Những phát biểu nào sau đây là đúng về điều chế 4-ASK?",
    opts: [
      "Mỗi ký hiệu biểu diễn hai bit nhị phân.",
      "Dữ liệu nhị phân được biểu diễn bởi 4 giá trị biên độ của sóng mang.",
      "Dữ liệu nhị phân được biểu diễn bởi 4 giá trị tần số của sóng mang.",
      "Tốc độ ký hiệu của 4-ASK gấp đôi tốc độ bit."
    ],
    exp: "4-ASK mang $\\log_2(4) = 2$ bit/ký hiệu bằng 4 mức biên độ. Tốc độ ký hiệu bằng một nửa tốc độ bit ($R_s = R_b / 2$)."
  },
  "3-16": {
    q: "Trong phương pháp điều chế nào hai giá trị nhị phân được biểu diễn bởi hai tần số khác nhau?",
    opts: [
      "2-PSK",
      "2-ASK",
      "2-FSK",
      "PAM"
    ],
    exp: "2-FSK (Khóa dịch tần nhị phân) biểu diễn 0 và 1 bằng hai tần số sóng mang phân biệt."
  },
  "4-1": {
    q: "Xét không gian tín hiệu $S$ được sinh bởi chùm tín hiệu $M = \\{3V P_T \\cos(2\\pi f_0 t),\\; V P_T \\cos(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\cos(2\\pi f_0 t)\\}$. Số chiều của không gian tín hiệu $S$ là bao nhiêu?",
    opts: [
      "4",
      "2",
      "1",
      "3"
    ],
    exp: "Cả 4 tín hiệu đều là bội số vô hướng của cùng một dạng sóng $P_T(t)\\cos(2\\pi f_0 t)$, nên $\\dim(S) = 1$."
  },
  "4-2": {
    q: "Xét không gian tín hiệu $S$ với một cơ sở trực chuẩn là $B = \\{b_1(t), b_2(t)\\}$. Năng lượng của tín hiệu $s(t) = b_1(t) + 2b_2(t)$ là bao nhiêu?",
    opts: [
      "$5$",
      "$\\sqrt{5}$",
      "$3$",
      "$\\sqrt{3}$"
    ],
    exp: "Theo đẳng thức Parseval trong cơ sở trực chuẩn, $E = 1^2 + 2^2 = 5$."
  },
  "4-3": {
    q: "Xét không gian tín hiệu $S$ với một cơ sở trực chuẩn là $B = \\{b_1(t), b_2(t)\\}$. Biểu diễn vector của tín hiệu $s(t) = 3b_1(t) - 4b_2(t)$ là gì?",
    opts: [
      "$\\vec{s} = (4, 3)$",
      "$\\vec{s} = (-3, 4)$",
      "$\\vec{s} = (3, -4)$",
      "$\\vec{s} = (-4, -3)$"
    ],
    exp: "Các tọa độ chính là các hệ số dọc theo $b_1$ và $b_2$: $\\vec{s} = (3, -4)$."
  },
  "4-4": {
    q: "Cho $M = \\{V P_T \\cos(2\\pi f_0 t),\\; V P_T \\sin(2\\pi f_0 t),\\; -V P_T \\cos(2\\pi f_0 t),\\; -3V P_T \\sin(2\\pi f_0 t)\\}$ với $f_0 = 1/T$. Một cơ sở trực chuẩn của không gian tín hiệu $S$ là:",
    opts: [
      "$\\displaystyle \\left\\{\\sqrt{\\frac{2}{T}} P_T(t) \\cos(2\\pi f_0 t),\\; \\sqrt{\\frac{2}{T}} P_T(t) \\sin(2\\pi f_0 t)\\right\\}$",
      "$\\{V P_T(t) \\cos(2\\pi f_0 t),\\; V P_T(t) \\sin(2\\pi f_0 t)\\}$",
      "$\\{P_T(t) \\cos(2\\pi f_0 t),\\; 2P_T(t) \\sin(2\\pi f_0 t)\\}$",
      "$\\{V P_T(t) \\cos(2\\pi f_0 t),\\; -V P_T(t) \\cos(2\\pi f_0 t)\\}$"
    ],
    exp: "Trên đoạn $[0, T]$ với $f_0 = 1/T$, $\\displaystyle \\int_{0}^{T} \\cos^2(2\\pi f_0 t)\\,dt = \\int_{0}^{T} \\sin^2(2\\pi f_0 t)\\,dt = \\frac{T}{2}$. Nhân thêm $\\sqrt{\\frac{2}{T}}$ sẽ cho năng lượng đơn vị."
  },
  "4-5": {
    q: "Thuật toán Gram–Schmidt có thể được sử dụng để làm gì?",
    opts: [
      "Xác định số chiều của không gian tín hiệu.",
      "Tìm một cơ sở trực chuẩn của không gian tín hiệu.",
      "Tìm hình chiếu của tín hiệu lên các vector trong cơ sở trực chuẩn.",
      "Xây dựng một hệ tín hiệu trực chuẩn từ một hệ tín hiệu bất kỳ."
    ],
    exp: "Thuật toán Gram–Schmidt xây dựng một hệ/cơ sở trực chuẩn từ một hệ tín hiệu bất kỳ (và gián tiếp cho biết số chiều như một hệ quả)."
  },
  "4-6": {
    q: "Xét không gian tín hiệu $S$ được sinh bởi hệ $\\{s_1, s_2, s_3, s_4\\}$. Sau khi thực hiện chuẩn trực Gram–Schmidt, ta thu được cơ sở trực chuẩn $\\{\\varphi_1, \\varphi_2\\}$. Những phát biểu nào dưới đây là chính xác?",
    opts: [
      "$S = \\{\\alpha_1 \\varphi_1(t) + \\alpha_2 \\varphi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1^2 \\varphi_1(t) + \\alpha_2^2 \\varphi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) + \\alpha_3 s_3(t) + \\alpha_4 s_4(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$"
    ],
    exp: "$S$ là bao tuyến tính của cơ sở trực chuẩn $\\{\\varphi_1, \\varphi_2\\}$ hoặc của hệ sinh ban đầu $\\{s_1, s_2, s_3, s_4\\}$."
  },
  "4-7": {
    q: "Trong các phát biểu sau đây về không gian tín hiệu, những phát biểu nào là chính xác?",
    opts: [
      "Mọi tín hiệu trong không gian tín hiệu đều có thể được biểu diễn dưới dạng một tổ hợp tuyến tính của các tín hiệu cơ sở.",
      "Mọi hệ tín hiệu trực chuẩn đều có thể được sử dụng làm cơ sở trực chuẩn của không gian tín hiệu.",
      "Để xác định biểu diễn vector của một tín hiệu, ta có thể chiếu tín hiệu đó lên các tín hiệu trong cơ sở trực chuẩn.",
      "Mọi hệ tín hiệu trực chuẩn đều độc lập tuyến tính."
    ],
    exp: "Một hệ trực chuẩn còn phải sinh ra toàn bộ không gian thì mới là cơ sở (nếu không số vector của nó có thể ít hơn $\\dim(S)$)."
  },
  "4-8": {
    q: "Cho cơ sở trực chuẩn $\\{\\varphi_1(t), \\varphi_2(t)\\}$ của $S$, những hệ tín hiệu nào cũng có thể được sử dụng làm cơ sở trực chuẩn của không gian tín hiệu $S$?",
    opts: [
      "$\\{\\varphi_1(t) - \\varphi_2(t),\\; \\varphi_1(t) + \\varphi_2(t)\\}$",
      "$\\{\\varphi_1(t) - \\varphi_2(t),\\; \\varphi_1(t) + 2\\varphi_2(t)\\}$",
      "$\\displaystyle \\left\\{\\frac{1}{\\sqrt{5}}(\\varphi_1(t) + 2\\varphi_2(t)),\\; \\frac{1}{\\sqrt{5}}(2\\varphi_1(t) - \\varphi_2(t))\\right\\}$",
      "$\\{\\varphi_2(t),\\; \\varphi_1(t)\\}$"
    ],
    exp: "Lựa chọn 1 có chuẩn $\\sqrt{2}$ (không có năng lượng đơn vị); lựa chọn 2 không trực giao. Lựa chọn 3 và 4 vừa trực giao vừa có chuẩn đơn vị."
  },
  "4-9": {
    q: "Xét tiến trình ngẫu nhiên $\\{X(t)\\} = \\{x_1(t), x_2(t), \\ldots\\}$. Tiến trình ngẫu nhiên này là tiến trình ergodic khi nào?",
    opts: [
      "Mọi mẫu của tiến trình ngẫu nhiên này đều độc lập với nhau.",
      "Các đặc trưng thống kê của tiến trình ngẫu nhiên này có thể được suy ra từ một chuỗi các mẫu đủ dài của nó.",
      "Mọi mẫu của tiến trình ngẫu nhiên này đều có cùng phân phối xác suất.",
      "Với mọi mẫu $x_n(t)$ của tiến trình, trung bình thời gian bằng trung bình tập hợp ($\\bar{X}_n = \\bar{X}$)."
    ],
    exp: "Tiến trình ergodic cho phép trung bình thời gian từ một mẫu đủ dài bằng trung bình tập hợp."
  },
  "4-10": {
    q: "Cơ sở trực chuẩn $B = \\{b_1(t), \\ldots, b_d(t)\\}$ của không gian tín hiệu có đặc điểm gì về mặt năng lượng?",
    opts: [
      "Tích phân của $b_j^2(t)$ trên chu kỳ $T$ bằng $0$.",
      "Tích phân tích của hai tín hiệu bất kỳ $b_i(t) b_j(t)$ bằng $1$.",
      "Mỗi tín hiệu cơ sở $b_j(t)$ phải có năng lượng đơn vị, tức $\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$.",
      "Tổng năng lượng của tất cả các tín hiệu cơ sở bằng $m$."
    ],
    exp: "Tính trực chuẩn đòi hỏi năng lượng đơn vị ($\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$) đối với mọi tín hiệu cơ sở."
  },
  "4-11": {
    q: "Thuật toán nào được sử dụng để xây dựng cơ sở trực chuẩn $B$ một cách tổng quát từ một chùm tín hiệu $M$ cho trước?",
    opts: [
      "Thuật toán Nyquist–Shannon",
      "Thuật toán Viterbi",
      "Thuật toán Gram–Schmidt",
      "Thuật toán lượng tử hóa"
    ],
    exp: "Quy trình trực chuẩn hóa Gram–Schmidt xây dựng một cơ sở trực chuẩn từ bất kỳ chùm tín hiệu $M$ nào."
  },
  "4-12": {
    q: "Quá trình rời rạc hóa tín hiệu (Signal Discretization), tức ánh xạ tín hiệu liên tục $a(t)$ sang các hệ số rời rạc $a_j$, được thực hiện bằng cách nào?",
    opts: [
      "Tính biến đổi Fourier của tín hiệu.",
      "Nhân tín hiệu $a(t)$ với chuỗi xung Dirac.",
      "Tính hàm tự tương quan $R_S(\\tau)$.",
      "Chiếu tín hiệu $a(t)$ lên các thành phần của cơ sở trực chuẩn $b_j(t)$ để tìm hệ số $\\displaystyle a_j = \\int_{0}^{T} a(t) b_j(t)\\,dt$."
    ],
    exp: "Rời rạc hóa trong không gian tín hiệu thực hiện phép chiếu $a(t)$ lên từng hàm cơ sở trực chuẩn $b_j(t)$."
  },
  "4-13": {
    q: "Năng lượng của tín hiệu trong miền liên tục $E_a(t)$ và năng lượng của vector trong không gian Euclid $E_a$ có mối quan hệ gì?",
    opts: [
      "$E_a(t) = \\sqrt{E_a}$",
      "$E_a(t) = E_a$",
      "$E_a(t) = 2E_a$",
      "$E_a(t) = d \\cdot E_a$"
    ],
    exp: "Theo đẳng thức Parseval trong cơ sở trực chuẩn, năng lượng tín hiệu được bảo toàn: $E_a(t) = E_a$."
  },
  "4-14": {
    q: "Nếu một chùm tín hiệu $M$ có $m = 16$ tín hiệu và mỗi tín hiệu mang $k$ bit, năng lượng trên bit $E_b$ được tính như thế nào?",
    opts: [
      "$E_b = E_s / 4$",
      "$E_b = E_s$",
      "$E_b = E_s / 16$",
      "$E_b = k \\cdot E_s$"
    ],
    exp: "Với $m = 16$, ta có $k = \\log_2(16) = 4$ bit/ký hiệu, nên $E_b = E_s / 4$."
  },
  "4-15": {
    q: "Mô hình Kênh Nhiễu Trắng Cộng Gaussian (AWGN) được thảo luận trong Chương 4 có những đặc tính gì?",
    opts: [
      "Tính tuyến tính và bất biến theo thời gian.",
      "Đáp ứng tần số lý tưởng $H(f) = 1$ (không gây suy hao).",
      "Nhiễu Gaussian $n(t)$ có tính cộng, tức $r(t) = s(t) + n(t)$.",
      "Nhiễu $n(t)$ có mật độ phổ công suất (PSD) $G_n(f)$ không đều theo tần số."
    ],
    exp: "Nhiễu trắng có mật độ phổ công suất phẳng (hằng số) $G_n(f) = N_0 / 2$ trên mọi tần số."
  },
  "4-16": {
    q: "Các tính chất nào sau đây là yêu cầu đối với các tín hiệu trong cơ sở trực chuẩn $B = \\{b_1(t), \\ldots, b_d(t)\\}$?",
    opts: [
      "Đôi một trực giao: $\\displaystyle \\int_{0}^{T} b_j(t) b_i(t)\\,dt = 0\\; (i \\neq j)$.",
      "Năng lượng đơn vị: $\\displaystyle \\int_{0}^{T} b_j^2(t)\\,dt = 1$.",
      "Số phần tử $d$ phải luôn bằng số tín hiệu $m$ trong chùm $M$.",
      "Các tín hiệu cơ sở không nhất thiết phải duy nhất khi sử dụng thuật toán Gram–Schmidt."
    ],
    exp: "Nói chung $d \\leq m$ (chỉ bằng nhau khi cả $m$ tín hiệu đều độc lập tuyến tính). Kết quả thuật toán Gram–Schmidt phụ thuộc vào thứ tự đầu vào."
  },
  "5-1": {
    q: "Trên kênh nhiễu trắng cộng Gaussian (AWGN) $r(t) = s(t) + n(t)$, $n \\sim \\mathcal{N}(0, \\sigma^2)$ với $\\sigma^2 = N_0 / 2$, được phân tích trong không gian tín hiệu $S$ với cơ sở trực chuẩn $B = \\{b_j\\}$. Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "Tín hiệu nhận được $r(t)$ nhìn chung không nằm trong $S$ ($r(t) \\notin S$).",
      "Nhiễu $n(t)$ có thể được chiếu lên $B$ để thu được $n_S(t) \\in S$, độc lập với thành phần $e(t) \\notin S$.",
      "Vector nhận được $r$ (sau khi chiếu $r(t)$ lên $B$) chứa thống kê đủ (sufficient statistic) để khôi phục $s_T$.",
      "Các thành phần nhiễu rời rạc $n_j$ độc lập thống kê với nhau và có phương sai $\\sigma^2 = N_0 / 2$."
    ],
    exp: "Theo định lý không liên quan (theorem of irrelevance), chỉ hình chiếu lên $S$ mới có ý nghĩa đối với việc tách sóng tối ưu trong kênh AWGN; phần nhiễu nằm ngoài không gian $S$ là độc lập."
  },
  "5-2": {
    q: "MAP và ML là hai nguyên lý cơ bản trong lý thuyết quyết định ở phía thu. Chọn các phát biểu ĐÚNG.",
    opts: [
      "Tiêu chuẩn MAP luôn cho cùng lời giải với việc tối thiểu hóa xác suất lỗi ký hiệu $P_s(s_R \\neq s_T)$.",
      "Tiêu chuẩn ML chỉ có thể được sử dụng khi bộ thu biết chính xác phân phối tiền nghiệm $\\Pr(X = x)$.",
      "MAP và ML tương đương nhau nếu tất cả các tín hiệu phát $s_i$ có xác suất xuất hiện như nhau.",
      "Tiêu chuẩn ML tìm $s_R$ làm cực đại hàm khả dĩ có điều kiện $\\Pr(r = \\rho \\mid s_T = s_i)$."
    ],
    exp: "Việc biết phân phối tiền nghiệm là yêu cầu của tiêu chuẩn MAP, KHÔNG phải của tiêu chuẩn ML."
  },
  "5-3": {
    q: "Đối với một hệ thống số có chòm sao tín hiệu $M$ trên kênh AWGN, tiêu chuẩn ML được đơn giản hóa. Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "ML tương đương với việc chọn $s_R$ có khoảng cách Euclid ngắn nhất tới vector nhận được $\\rho$.",
      "Bình phương khoảng cách Euclid là $\\displaystyle d_E^2(\\rho - s_i) = \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2$.",
      "ML được tối ưu hóa bởi $\\displaystyle s_R = \\arg\\min_{s_i \\in M} d_E^2(\\rho - s_i)$.",
      "Các thành phần nhiễu rời rạc $n_j$ tuân theo phân phối Gaussian với $\\mu = 0$ và $\\sigma^2 = N_0 / 2$."
    ],
    exp: "Cả bốn phát biểu đều mô tả chính xác việc tách sóng ML trong kênh AWGN."
  },
  "5-4": {
    q: "Sau khi chiếu $r(t)$ lên cơ sở trực chuẩn, ta thu được $r = s_T + n$. Khi biết $s_T = s_i$, những tính chất nào sau đây đúng đối với $r$?",
    opts: [
      "Thành phần $r_j$ có phân phối Gaussian với kỳ vọng $E[r_j] = s_{ij}$ và phương sai $\\sigma_j^2 = N_0 / 2$.",
      "Hai thành phần khác nhau $r_i$ và $r_j$ ($i \\neq j$) độc lập thống kê.",
      "Nếu $d$ là số chiều của không gian tín hiệu, hàm mật độ xác suất (pdf) đồng thời $f_r(\\rho \\mid s_T = s_i)$ là tích của $d$ hàm pdf Gaussian một biến.",
      "Hàm pdf đồng thời tỷ lệ thuận với $d_E^2(\\rho - s_i)$."
    ],
    exp: "Hàm pdf đồng thời tỷ lệ thuận với $\\exp\\left(-\\frac{d_E^2(\\rho - s_i)}{N_0}\\right)$, KHÔNG tỷ lệ trực tiếp với $d_E^2$."
  },
  "5-5": {
    q: "Những phát biểu nào sau đây là ĐÚNG về miền Voronoi $V(s_i)$ trong việc ra quyết định theo khoảng cách tối thiểu?",
    opts: [
      "$V(s_i)$ là tập hợp các điểm $\\rho \\in \\mathbb{R}^d$ mà tại đó bộ thu quyết định $s_R = s_i$.",
      "$V(s_i)$ là tập hợp các điểm $\\rho$ có khoảng cách tới $s_i$ lớn hơn hoặc bằng khoảng cách tới bất kỳ $s_j$ nào khác.",
      "Biên Voronoi bao gồm các điểm cách đều hai hoặc nhiều điểm tín hiệu lân cận.",
      "Quy tắc quyết định có thể viết dưới dạng: Cho $r = \\rho$, nếu $\\rho \\in V(s_i)$ thì quyết định $s_R = s_i$."
    ],
    exp: "Trong miền $V(s_i)$, khoảng cách tới $s_i$ NHỎ hơn hoặc bằng khoảng cách tới bất kỳ $s_j$ nào khác."
  },
  "5-6": {
    q: "Cho $M = \\{(-1, 0),\\; (1, 0),\\; (0, 1),\\; (0, -1)\\}$, $N_0 = 0.5$, vector nhận được $r = (0.5, 0.4)$. Hãy xác định quyết định theo tiêu chuẩn ML.",
    opts: [
      "$(-1, 0)$",
      "$(1, 0)$",
      "$(0, 1)$",
      "$(0, -1)$"
    ],
    exp: "Bình phương khoảng cách: tới $(1, 0)$ là $0.25 + 0.16 = 0.41$ (nhỏ nhất); tới $(0, 1)$ là $0.25 + 0.36 = 0.61$."
  },
  "5-7": {
    q: "Phát biểu nào sau đây mô tả CHÍNH XÁC NHẤT biên Voronoi và ảnh hưởng của nhiễu Gaussian trong bộ thu khoảng cách tối thiểu?",
    opts: [
      "Biên Voronoi dịch chuyển theo mức nhiễu để giữ cho BER luôn tối thiểu.",
      "Biên Voronoi được cố định về mặt hình học bởi các điểm trong chòm sao tín hiệu; khi nhiễu tăng, xác suất vượt qua biên sẽ tăng.",
      "Miền Voronoi mở rộng khi nhiễu tăng, làm tăng $d_{\\min}$.",
      "Biên Voronoi là nơi các xác suất hậu nghiệm bằng nhau và vẫn giữ bằng không khi nhiễu AWGN tăng."
    ],
    exp: "Biên Voronoi chỉ phụ thuộc vào hình học của chòm sao tín hiệu; nhiễu càng lớn càng đẩy nhiều mẫu vượt qua biên."
  },
  "5-8": {
    q: "Đối với kênh AWGN, đâu là thống kê đủ (sufficient statistic) cho phép chúng ta xác định $s(t)$ từ $r(t)$?",
    opts: [
      "Chính tín hiệu nhận được $r(t)$.",
      "Hình chiếu trực giao của $r(t)$ lên không gian tín hiệu $S$.",
      "Cả hai đáp án trên.",
      "Không có đáp án nào ở trên."
    ],
    exp: "Hình chiếu trực giao của $r(t)$ lên $S$ là thống kê đủ (theo định lý không liên quan)."
  },
  "5-9": {
    q: "Xét chòm sao tín hiệu 2 chiều $M = \\{s_1=(1,0),\\; s_2=(1,1),\\; s_3=(0,1),\\; s_4=(-1,1),\\; s_5=(-1,0),\\; s_6=(-1,-1),\\; s_7=(0,-1),\\; s_8=(1,-1)\\}$. Những phát biểu nào là đúng?",
    opts: [
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\leq -1/2,\\; y \\geq 1/2\\}$",
      "$V(s_2) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\geq 0,\\; y \\geq 0\\}$",
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : -1 \\leq x \\leq 0,\\; 0 \\leq y \\leq 1\\}$",
      "$V(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : (x+1)^2 + (y-1)^2 \\leq 1\\}$"
    ],
    exp: "Với $s_4 = (-1, 1)$, các đường trung trực với $s_3 = (0, 1)$ và $s_5 = (-1, 0)$ là $x = -\\frac{1}{2}$ và $y = \\frac{1}{2}$. Với $s_2 = (1, 1)$, $V(s_2) = \\{x \\geq \\frac{1}{2},\\; y \\geq \\frac{1}{2}\\} \\subseteq \\{x \\geq 0,\\; y \\geq 0\\}$."
  },
  "5-10": {
    q: "Cho $M = \\left\\{s_1=(1,0),\\; s_2=\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right),\\; s_3=(0,1),\\; s_4=\\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right),\\; \\ldots\\right\\}$ trên kênh AWGN với $N_0 = 0.5$ và tín hiệu nhận được $r = (0.2, 0.7)$. Quyết định theo tiêu chuẩn ML là gì?",
    opts: [
      "$s_3 = (0, 1)$",
      "$\\displaystyle s_2 = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$",
      "$\\displaystyle s_4 = \\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$",
      "$s_1 = (1, 0)$"
    ],
    exp: "$d^2(r, s_3) = 0.2^2 + 0.3^2 = 0.13 < d^2(r, s_2) \\approx 0.507^2 + 0.007^2 \\approx 0.257$."
  },
  "5-11": {
    q: "Xét chòm sao tín hiệu 1 chiều $M = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$, $\\alpha > 0$. Phát biểu nào là đúng?",
    opts: [
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\geq 0\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\leq 0\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\geq \\alpha\\}$",
      "$V(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\leq -\\alpha\\}$"
    ],
    exp: "Đường biên nằm tại $x = 0$; $V(s_2)$ là nửa đường thẳng $\\{x \\leq 0\\}$."
  },
  "5-12": {
    q: "Xét kênh fading Rayleigh $r(t) = h \\cdot s(t) + n(t)$ trong đó $h \\in (0, 1)$ là hệ số fading. Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "Khi không có nhiễu, tín hiệu nhận được $r(t)$ có biên độ nhỏ hơn tín hiệu phát $s(t)$.",
      "Khi không có nhiễu, nếu $s(t)$ là tín hiệu năng lượng thì $r(t)$ cũng là tín hiệu năng lượng với năng lượng nhỏ hơn $s(t)$.",
      "Nếu $n(t) \\sim \\mathcal{N}(0, N_0/2)$ thì tiêu chuẩn ML vẫn cực tiểu hóa $d_E(r, s)$.",
      "SNR của kênh fading Rayleigh này luôn lớn hơn kênh AWGN với cùng mức nhiễu."
    ],
    exp: "Vì $0 < h < 1$, cả biên độ lẫn năng lượng ($h^2 E_s < E_s$) đều giảm, và SNR thấp hơn kênh AWGN. Tiêu chuẩn ML phải so sánh $r$ với $h \\cdot s$ (không phải $s$)."
  },
  "6-1": {
    q: "Với tín hiệu nhận được $r(t) = s(t) + n(t)$ và nhiễu trắng Gaussian (AWGN) có mật độ phổ công suất (PSD) $N_0/2$, bộ lọc phối hợp (matched filter) nên được thiết kế như thế nào để tối đa hóa SNR tại thời điểm lấy mẫu quyết định $T$?",
    opts: [
      "Đáp ứng xung là dạng đảo thời gian và liên hợp của tín hiệu $s(t)$: $h(t) = s^*(T - t)$.",
      "Đáp ứng xung bằng chính tín hiệu đã truyền: $h(t) = s(t)$.",
      "Đáp ứng xung là hàm delta $\\delta(t)$.",
      "Đáp ứng xung là một hàm hằng."
    ],
    exp: "Theo bất đẳng thức Cauchy–Schwarz, $h(t) = s^*(T - t)$ tối đa hóa SNR tại $t = T$."
  },
  "6-2": {
    q: "Những phát biểu nào sau đây là ĐÚNG về bộ lọc phối hợp (matched filter)?",
    opts: [
      "Bộ lọc phối hợp là một hệ tuyến tính.",
      "Bộ lọc phối hợp có thể được sử dụng để xác định hình chiếu trực giao của tín hiệu nhận được lên các tín hiệu trong cơ sở trực chuẩn.",
      "Bộ lọc phối hợp được dùng để loại bỏ hoàn toàn nhiễu khỏi tín hiệu nhận được.",
      "Bộ lọc phối hợp tối đa hóa SNR tại thời điểm lấy mẫu quyết định trong kênh AWGN."
    ],
    exp: "Bộ lọc phối hợp tối đa hóa SNR tại $t = T$; nó không loại bỏ hoàn toàn nhiễu."
  },
  "6-3": {
    q: "Xét một hệ tuyến tính bất biến (LTI) với đáp ứng xung $h(t)$ và tín hiệu đầu vào $x(t)$. Tín hiệu đầu ra $y(t)$ được xác định như thế nào?",
    opts: [
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t) h(T - t)\\,dt$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(\\tau) h(t - \\tau)\\,d\\tau$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t - \\tau) h(\\tau)\\,d\\tau$",
      "$\\displaystyle \\int_{-\\infty}^{+\\infty} x(t - \\tau) h(t + \\tau)\\,d\\tau$"
    ],
    exp: "Phép tích chập có tính giao hoán: $\\displaystyle y(t) = \\int x(\\tau) h(t - \\tau)\\,d\\tau = \\int x(t - \\tau) h(\\tau)\\,d\\tau$."
  },
  "6-4": {
    q: "Cho phép toán tích chập $\\displaystyle z(t) = x(t) * y(t) = \\int x(\\tau) y(t - \\tau)\\,d\\tau$. Những phát biểu nào sau đây là chính xác?",
    opts: [
      "Tính giao hoán: $x(t) * y(t) = y(t) * x(t)$.",
      "Tính kết hợp: $x(t) * [y(t) * z(t)] = [x(t) * y(t)] * z(t)$.",
      "Tính phân phối: $x(t) * [y(t) + z(t)] = x(t) * y(t) + x(t) * z(t)$.",
      "Tính chất đơn vị với hàm xung delta: $x(t) * \\delta(t) = x(t)$."
    ],
    exp: "Cả bốn đều là các tính chất đại số cơ bản của phép tích chập."
  },
  "6-5": {
    q: "Đâu là những nhược điểm của việc sử dụng bộ lọc phối hợp trong kiến trúc bộ thu?",
    opts: [
      "Yêu cầu kiến thức trước về dạng sóng của tín hiệu đã truyền.",
      "Có thể không hiệu quả trong môi trường có nhiễu không trắng / nhiều loại nhiễu khác nhau.",
      "Không thể tối đa hóa SNR trong kênh AWGN.",
      "Có thể phức tạp về mặt tính toán và yêu cầu tài nguyên xử lý cao."
    ],
    exp: "Bộ lọc phối hợp CÓ tối đa hóa SNR trong kênh AWGN, nên lựa chọn 3 sai. Ba lựa chọn còn lại là những nhược điểm thực sự."
  },
  "6-6": {
    q: "Xét tín hiệu đầu vào $\\displaystyle s(t) = \\begin{cases} t, & 0 \\leq t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$. Đáp ứng xung $h(t)$ của bộ lọc phối hợp tương ứng là gì?",
    opts: [
      "$\\displaystyle h(t) = \\begin{cases} t, & 0 \\leq t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} 1 - t, & 0 \\leq t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} -t, & 0 \\leq t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} t - 1, & 0 \\leq t < 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$"
    ],
    exp: "$h(t) = s(T - t)$ với $T = 1$ cho $h(t) = 1 - t$ với $0 \\leq t < 1$."
  },
  "6-7": {
    q: "Với tín hiệu $s(t) = A$ ($0 \\leq t < T$), bằng $0$ ở ngoài khoảng đó, và nhiễu AWGN có PSD $N_0 / 2$, SNR tại thời điểm lấy mẫu $t = T$ khi sử dụng bộ lọc phối hợp là bao nhiêu?",
    opts: [
      "$\\displaystyle \\frac{2A^2 T}{N_0}$",
      "$\\displaystyle \\frac{A^2 T}{N_0}$",
      "$\\displaystyle \\frac{A^2}{N_0 T}$",
      "$\\displaystyle \\frac{A^2 T^2}{N_0}$"
    ],
    exp: "Năng lượng tín hiệu $E_s = A^2 T$. Giá trị cực đại ở đầu ra $\\displaystyle \\text{SNR} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$."
  },
  "6-8": {
    q: "Bộ thu theo không gian tín hiệu khôi phục tín hiệu đã truyền dựa trên cơ sở trực chuẩn $B = \\{b_j(t)\\}$. Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "Thực hiện $d$ phép chiếu tín hiệu $r(t)$ lên $d$ vector cơ sở để thu được vector $r = (r_1, \\ldots, r_d)$.",
      "Quá trình chiếu tín hiệu $r(t)$ lên $b_j(t)$ có thể thực hiện bằng bộ nhân và bộ tích phân trong khoảng $[0, T]$.",
      "Vector nhận được $r$ được đưa vào khối quyết định để chọn $s_R \\in M$ theo tiêu chuẩn khoảng cách Euclid tối thiểu (ML).",
      "Bộ thu theo không gian tín hiệu là cấu trúc phổ biến và tối ưu trong kênh AWGN."
    ],
    exp: "Cả bốn phát biểu đều mô tả chính xác bộ thu theo không gian tín hiệu dùng cơ sở trực chuẩn."
  },
  "6-9": {
    q: "Trong bộ thu theo không gian tín hiệu, đâu là tiêu chuẩn quyết định tối ưu trong kênh AWGN?",
    opts: [
      "Chọn tín hiệu có năng lượng lớn nhất trong $M$.",
      "Chọn tín hiệu có độ tương quan nhỏ nhất với nhiễu của kênh.",
      "Chọn tín hiệu có khoảng cách Euclid nhỏ nhất tới vector thu $r = (r_1, \\ldots, r_d)$.",
      "Chọn tín hiệu có biên độ đỉnh lớn nhất sau bộ lọc phối hợp."
    ],
    exp: "Với các tín hiệu đồng xác suất trong kênh AWGN, tiêu chuẩn khoảng cách Euclid tối thiểu là tối ưu theo ML."
  },
  "6-10": {
    q: "Bộ thu tương quan (correlation receiver) tương đương về mặt toán học với bộ thu dùng bộ lọc phối hợp. Chọn những phát biểu ĐÚNG.",
    opts: [
      "Tính $\\displaystyle \\int_{0}^{T} r(t) s_i(t)\\,dt$ để đo độ tương đồng giữa $r(t)$ và mỗi tín hiệu mẫu $s_i(t)$.",
      "Công thức quyết định tối ưu ML là $\\displaystyle s_R = \\arg\\max \\left(\\int_{0}^{T} r(t) s_i(t)\\,dt + E_{s_i}\\right)$.",
      "Sử dụng một ngân hàng các bộ tương quan (lưu ý: PDF ghi '$d$ bộ tương quan' cho $M$ tín hiệu) và chọn giá trị ML lớn nhất.",
      "Tối ưu cho kênh AWGN và đòi hỏi ít tài nguyên tính toán hơn so với bộ lọc phối hợp."
    ],
    exp: "Lưu ý: Lựa chọn 2 bị SAI dấu ($+E_{s_i}$ thay vì $-E_{s_i}/2$). Ở lựa chọn 3, nói chặt chẽ thì bộ thu tương quan dùng $m$ bộ tương quan (mỗi tín hiệu một bộ), còn bộ thu chiếu lên cơ sở dùng $d$ bộ tương quan."
  },
  "6-11": {
    q: "Khi mở rộng bộ thu để xử lý một chuỗi ký hiệu theo từng chu kỳ $T$, những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "Tại chu kỳ thứ $n$ ($[nT, (n+1)T]$), bộ thu sử dụng cơ sở $B'$ được dịch đi $nT$ so với cơ sở gốc.",
      "Để tính phép chiếu $\\rho_j[n]$ bằng bộ lọc phối hợp, cần lấy mẫu đầu ra tại thời điểm $t = nT$.",
      "Đồng bộ ký hiệu yêu cầu khôi phục chính xác tốc độ ký hiệu $R = 1/T$ và pha.",
      "Việc lấy mẫu không chính xác do đồng bộ ký hiệu kém sẽ làm sai lệch $\\rho_j[n]$ và gây ra lỗi khôi phục tín hiệu."
    ],
    exp: "Đối với chu kỳ $[nT, (n+1)T]$, cần lấy mẫu đầu ra bộ lọc phối hợp tại $t = (n+1)T$, KHÔNG phải $t = nT$."
  },
  "6-12": {
    q: "Chọn những phát biểu ĐÚNG khi so sánh các kiến trúc bộ thu trong Chương 6.",
    opts: [
      "Bộ lọc phối hợp chỉ tối ưu trong kênh AWGN; hiệu năng suy giảm đáng kể trong môi trường fading hoặc nhiễu màu.",
      "Bộ thu tương quan có tính trực quan và đòi hỏi ít nhánh xử lý hơn so với bộ thu dùng cơ sở trực chuẩn khi $m$ lớn.",
      "Bộ lọc phối hợp yêu cầu biết chính xác dạng xung, pha và thời điểm truyền của tín hiệu phát.",
      "Về mặt toán học, bộ lọc phối hợp và bộ thu tương quan là tương đương nhau và đều tối ưu theo tiêu chuẩn ML trong kênh AWGN."
    ],
    exp: "Khi $m > d$ lớn, bộ thu tương quan cần NHIỀU nhánh xử lý hơn ($m$) so với bộ thu dùng cơ sở trực chuẩn ($d$)."
  },
  "6-13": {
    q: "Cho cơ sở trực chuẩn $b(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, nếu gửi $s_1(t) = 5 P_T(t)$ trong điều kiện không có nhiễu thì giá trị phép chiếu $r_1$ (đầu ra bộ lọc phối hợp tại $t = T$) là bao nhiêu?",
    opts: [
      "$\\displaystyle r_1 = \\frac{1}{\\sqrt{5}}$",
      "$\\displaystyle r_1 = \\frac{5}{\\sqrt{10}}$",
      "$r_1 = 5\\sqrt{T}$",
      "$r_1 = 5$"
    ],
    exp: "$\\displaystyle r_1 = \\int_{0}^{T} 5 P_T(t) \\cdot \\frac{1}{\\sqrt{T}} P_T(t)\\,dt = \\frac{5T}{\\sqrt{T}} = 5\\sqrt{T}$."
  },
  "6-14": {
    q: "Cho tín hiệu $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\leq t \\leq T \\\\ 0, & \\text{ngược lại} \\end{cases}$, hãy định nghĩa bộ lọc phối hợp với $A = 1$.",
    opts: [
      "$h(t) = \\rho(T - t)$",
      "$\\displaystyle h(t) = \\frac{\\rho(T - t)}{\\sqrt{T}}$",
      "$\\displaystyle h(t) = \\frac{\\rho(t)}{\\sqrt{T}}$",
      "$h(t) = P(t)$"
    ],
    exp: "Với $A = 1$, $h(t) = \\rho(T - t)$; đối với xung chữ nhật đối xứng trên $[0, T]$, biểu thức này bằng $P(t)$."
  },
  "6-15": {
    q: "Cho tín hiệu $\\displaystyle \\rho(t) = \\begin{cases} A, & 0 \\leq t \\leq T \\\\ 0, & \\text{ngược lại} \\end{cases}$, hãy xác định đầu ra của bộ lọc phối hợp $y(t) = \\rho(t) \\otimes h(t)$.",
    opts: [
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2 T, & T < t \\leq 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(T - t), & T < t \\leq 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(2T - t), & T < t \\leq 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$",
      "$\\displaystyle y(t) = \\begin{cases} A^2 t, & 0 \\leq t \\leq T \\\\ A^2(t - T), & T < t \\leq 2T \\\\ 0, & \\text{ngược lại} \\end{cases}$"
    ],
    exp: "Tích chập của hai xung chữ nhật có biên độ $A$ và độ rộng $T$ tạo thành xung tam giác đạt đỉnh $A^2 T$ tại $t = T$: bằng $A^2 t$ trên $[0, T]$ và $A^2(2T - t)$ trên $(T, 2T]$."
  },
  "7-1": {
    q: "Một hệ thống dùng chòm sao tín hiệu 4 ký hiệu $M = \\{s_1, s_2, s_3, s_4\\}$ truyền đi chuỗi $u_T = (00011011)$ và nhận được $u_R = (01011110)$. Xác suất lỗi ký hiệu là bao nhiêu?",
    opts: [
      "$3/4$",
      "$3/8$",
      "$1/4$",
      "$5/8$"
    ],
    exp: "Tách thành các ký hiệu 2 bit: (00→01 sai), (01→01 đúng), (10→11 sai), (11→10 sai). Có $3$ ký hiệu lỗi trên $4$ ký hiệu $= 3/4$."
  },
  "7-2": {
    q: "Cho $\\displaystyle P_b(e)\\big|_{\\text{orthogonal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$ và $\\displaystyle P_b(e)\\big|_{\\text{antipodal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$. Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "Cố định BER, hệ thống với không gian tín hiệu trực giao yêu cầu $E_b / N_0$ bằng 2 lần so với hệ thống đối cực.",
      "Cố định $E_b / N_0$, hệ thống đối cực có BER lớn hơn so với hệ thống trực giao.",
      "Cố định $E_b / N_0$, hệ thống đối cực có BER thấp hơn so với hệ thống trực giao.",
      "Cố định BER, hệ thống với không gian tín hiệu trực giao yêu cầu $E_b / N_0$ bằng một nửa so với hệ thống đối cực."
    ],
    exp: "Điều chế đối cực có lợi thế năng lượng $3\\text{ dB}$ (gấp $2$ lần) so với điều chế trực giao."
  },
  "7-3": {
    q: "Công thức tính hàm bù lỗi (erfc) $\\operatorname{erfc}(x)$ là gì?",
    opts: [
      "$\\displaystyle \\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-(x-\\mu)^2 / (2\\sigma^2)}$",
      "$\\displaystyle \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-z^2}\\,dz$",
      "$\\displaystyle \\frac{1}{\\sqrt{\\pi}} \\int_{-x}^{\\infty} e^{-z^2}\\,dz$",
      "$\\displaystyle \\frac{1}{\\sqrt{\\pi\\sigma^2}} e^{-(x-\\mu)^2 / (2\\sigma^2)}$"
    ],
    exp: "Theo định nghĩa, $\\displaystyle \\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-z^2}\\,dz$."
  },
  "7-4": {
    q: "Những công thức nào tính xác suất lỗi ký hiệu $P_s(e)$ (giả sử tất cả $s_i$ đều có xác suất xuất hiện như nhau)?",
    opts: [
      "$\\displaystyle P_s(e) = \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)\\, P(s_T = s_i)$",
      "$\\displaystyle P_s(e) = \\frac{1}{m} \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)$",
      "$P_s(e) = P(s_R \\neq s_T \\mid s_T = s_i)$",
      "$\\displaystyle P_s(e) = \\sum_{j \\neq i} P(\\rho \\in V(s_j) \\mid s_T = s_i)$"
    ],
    exp: "A là công thức xác suất toàn phần; B là dạng đơn giản hóa của A khi cả $m$ ký hiệu đều có xác suất tiền nghiệm bằng nhau là $1/m$."
  },
  "7-5": {
    q: "Cho chòm sao tín hiệu $M = \\{s_1(t) = 5 P_T(t),\\; s_2(t) = -5 P_T(t)\\}$ với nhiễu $n \\sim \\mathcal{N}(0, N_0)$. Những phát biểu nào sau đây là đúng?",
    opts: [
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$"
    ],
    exp: "$E_s = 25T$, suy ra nửa khoảng cách là $5\\sqrt{T}$. Với $\\sigma^2 = N_0$, $\\displaystyle P_s(e) = P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{5\\sqrt{T}}{\\sigma\\sqrt{2}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$."
  },
  "7-6": {
    q: "Cho biến ngẫu nhiên $X \\sim \\mathcal{N}(\\mu, \\sigma)$, phát biểu nào sau đây là ĐÚNG về hàm mật độ xác suất (pdf) của nó?",
    opts: [
      "$\\displaystyle f_X(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$.",
      "$f_X(x)$ đạt giá trị lớn nhất tại $x = \\mu + \\sigma$.",
      "$f_X(x)$ là một hàm đa thức bậc hai.",
      "$f_X(x)$ không phụ thuộc vào giá trị của $\\sigma$."
    ],
    exp: "Hàm mật độ xác suất Gaussian chuẩn đạt cực đại tại $x = \\mu$ và phụ thuộc vào cả $\\mu$ lẫn $\\sigma$."
  },
  "7-7": {
    q: "Cho hàm bù lỗi $\\displaystyle \\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_{x}^{\\infty} e^{-t^2}\\,dt$ và $X \\sim \\mathcal{N}(\\mu, \\sigma)$. Hãy biểu diễn $P(X > x)$ thông qua hàm $\\operatorname{erfc}(\\cdot)$.",
    opts: [
      "$\\displaystyle P(X > x) = \\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = 1 - \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = 1 - \\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$\\displaystyle P(X > x) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$"
    ],
    exp: "$\\displaystyle P(X > x) = Q\\left(\\frac{x - \\mu}{\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sigma\\sqrt{2}}\\right)$."
  },
  "7-8": {
    q: "Chòm sao tín hiệu 4-PAM một chiều $M = \\{-3\\alpha, -\\alpha, \\alpha, 3\\alpha\\}$, $\\alpha > 0$, trên kênh AWGN với $\\sigma^2 = N_0 / 2$. Xác suất lỗi ký hiệu $P_s(e)$ theo tiêu chuẩn ML là bao nhiêu?",
    opts: [
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 3\\operatorname{erfc}\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$"
    ],
    exp: "Đối với $m$-PAM, $\\displaystyle P_s(e) = \\frac{m-1}{m}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$. Với $m = 4 \\Rightarrow \\displaystyle \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$."
  },
  "7-9": {
    q: "Chòm sao tín hiệu 16-PAM một chiều $M = \\{(2k - 1 - 16)\\alpha,\\; k = 1, \\ldots, 16\\}$, $\\sigma^2 = N_0 / 2$. Xác suất lỗi ký hiệu $P_s(e)$ biểu diễn theo tỉ số $E_b / N_0$ là bao nhiêu?",
    opts: [
      "$\\displaystyle P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{85N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{5N_0}}\\right)$"
    ],
    exp: "$\\displaystyle E_s = \\frac{(m^2 - 1)\\alpha^2}{3} = 85\\alpha^2$. Vì $k = 4$, $E_b = \\frac{85}{4}\\alpha^2 \\Rightarrow \\alpha^2 = \\frac{4}{85}E_b$. Do đó $\\displaystyle P_s = \\frac{15}{16}\\operatorname{erfc}\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$."
  },
  "7-10": {
    q: "Chòm sao tín hiệu 2 chiều $M = \\{(\\alpha,0),\\; (0,\\alpha),\\; (-\\alpha,0),\\; (0,-\\alpha)\\}$, nhiễu có phương sai $\\sigma^2 = N_0 / 2$ trên mỗi trục. Xác suất lỗi ký hiệu $P_s(e)$ khi $E_b / N_0 \\to +\\infty$ là bao nhiêu?",
    opts: [
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\frac{3}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    exp: "$E_s = \\alpha^2$, $E_b = \\alpha^2 / 2$, $d_{\\min} = \\alpha\\sqrt{2}$, $A_{\\min} = 2$. Theo cận hợp (union bound): $\\displaystyle P_s \\approx 2 \\times \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$."
  },
  "8-1": {
    q: "Xét tín hiệu $s(t) = e^{-|t|}$, biểu thức của phổ biên độ $|S(f)|$ là gì?",
    opts: [
      "$\\displaystyle |S(f)| = \\frac{1}{\\pi(1 + 4\\pi^2 f^2)}$",
      "$\\displaystyle |S(f)| = \\frac{2}{1 + 4\\pi^2 f^2}$",
      "$\\displaystyle |S(f)| = \\frac{1}{1 + 4\\pi^2 f^2}$",
      "$\\displaystyle |S(f)| = \\frac{2\\pi}{1 + 4\\pi^2 f^2}$"
    ],
    exp: "Biến đổi Fourier của $e^{-a|t|}$ là $\\displaystyle \\frac{2a}{a^2 + (2\\pi f)^2}$. Với $a = 1$: $\\displaystyle \\frac{2}{1 + 4\\pi^2 f^2}$."
  },
  "8-2": {
    q: "Xét tín hiệu $s(t) = A \\cos(2\\pi f_0 t) e^{-j2\\pi f_1 t}$, biểu thức biến đổi Fourier $S(f)$ của tín hiệu này là gì?",
    opts: [
      "$\\displaystyle S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$",
      "$S(f) = A[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$\\displaystyle S(f) = \\frac{A}{2}[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$S(f) = A[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$"
    ],
    exp: "Đính chính so với PDF: Nhân với $e^{-j2\\pi f_1 t}$ dịch phổ sang TRÁI ($f \\to f + f_1$), cho ra $\\displaystyle S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$ (đáp án A). PDF chọn C, vốn tương ứng với $e^{+j2\\pi f_1 t}$."
  },
  "8-3": {
    q: "Xét tín hiệu $s(t) = A \\cos(2\\pi f_0 t)$, $0 \\leq t \\leq T$, hàm mật độ phổ công suất (PSD) $S_s(f)$ của tín hiệu này là gì?",
    opts: [
      "$\\displaystyle S_s(f) = \\frac{A^2 T}{4} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2 T}{2} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2}{4T} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$\\displaystyle S_s(f) = \\frac{A^2}{2T} \\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$"
    ],
    exp: "$\\displaystyle S_s(f) = \\frac{|S(f)|^2}{T} = \\frac{A^2 T}{4}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$."
  },
  "8-4": {
    q: "Xét hàm mật độ phổ công suất (PSD) của tín hiệu ngẫu nhiên dừng rộng (WSS). Những phát biểu nào sau đây là ĐÚNG?",
    opts: [
      "PSD được xác định bằng cách lấy biến đổi Fourier của hàm tự tương quan của tín hiệu.",
      "PSD của nhiễu trắng là như nhau ở mọi tần số.",
      "PSD có thể được dùng để tính toán tổng năng lượng của tín hiệu.",
      "PSD có thể được dùng để tính toán công suất trung bình của tín hiệu."
    ],
    exp: "Theo định lý Wiener–Khinchin, PSD là biến đổi Fourier của hàm tự tương quan và tích phân của nó cho ra CÔNG SUẤT trung bình (không phải tổng năng lượng, vốn bằng vô cùng đối với tín hiệu WSS)."
  },
  "8-5": {
    q: "Xét chòm sao tín hiệu 16-PAM một chiều $M = \\{(2k - 1 - 16)\\alpha,\\; k = 1, \\ldots, 16\\}$. Những cách nào sau đây là gán nhãn Gray hợp lệ?",
    opts: [
      "$s_1 \\to 0000,\\; s_2 \\to 0001,\\; s_3 \\to 0010,\\; \\ldots,\\; s_{16} \\to 1111$",
      "$s_1 \\to 0000,\\; s_2 \\to 1000,\\; s_3 \\to 1100,\\; s_4 \\to 0100,\\; s_5 \\to 0110,\\; s_6 \\to 1110,\\; s_7 \\to 1010,\\; s_8 \\to 0010,\\; s_9 \\to 0011,\\; s_{10} \\to 1011,\\; s_{11} \\to 1111,\\; s_{12} \\to 0111,\\; s_{13} \\to 0101,\\; s_{14} \\to 1101,\\; s_{15} \\to 1001,\\; s_{16} \\to 0001$",
      "$s_1 \\to 0000,\\; s_2 \\to 0011,\\; s_3 \\to 0110,\\; \\ldots,\\; s_{16} \\to 0111$",
      "$s_1 \\to 0000,\\; s_2 \\to 0001,\\; s_3 \\to 0011,\\; s_4 \\to 0010,\\; s_5 \\to 0110,\\; s_6 \\to 0111,\\; s_7 \\to 0101,\\; s_8 \\to 0100,\\; s_9 \\to 1100,\\; s_{10} \\to 1101,\\; s_{11} \\to 1111,\\; s_{12} \\to 1110,\\; s_{13} \\to 1010,\\; s_{14} \\to 1011,\\; s_{15} \\to 1001,\\; s_{16} \\to 1000$"
    ],
    exp: "Ở cả B (mã Gray đảo thứ tự bit) và D (mã Gray phản xạ nhị phân chuẩn), mọi cặp ký hiệu liền kề đều chỉ khác nhau đúng 1 bit."
  },
  "8-6": {
    q: "Chòm sao tín hiệu 2 chiều gồm 8 điểm $M = \\{(\\alpha,\\alpha),(\\alpha,0),(\\alpha,-\\alpha),(0,-\\alpha),(-\\alpha,-\\alpha),(-\\alpha,0),(-\\alpha,\\alpha),(0,\\alpha)\\}$, nhiễu có phương sai $\\sigma^2 = N_0 / 2$ trên mỗi trục. Xác suất lỗi ký hiệu $P_s(e)$ khi $E_b / N_0 \\to +\\infty$ là bao nhiêu?",
    opts: [
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = 2\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    exp: "$\\displaystyle E_s = \\frac{4 \\cdot 2\\alpha^2 + 4 \\cdot \\alpha^2}{8} = 1.5\\alpha^2$. Với $k = 3$, $E_b = \\frac{\\alpha^2}{2} \\Rightarrow \\alpha^2 = 2E_b$. Mỗi điểm có $A_{\\min} = 2$ lân cận ở khoảng cách $d_{\\min} = \\alpha$. Do đó $\\displaystyle P_s \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$."
  },
  "8-7": {
    q: "Trong môi trường nhiễu AWGN, phát biểu nào sau đây là ĐÚNG khi so sánh hiệu năng xác suất lỗi bit (BER) giữa hệ thống sử dụng chòm sao tín hiệu nhị phân đối cực và trực giao?",
    opts: [
      "Tín hiệu trực giao có hiệu năng tốt hơn tín hiệu đối cực ở mọi mức $E_b / N_0$.",
      "Tín hiệu đối cực có hiệu năng tốt hơn, có lợi khoảng $3\\text{ dB}$ về tỉ số $E_b / N_0$ so với tín hiệu trực giao để đạt cùng mức BER.",
      "Hai loại tín hiệu này có hiệu năng lý thuyết hoàn toàn giống nhau.",
      "Tín hiệu trực giao yêu cầu công suất thu thấp hơn một nửa so với tín hiệu đối cực để đạt cùng tỷ lệ lỗi."
    ],
    exp: "Điều chế đối cực có lợi thế $3\\text{ dB}$ về $E_b / N_0$ so với điều chế trực giao."
  },
  "8-8": {
    q: "Cho tín hiệu $\\displaystyle s(t) = \\sum a[n] p(t - nT)$, trong đó $a[n]$ là các ký hiệu độc lập cùng phân phối (i.i.d.) có kỳ vọng bằng 0, phương sai $\\sigma_a^2$ và $P(f) = \\mathcal{F}\\{p(t)\\}$. Hàm mật độ phổ công suất (PSD) $G_s(f)$ là gì?",
    opts: [
      "$\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} |P(f)|^2$",
      "$G_s(f) = \\sigma_a^2 T |P(f)|^2$",
      "$\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} P(f)$",
      "$G_s(f) = \\sigma_a^2 T P(f)$"
    ],
    exp: "Đối với các ký hiệu i.i.d. có kỳ vọng bằng 0, hàm PSD là $\\displaystyle G_s(f) = \\frac{\\sigma_a^2}{T} |P(f)|^2$."
  },
  "8-9": {
    q: "Trong các sơ đồ điều chế, mục đích chính của việc gán nhãn Gray (Gray labeling) là gì?",
    opts: [
      "Đảm bảo các ký hiệu lân cận nhau (có khoảng cách Euclid nhỏ nhất) chỉ khác nhau 1 bit, giúp giảm thiểu BER khi xảy ra lỗi chọn nhầm sang ký hiệu hàng xóm.",
      "Tăng khoảng cách Euclid giữa các điểm trong chòm sao tín hiệu.",
      "Làm cho phổ công suất của tín hiệu phẳng hơn trong miền tần số.",
      "Đơn giản hóa cấu trúc của bộ lọc phối hợp tại phía thu."
    ],
    exp: "Gán nhãn Gray cực tiểu hóa khoảng cách Hamming (xuống còn 1 bit) giữa các ký hiệu lân cận gần nhất."
  },
  "8-10": {
    q: "Cho chòm sao tín hiệu gồm 4 điểm $s_1=(A,A)$, $s_2=(-A,A)$, $s_3=(-A,-A)$, $s_4=(A,-A)$ với gán nhãn Gray $s_1 \\leftrightarrow 00$, $s_2 \\leftrightarrow 01$, $s_3 \\leftrightarrow 11$, $s_4 \\leftrightarrow 10$. Những kết luận nào sau đây là ĐÚNG khi $E_b / N_0 \\to \\infty$?",
    opts: [
      "$d_{\\min} = 2A$",
      "$A_{\\min} = 2$",
      "$w_{\\min} = 2$",
      "$\\displaystyle P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    exp: "$d_{\\min} = 2A$, mỗi ký hiệu có $A_{\\min} = 2$ lân cận gần nhất với tổng khoảng cách Hamming $w_{\\min} = 1 + 1 = 2$, và $\\displaystyle P_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },
  "8-11": {
    q: "Trong hệ thống trên (Câu 10), nếu đổi nhãn của $s_3$ và $s_4$ cho nhau (tức $s_3 \\leftrightarrow 10$, $s_4 \\leftrightarrow 11$), thì BER mới là bao nhiêu?",
    opts: [
      "$\\displaystyle \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{5}{8}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\displaystyle \\frac{7}{8}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    exp: "Lúc này mỗi ký hiệu có một lân cận khác 1 bit và một lân cận khác 2 bit (tổng $= 3$). Do đó $\\displaystyle P_b(e) \\approx \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },
  "9-1": {
    q: "Khái niệm ISI là viết tắt của cụm từ nào?",
    opts: [
      "Inter Signaling Interference.",
      "Inter Symbol Interference.",
      "Inter Signal Interference.",
      "Inter System Interference."
    ],
    exp: "ISI là viết tắt của Inter-Symbol Interference (nhiễu liên ký hiệu)."
  },
  "9-2": {
    q: "Trong các phát biểu dưới đây, đâu có thể là nguyên nhân khiến xảy ra hiện tượng nhiễu liên ký hiệu (ISI)?",
    opts: [
      "Do lọc tín hiệu phù hợp kênh truyền.",
      "Do tần số quá cao.",
      "Do tốc độ truyền dữ liệu quá nhanh.",
      "Do biên độ tín hiệu truyền đi quá lớn."
    ],
    exp: "Truyền ký hiệu quá nhanh qua kênh giới hạn băng thông làm các xung bị giãn rộng và chồng lấn lên nhau (ISI)."
  },
  "9-3": {
    q: "Đâu là hàm đáp ứng xung $h(t)$ của bộ lọc căn cosin nâng (Root Raised Cosine - RRC) với hệ số cuốn (roll-off factor) $\\alpha$?",
    opts: [
      "$\\displaystyle h(t) = \\frac{4\\alpha}{\\pi\\sqrt{T}} \\cdot \\frac{\\cos\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right) + \\frac{T}{4\\alpha t}\\sin\\left(\\frac{(1-\\alpha)\\pi t}{T}\\right)}{1 - \\left(\\frac{4\\alpha t}{T}\\right)^2}$",
      "$\\displaystyle h(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T} \\cdot \\frac{\\cos(\\alpha\\pi t / T)}{1 - (2\\alpha t / T)^2}$",
      "$\\displaystyle h(t) = \\frac{\\sin\\left(\\frac{(1-\\alpha)\\pi t}{T}\\right) + 2\\alpha\\frac{t}{T}\\cos\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right)}{\\frac{\\pi t}{T}\\left(1 - \\left(\\frac{2\\alpha t}{T}\\right)^2\\right)}$",
      "$\\displaystyle h(t) = \\frac{\\sin\\left(\\frac{(1+\\alpha)\\pi t}{T}\\right)}{\\pi t / T}$"
    ],
    exp: "Đáp án A là đáp ứng xung của bộ lọc căn cosin nâng (RRC). (Đáp án B là bộ lọc cosin nâng chuẩn - Raised Cosine.)"
  },
  "9-4": {
    q: "Tiêu chuẩn Nyquist trong miền thời gian là gì?",
    opts: [
      "Phổ của tín hiệu phải bị giới hạn hoàn toàn trong băng tần hữu hạn để tránh hiện tượng chồng phổ.",
      "Tín hiệu sau khi qua bộ lọc phải có đáp ứng xung bằng 0 tại mọi thời điểm lấy mẫu ký hiệu, ngoại trừ tại thời điểm trung tâm.",
      "Chu kỳ lấy mẫu phải lớn hơn hai lần tần số cao nhất của tín hiệu.",
      "Đáp ứng biên độ của bộ lọc phải bằng phẳng hoàn toàn trong dải thông."
    ],
    exp: "Để không có ISI, đáp ứng xung tổng hợp $h(kT)$ phải bằng $1$ khi $k = 0$ và bằng $0$ với mọi $k \\neq 0$."
  },
  "9-5": {
    q: "Biểu diễn đáp ứng xung của bộ lọc thông thấp lý tưởng trong miền thời gian là gì?",
    opts: [
      "$h(t) = e^{-j2\\pi f_0 t}$",
      "$\\displaystyle h(t) = \\frac{\\sin(\\pi t)}{\\pi t}$",
      "$\\displaystyle h(t) = \\begin{cases} 2f_0, & t = 0 \\\\ \\frac{\\sin(2\\pi f_0 t)}{\\pi t}, & t \\neq 0 \\end{cases}$",
      "$\\displaystyle h(t) = \\begin{cases} 1, & t = 0 \\\\ 0, & t \\neq 0 \\end{cases}$"
    ],
    exp: "Biến đổi Fourier ngược của $\\operatorname{rect}\\left(\\frac{f}{2f_0}\\right)$ là $\\displaystyle 2f_0\\operatorname{sinc}(2f_0 t) = \\frac{\\sin(2\\pi f_0 t)}{\\pi t}$ (và bằng $2f_0$ tại $t = 0$)."
  },
  "9-6": {
    q: "Tại sao bộ lọc thông thấp lý tưởng KHÔNG thể được thực hiện trên thực tế?",
    opts: [
      "Nó có đáp ứng xung kéo dài vô hạn theo thời gian nên không thể thực hiện được về mặt vật lý (không nhân quả).",
      "Nó là hệ thống nhân quả nên có thể thực hiện được trong thực tế.",
      "Băng thông của nó quá hẹp so với tín hiệu thực tế.",
      "Nó yêu cầu khả năng cắt tần số tuyệt đối (độ dốc vô hạn), điều này không thể đạt được với linh kiện thực."
    ],
    exp: "Bộ lọc thông thấp lý tưởng là không nhân quả với đáp ứng xung dài vô hạn và yêu cầu sườn cắt thẳng đứng vô hạn."
  },
  "9-7": {
    q: "Tần số cắt $-3\\text{ dB}$ của bộ lọc thông thấp được định nghĩa là gì?",
    opts: [
      "Là tần số tại đó đáp ứng tần số của bộ lọc bằng 0.",
      "Là tần số cao nhất của tín hiệu đầu vào.",
      "Là tần số tại đó công suất tín hiệu đầu ra bằng 0.",
      "Là tần số tại đó biên độ đáp ứng tần số của bộ lọc giảm xuống còn $1/\\sqrt{2}$ so với giá trị cực đại trong dải thông."
    ],
    exp: "$-3\\text{ dB}$ tương ứng với một nửa công suất, tức $1/\\sqrt{2} \\approx 0.707$ theo biên độ."
  },
  "9-8": {
    q: "Trong các phát biểu sau đây, phát biểu nào là ĐÚNG về ứng dụng của bộ lọc căn cosin nâng (Root Raised Cosine - RRC)?",
    opts: [
      "Loại bỏ tất cả các thành phần tần số cao trong tín hiệu nhận được.",
      "Giảm nhiễu liên ký hiệu (ISI) trong tín hiệu nhận được.",
      "Tăng các thành phần tần số thấp của tín hiệu mong muốn.",
      "Giảm thiểu tất cả nhiễu tần số trong tín hiệu nhận được."
    ],
    exp: "Định hình xung bằng RRC (phối hợp ở phía phát và phía thu để tạo thành bộ lọc RC) giúp triệt tiêu ISI."
  },
  "9-9": {
    q: "Xét $x(t) = p(t) * h(t)$ với bộ lọc phối hợp $h(t) = p(T - t)$, tần số lớn nhất tối thiểu (băng thông Nyquist) để không có ISI là bao nhiêu?",
    opts: [
      "$\\displaystyle \\frac{1}{4T}$",
      "$\\displaystyle \\frac{1}{3T}$",
      "Nhỏ hơn $\\displaystyle \\frac{1}{2T}$",
      "$\\displaystyle \\frac{1}{2T}$"
    ],
    exp: "Băng thông băng gốc tối thiểu để không có ISI là băng thông Nyquist $\\frac{1}{2T}$."
  },
  "9-10": {
    q: "Để hệ thống truyền dẫn không xảy ra hiện tượng nhiễu liên ký hiệu (Zero ISI), đáp ứng tần số tổng hợp $X(f)$ của hệ thống phải thỏa mãn điều kiện nào sau đây theo tiêu chuẩn Nyquist?",
    opts: [
      "Tổng các phiên bản dịch chuyển của phổ $X(f)$ theo các khoảng $1/T$ phải là một hằng số (cụ thể là $T$).",
      "Phổ $X(f)$ phải có dạng hình chữ nhật lý tưởng với độ rộng $1/T$.",
      "Phổ $X(f)$ phải bằng $0$ với mọi $f > 1/(2T)$.",
      "Tổng các mẫu của tín hiệu trong miền thời gian phải bằng 1."
    ],
    exp: "Tiêu chuẩn Nyquist trong miền tần số: $\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = T$ (hằng số)."
  },
  "9-11": {
    q: "Một bộ lọc cosin nâng (Raised Cosine) có tốc độ truyền ký hiệu $R = 1/T = 2\\text{ MHz}$ và hệ số cuốn (roll-off factor) $\\alpha = 0.25$. Băng thông băng gốc (baseband bandwidth) tuyệt đối của bộ lọc là bao nhiêu?",
    opts: [
      "1 MHz",
      "1.25 MHz",
      "2 MHz",
      "2.25 MHz"
    ],
    exp: "$\\displaystyle B = \\frac{1 + \\alpha}{2T} = \\frac{(1 + 0.25) \\times 2\\text{ MHz}}{2} = 1.25\\text{ MHz}$."
  },
  "9-12": {
    q: "Trong các hệ thống thực tế, tại sao người ta thường sử dụng bộ lọc căn cosin nâng (Root Raised Cosine - RRC) chia đều cho cả phía phát và phía thu, thay vì dùng một bộ lọc cosin nâng (Raised Cosine) duy nhất?",
    opts: [
      "Để giảm độ phức tạp tính toán tại phía thu.",
      "Để giúp việc khôi phục sóng mang (carrier recovery) tại phía thu dễ dàng hơn.",
      "Để hệ thống vừa thỏa mãn tiêu chuẩn Nyquist (không có ISI) cho đáp ứng tổng thể, vừa đóng vai trò là bộ lọc phối hợp giúp tối đa hóa SNR tại phía thu.",
      "Để loại bỏ hoàn toàn nhiễu màu (colored noise) sinh ra từ kênh truyền."
    ],
    exp: "RRC phát $\\times$ RRC thu $=$ RC (không có ISI), và RRC thu phối hợp với RRC phát (SNR cực đại trong nhiễu AWGN)."
  },
  "9-13": {
    q: "Kết luận nào sau đây là ĐÚNG?",
    opts: [
      "Bộ lọc cosin nâng (Raised Cosine; PDF ghi 'RRC') thỏa mãn tiêu chuẩn Nyquist với mọi hệ số cuốn (roll-off factor) $\\alpha \\in [0, 1]$.",
      "Tín hiệu $y(t) = s(t) \\otimes h(t)$ (với bộ lọc phối hợp $h(t)$ và $s(t) = 1$, $0 \\leq t < T$) thỏa mãn tiêu chuẩn Nyquist trong miền thời gian.",
      "Tín hiệu $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ có công suất bằng $A^2$.",
      "Tín hiệu $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ có năng lượng bằng $A^2$."
    ],
    exp: "Lưu ý: Về mặt kỹ thuật, bộ lọc cosin nâng (RC) mới thỏa mãn tiêu chuẩn Nyquist, không phải một bộ lọc RRC đơn lẻ. Xung chữ nhật tích chập với bộ lọc phối hợp của nó cho dạng tam giác bằng 0 tại mọi bội khác 0 của $T$. Hàm mũ phức có công suất $A^2$ (năng lượng vô hạn)."
  },
  "9-14": {
    q: "Băng thông của bộ lọc thông thấp Nyquist lý tưởng được xác định là:",
    opts: [
      "$\\displaystyle \\frac{1 + \\alpha}{2T}$",
      "$\\displaystyle \\frac{1 + \\alpha}{T}$",
      "$\\displaystyle \\frac{1}{T}$",
      "$\\displaystyle \\frac{1}{2T}$"
    ],
    exp: "Bộ lọc thông thấp Nyquist lý tưởng có $\\alpha = 0$, cho băng thông băng gốc $\\frac{1}{2T}$."
  },
  "10-1": {
    q: "Số chiều của không gian tín hiệu khi sử dụng phương pháp điều chế $m$-PAM là bao nhiêu?",
    opts: [
      "1",
      "2",
      "3",
      "4"
    ],
    exp: "$m$-PAM là phương pháp điều chế 1 chiều."
  },
  "10-2": {
    q: "Hiện tượng rung pha thời gian (Time jitter) là gì?",
    opts: [
      "Là sự thay đổi biên độ của tín hiệu theo thời gian.",
      "Là sự dao động ngẫu nhiên của thời điểm lấy mẫu hoặc thời điểm chuyển mức của tín hiệu so với vị trí lý tưởng theo thời gian.",
      "Là hiện tượng méo pha tuyến tính của hệ thống.",
      "Là sự suy giảm công suất tín hiệu khi truyền qua kênh."
    ],
    exp: "Rung pha thời gian (time jitter) là sự sai lệch thời điểm ngẫu nhiên quanh các thời điểm lấy mẫu hoặc chuyển mức lý tưởng."
  },
  "10-3": {
    q: "Điều chế tuyến tính (Linear modulation) là gì?",
    opts: [
      "Là kỹ thuật điều chế trong đó tín hiệu phát là tổng tuyến tính của các xung mang dữ liệu, với biên độ hoặc pha thay đổi tuyến tính theo chuỗi ký hiệu.",
      "Là kỹ thuật điều chế trong đó tần số sóng mang thay đổi theo dữ liệu.",
      "Là kỹ thuật điều chế trong đó biên độ tín hiệu phát luôn không đổi.",
      "Là kỹ thuật điều chế chỉ áp dụng cho tín hiệu tương tự."
    ],
    exp: "Điều chế tuyến tính tạo ra $s(t)$ dưới dạng chồng chất tuyến tính các xung dịch thời gian có trọng số là các ký hiệu."
  },
  "10-4": {
    q: "Trong các phương pháp điều chế dưới đây, những phương pháp nào thuộc loại điều chế tuyến tính?",
    opts: [
      "PAM",
      "ASK",
      "PSK",
      "FSK"
    ],
    exp: "PAM, ASK và PSK là các điều chế tuyến tính. FSK là điều chế phi tuyến."
  },
  "10-5": {
    q: "Điều chế băng gốc (Baseband modulation) là gì?",
    opts: [
      "Là kỹ thuật điều chế trong đó tần số sóng mang được dịch lên dải tần cao để truyền đi.",
      "Là kỹ thuật điều chế chỉ thay đổi pha của sóng mang.",
      "Là kỹ thuật điều chế trong đó tín hiệu được truyền trực tiếp ở băng tần thấp quanh tần số 0 Hz, không sử dụng sóng mang cao tần.",
      "Là kỹ thuật điều chế chỉ áp dụng cho tín hiệu tương tự."
    ],
    exp: "Truyền dẫn băng gốc gửi tín hiệu trực tiếp quanh 0 Hz mà không nâng tần lên sóng mang."
  },
  "10-6": {
    q: "Biểu đồ mắt (Eye-diagram) có thể cho ta thông tin về điều gì?",
    opts: [
      "Phương thức điều chế đã được sử dụng.",
      "Sự thay đổi thời gian giữa các tín hiệu.",
      "Tỷ số tín hiệu trên nhiễu (SNR).",
      "Tất cả các đáp án trên."
    ],
    exp: "Biểu đồ mắt cho thấy các mức điều chế, rung pha thời gian (jitter), ISI, biên độ chống nhiễu và SNR."
  },
  "10-7": {
    q: "Trong biểu đồ mắt (Eye-diagram), mắt mở to có ý nghĩa gì?",
    opts: [
      "Biên độ tín hiệu trung bình lớn hơn so với giá trị danh định.",
      "Nhiễu liên ký hiệu (ISI) nhỏ, vùng lấy mẫu rộng và hệ thống ít nhạy với nhiễu.",
      "Thời điểm lấy mẫu bị lệch nhiều so với vị trí tối ưu.",
      "Nhiễu pha chiếm ưu thế trong hệ thống."
    ],
    exp: "Mắt mở to biểu thị ISI nhỏ, biên độ định thời rộng và khả năng chống nhiễu cao."
  },
  "10-8": {
    q: "Đâu là lý do khiến phương pháp điều chế $m$-ASK ít được sử dụng trên thực tế?",
    opts: [
      "Kém chống chịu nhiễu biên độ và suy hao kênh truyền (fading).",
      "Yêu cầu băng thông lớn hơn nhiều so với các phương pháp điều chế khác.",
      "Không thể thực hiện được trong các hệ thống truyền thông số.",
      "Hiệu suất phổ thấp hơn so với $m$-PAM và $m$-QAM hiện đại."
    ],
    exp: "$m$-ASK rất nhạy với nhiễu biên độ/fading và có hiệu suất phổ thấp hơn các sơ đồ hiện đại như $m$-QAM."
  },
  "10-9": {
    q: "Những đặc trưng cơ bản của biểu đồ mắt (Eye-diagram) bao gồm những yếu tố nào?",
    opts: [
      "Méo đỉnh (Peak distortion), phản ánh mức méo biên độ lớn nhất của tín hiệu.",
      "Biên độ chống nhiễu (Noise margin), thể hiện khả năng chống nhiễu tại thời điểm lấy mẫu.",
      "Độ méo điểm qua không (Distortion of zero crossings), phản ánh sai lệch thời gian và jitter.",
      "Độ mở mắt theo phương đứng và phương ngang, liên quan đến ISI và sai lệch thời gian."
    ],
    exp: "Cả bốn đều là các thông số cơ bản đọc trực tiếp từ biểu đồ mắt."
  },
  "10-10": {
    q: "Xét kênh truyền băng gốc có băng thông $B$, sử dụng điều chế 4-PAM và bộ lọc RRC thu/phát với hệ số cuốn $\\alpha$. Tốc độ bit tối đa $R_b$ và hiệu suất phổ $\\eta$ lần lượt là bao nhiêu?",
    opts: [
      "$\\displaystyle R_b = \\frac{2B}{1+\\alpha},\\; \\eta = \\frac{2}{1+\\alpha}\\text{ (bit/s/Hz)}$",
      "$\\displaystyle R_b = \\frac{4B}{1+\\alpha},\\; \\eta = \\frac{4}{1+\\alpha}\\text{ (bit/s/Hz)}$",
      "$R_b = 2B(1+\\alpha),\\; \\eta = 2(1+\\alpha)\\text{ (bit/s/Hz)}$",
      "$\\displaystyle R_b = \\frac{B}{1+\\alpha},\\; \\eta = \\frac{1}{1+\\alpha}\\text{ (bit/s/Hz)}$"
    ],
    exp: "$\\displaystyle R_s = \\frac{2B}{1+\\alpha}$. Với 4-PAM, $k = 2$ bit/ký hiệu, nên $\\displaystyle R_b = 2R_s = \\frac{4B}{1+\\alpha}$ và $\\displaystyle \\eta = \\frac{R_b}{B} = \\frac{4}{1+\\alpha}$."
  },
  "10-11": {
    q: "Trong biểu đồ mắt tại phía thu, độ mở theo phương đứng của 'mắt' phản ánh đặc tính nào?",
    opts: [
      "Mức độ nhạy cảm của hệ thống đối với rung pha thời gian (timing jitter).",
      "Tốc độ chuyển mức và băng thông của hệ thống.",
      "Khả năng chống nhiễu (liên quan trực tiếp đến SNR); mắt càng mở rộng thì tín hiệu càng ít nhạy với nhiễu.",
      "Độ méo tín hiệu tại các điểm qua không."
    ],
    exp: "Độ mở mắt theo phương đứng đo trực tiếp biên độ chống nhiễu / khả năng chống chịu theo SNR."
  },
  "10-12": {
    q: "Khi tăng bậc điều chế $m$ trong $m$-PAM (ví dụ: 2-PAM → 4-PAM → 8-PAM) trên cùng một kênh băng gốc, điều gì sẽ xảy ra?",
    opts: [
      "Cả hiệu suất phổ và độ tin cậy đều tăng.",
      "Hiệu suất phổ giảm, độ tin cậy tăng.",
      "Hiệu suất phổ tăng, nhưng độ tin cậy giảm (xác suất lỗi tăng với cùng tỷ số $E_b / N_0$).",
      "Hiệu suất phổ giảm, độ tin cậy không thay đổi."
    ],
    exp: "Tăng $m$ mang nhiều bit trên mỗi ký hiệu hơn (tăng $\\eta$) nhưng thu hẹp khoảng cách giữa các mức (tăng xác suất lỗi với cùng $E_b / N_0$)."
  },
  "10-13": {
    q: "Đối với điều chế $m$-PAM ($m = 2^k$) sử dụng bộ lọc RRC có hệ số cuốn $\\alpha$, hiệu suất phổ $\\eta$ bằng bao nhiêu?",
    opts: [
      "$\\eta = 2k$",
      "$\\displaystyle \\eta = \\frac{k}{1 + \\alpha}$",
      "$\\displaystyle \\eta = \\frac{2k}{1 + \\alpha}$",
      "$\\displaystyle \\eta = \\frac{k}{2(1 + \\alpha)}$"
    ],
    exp: "Ở băng gốc $\\displaystyle R_s = \\frac{2B}{1 + \\alpha}$ và $R_b = k R_s \\Rightarrow \\displaystyle \\eta = \\frac{R_b}{B} = \\frac{2k}{1 + \\alpha}$."
  },
  "10-14": {
    q: "Cho ba tín hiệu PAM trên $[0, 4]$: $s_1 = +\\frac{1}{2}$ trên $[0, 2)$, $-\\frac{1}{2}$ trên $[2, 4)$; $s_2 = +\\frac{1}{2}$ trên $[0, 4)$; $s_3 = +\\frac{1}{2}$ trên $[0, 1] \\cup [2, 3]$, $-\\frac{1}{2}$ trên $[1, 2] \\cup [3, 4]$. Các phát biểu nào là ĐÚNG?",
    opts: [
      "Tín hiệu $s_1$ có năng lượng $E_{s_1} = 1$.",
      "Các tín hiệu $s_1, s_2, s_3$ trực giao lẫn nhau.",
      "Tín hiệu $s_3$ có năng lượng $E_{s_3} = 1$.",
      "Tín hiệu $s_2$ có năng lượng $E_{s_2} = 1$."
    ],
    exp: "Mỗi tín hiệu có năng lượng $4 \\times (\\frac{1}{2})^2 = 1$, và mọi tích vô hướng từng cặp đều bằng $0$ (trực chuẩn lẫn nhau)."
  },
  "10-15": {
    q: "Cho chùm tín hiệu 4-PAM $M = \\{-3\\alpha, -\\alpha, \\alpha, 3\\alpha\\}$, những kết luận nào sau đây là ĐÚNG?",
    opts: [
      "Gán nhãn Gray hợp lệ là $00 \\leftrightarrow -3\\alpha,\\; 01 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 10 \\leftrightarrow 3\\alpha$.",
      "Xác suất lỗi ký hiệu là $\\displaystyle P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "Xác suất lỗi bit với nhãn ở A là $\\displaystyle P_b(e) \\approx \\frac{3}{8}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "Gán nhãn Gray hợp lệ là $00 \\leftrightarrow -3\\alpha,\\; 10 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 01 \\leftrightarrow 3\\alpha$."
    ],
    exp: "Cả A và D đều là mã Gray hợp lệ (hai ký hiệu liền kề chỉ khác nhau 1 bit). $\\displaystyle P_s = \\frac{3}{4}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$ và $\\displaystyle P_b \\approx \\frac{P_s}{2} = \\frac{3}{8}\\operatorname{erfc}\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$."
  },
  "11-1": {
    q: "Trong các chùm tín hiệu dưới đây, những chùm tín hiệu nào có thể được tạo ra từ phương pháp điều chế $m$-PSK?",
    opts: [
      "$\\{s_k = A e^{j(\\pi/7 + 2\\pi k/8)},\\; k = 0, 1, \\ldots, 7\\}$",
      "$\\{s_k = A e^{j(\\pi/5 + 2\\pi k/16)},\\; k = 0, 1, \\ldots, 15\\}$",
      "$\\{s_k = A_k e^{j(\\pi/6)},\\; k = 0, 1, \\ldots, 7\\}$",
      "$\\{s_{k_1, k_2} = (2k_1 - 1) + j(2k_2 - 1),\\; k_1, k_2 \\in \\{0, 1\\}\\}$"
    ],
    exp: "Đính chính so với PDF: PDF bỏ sót đáp án D! Bốn điểm $\\{1+j, 1-j, -1+j, -1-j\\}$ đều nằm trên đường tròn bán kính $\\sqrt{2}$ và cách đều nhau một góc $\\pi/2$, đây CHÍNH LÀ 4-PSK (QPSK, trùng với 4-QAM)."
  },
  "11-2": {
    q: "Phương pháp BPSK điều chế bao nhiêu bit trên mỗi ký hiệu?",
    opts: [
      "2 bit/ký hiệu.",
      "1 bit/ký hiệu.",
      "8 bit/ký hiệu.",
      "4 bit/ký hiệu."
    ],
    exp: "PSK nhị phân ($m = 2$) mang $\\log_2(2) = 1$ bit trên mỗi ký hiệu."
  },
  "11-3": {
    q: "Các phương pháp điều chế dùng để làm gì?",
    opts: [
      "Truyền tải các tín hiệu khác nhau một cách riêng biệt.",
      "Đảm bảo thông tin có thể được truyền đi trên khoảng cách dài.",
      "Cho phép sử dụng kích thước ăng-ten khả thi.",
      "Giảm băng thông."
    ],
    exp: "Điều chế dịch tín hiệu lên tần số sóng mang thích hợp để truyền đi xa (lưu ý: nói chung nó cũng giúp kích thước ăng-ten khả thi trong thực tế)."
  },
  "11-4": {
    q: "Phương pháp điều chế $m$-PSK thuộc loại điều chế nào?",
    opts: [
      "Điều chế thông cao.",
      "Điều chế dải thông (thông dải / passband).",
      "Điều chế thông thấp.",
      "Điều chế chặn dải."
    ],
    exp: "$m$-PSK điều chế pha của sóng mang cao tần nên là điều chế dải thông (bandpass/passband)."
  },
  "11-5": {
    q: "Phát biểu nào sau đây là chính xác về một cơ sở của không gian tín hiệu trong kỹ thuật truyền thông?",
    opts: [
      "Không gian tín hiệu có thể được xác định đầy đủ bởi một tập hợp con của các tín hiệu cơ sở.",
      "Các tín hiệu cơ sở trực giao nhau và mọi tín hiệu trong không gian đều biểu diễn được dưới dạng tổ hợp tuyến tính của chúng.",
      "Các tín hiệu cơ sở có thể không trực giao miễn là có năng lượng đơn vị.",
      "Không có đáp án nào chính xác."
    ],
    exp: "Một cơ sở trực giao gồm các tín hiệu trực giao nhau và sinh ra toàn bộ không gian tín hiệu."
  },
  "11-6": {
    q: "Những phát biểu nào sau đây là chính xác về một cơ sở trực chuẩn của không gian vector?",
    opts: [
      "Cùng một tập hợp các vector độc lập tuyến tính, nếu sắp xếp theo thứ tự khác thì tạo ra một cơ sở trực chuẩn khác (theo Gram–Schmidt).",
      "Cùng một tập hợp các vector độc lập tuyến tính, nếu sắp xếp theo thứ tự khác thì tạo ra cùng một cơ sở trực chuẩn.",
      "Với mọi cơ sở của không gian vector hữu hạn chiều, tồn tại một tích vô hướng sao cho cơ sở đó là cơ sở trực chuẩn.",
      "Với mọi cơ sở của không gian vector hữu hạn chiều, luôn tồn tại một phép biến đổi tuyến tính biến nó thành cơ sở trực chuẩn."
    ],
    exp: "Đính chính so với PDF: PDF chọn B ('cùng một cơ sở trực chuẩn'). Quá trình Gram–Schmidt phụ thuộc vào thứ tự đầu vào, do đó đổi thứ tự các vector nhìn chung tạo ra một cơ sở trực chuẩn KHÁC (A)."
  },
  "11-7": {
    q: "Trong phương pháp điều chế $m$-PSK, khi $m$ tăng (giữ cố định $E_b / N_0$), xác suất lỗi sẽ thay đổi như thế nào?",
    opts: [
      "Tăng.",
      "Giảm.",
      "Không thay đổi.",
      "Không xác định."
    ],
    exp: "$m$ càng lớn thì các điểm chòm sao trên đường tròn càng gần nhau, làm tăng xác suất lỗi."
  },
  "11-8": {
    q: "Với điều chế 4-PSK, xác suất lỗi ký hiệu xấp xỉ bằng bao nhiêu khi $E_b / N_0 \\to +\\infty$?",
    opts: [
      "$\\displaystyle P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$\\displaystyle P_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    exp: "Với 4-PSK (QPSK), $\\displaystyle P_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ ở vùng SNR cao."
  },
  "11-9": {
    q: "Phát biểu nào mô tả chính xác chùm tín hiệu $m$-PSK trong không gian tín hiệu 2 chiều?",
    opts: [
      "Các điểm tín hiệu nằm trên một đường thẳng và đối xứng qua gốc tọa độ.",
      "Các điểm tín hiệu nằm trên các hình vuông đồng tâm với biên độ khác nhau.",
      "Các điểm tín hiệu nằm cách đều nhau trên một vòng tròn (cùng biên độ, khác pha).",
      "Các điểm tín hiệu có cùng pha nhưng khác biên độ."
    ],
    exp: "Các điểm của $m$-PSK có bán kính (biên độ) không đổi và các góc pha cách đều nhau $2\\pi k / m$."
  },
  "11-10": {
    q: "Khi tăng $m$ trong hệ thống $m$-PSK (ví dụ: 4-PSK → 8-PSK → 16-PSK) mà giữ nguyên năng lượng bit $E_b$, điều gì sẽ xảy ra?",
    opts: [
      "Hiệu suất phổ giảm, xác suất lỗi giảm.",
      "Hiệu suất phổ tăng, nhưng BER tăng (hiệu năng kém đi).",
      "Hiệu suất phổ tăng và BER giảm.",
      "Không thay đổi về hiệu suất hay xác suất lỗi."
    ],
    exp: "$m$ lớn hơn cho nhiều bit/ký hiệu hơn (hiệu suất phổ tốt hơn) nhưng phải đánh đổi bằng BER cao hơn khi giữ cố định $E_b$."
  },
  "11-11": {
    q: "Trong điều kiện lý tưởng (bộ lọc Nyquist, $\\alpha = 0$), hiệu suất phổ $\\eta$ của hệ thống điều chế 4-PSK là bao nhiêu?",
    opts: [
      "1 bps/Hz",
      "2 bps/Hz",
      "4 bps/Hz",
      "0.5 bps/Hz"
    ],
    exp: "Với $m$-PSK dải thông khi $\\alpha = 0$, $\\eta = \\log_2(m) = \\log_2(4) = 2\\text{ bps/Hz}$."
  },
  "11-12": {
    q: "Cho chòm sao $M = \\{s_1(t) = 10\\cos(2\\pi f_0 t),\\; s_2(t) = 10\\cos(2\\pi f_0 t - \\pi)\\}$, hãy chọn các phát biểu ĐÚNG.",
    opts: [
      "Cơ sở trực chuẩn là $\\displaystyle b(t) = \\frac{10}{\\sqrt{50T}} \\cos(2\\pi f_0 t)$.",
      "Năng lượng của tín hiệu $s_1$ là $E_{s_1} = 100T$.",
      "Năng lượng của tín hiệu $s_2$ là $E_{s_2} = 50T$.",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{50T}{2N_0}}\\right)$ khi nhiễu $n \\sim \\mathcal{N}(0, 2N_0)$."
    ],
    exp: "$\\displaystyle E_s = \\int_{0}^{T} 100\\cos^2(2\\pi f_0 t)\\,dt = 50T$, suy ra $b(t) = s_1(t) / \\sqrt{50T}$. Lưu ý: Ở D, nếu dùng đúng theo đề $\\sigma^2 = 2N_0$ thì mẫu số phải là $4N_0$ ($2\\sigma^2 = 4N_0$); đáp án PDF coi D là đúng (có thể gõ nhầm từ $\\mathcal{N}(0, N_0)$)."
  },
  "11-13": {
    q: "Cho điều chế 4-PSK với $s_1 = \\alpha_1 b_1 + \\beta_1 b_2$, $s_2 = -\\alpha_1 b_1 + \\beta_1 b_2$, $s_3 = -\\alpha_1 b_1 - \\beta_1 b_2$, $s_4 = \\alpha_1 b_1 - \\beta_1 b_2$ và nhiễu độc lập $n_{b_1}, n_{b_2} \\sim \\mathcal{N}(0, N_0 / 2)$. Các phát biểu nào là ĐÚNG?",
    opts: [
      "Năng lượng ký hiệu là $E_s = \\alpha_1^2 + \\beta_1^2$.",
      "Năng lượng ký hiệu là $\\displaystyle E_s = \\frac{\\alpha_1^2 + \\beta_1^2}{2}$.",
      "Xác suất lỗi ký hiệu là $\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$.",
      "$\\displaystyle P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$."
    ],
    exp: "$E_s = \\alpha_1^2 + \\beta_1^2$. Lưu ý: Đáp án C là cận trên union bound ở SNR cao; công thức chính xác là $\\displaystyle \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\operatorname{erfc}\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$. Đáp án D bị thiếu số hạng $\\frac{1}{2}\\operatorname{erfc}$ thứ hai."
  },
  "12-1": {
    q: "Theo định lý lấy mẫu Nyquist–Shannon, hiện tượng chồng phổ (aliasing) xảy ra nếu:",
    opts: [
      "Tốc độ lấy mẫu nhỏ hơn hai lần băng thông hệ thống.",
      "Hiện tượng chồng phổ được giải thích bởi một định lý khác, không phải định lý Nyquist–Shannon.",
      "Tốc độ lấy mẫu lớn hơn hoặc bằng hai lần băng thông hệ thống.",
      "Tín hiệu được lấy mẫu thưa."
    ],
    exp: "Hiện tượng chồng phổ (aliasing) xảy ra khi $f_s < 2B$ (dưới tốc độ Nyquist), làm cho các bản sao phổ chồng lấn lên nhau."
  },
  "12-2": {
    q: "Nếu tần số tín hiệu gấp $m$ lần tốc độ truyền dòng bit $R$, thì có bao nhiêu bit được truyền trong một chu kỳ tín hiệu?",
    opts: [
      "$\\displaystyle \\frac{1}{m} R$ (bit)",
      "$\\displaystyle \\frac{1}{mR}$ (bit)",
      "$mR$ (bit)",
      "$\\displaystyle \\frac{1}{m}$ (bit)"
    ],
    exp: "$f = mR \\Rightarrow$ chu kỳ $T = \\frac{1}{mR}$. Số bit truyền trong một chu kỳ $= R \\times T = \\frac{R}{mR} = \\frac{1}{m}$ bit."
  },
  "12-3": {
    q: "[Form Q68] Dạng sóng nào biểu diễn các xung lấy mẫu phẳng đỉnh (flat-top sampling) / lấy mẫu và giữ (sample-and-hold)? (1) Tín hiệu tương tự liên tục $y(t)$; (2) Dạng bậc thang giữ bậc không (zero-order hold); (3) Chuỗi xung lấy mẫu tự nhiên (đỉnh cong); (4) Chuỗi xung lấy mẫu phẳng đỉnh (đỉnh nằm ngang).",
    opts: [
      "(2)",
      "(4)",
      "(2) và (4)"
    ],
    exp: "Ghi chú Google Form: Phần dẫn của câu hỏi gốc bị cắt trong ảnh Google Form. Dạng sóng (4) là lấy mẫu PAM phẳng đỉnh tiêu chuẩn, trong khi (2) là dạng bậc thang lấy mẫu và giữ (giữ bậc không)."
  },
  "12-4": {
    q: "Cho hai biến ngẫu nhiên Gauss độc lập $X_1 \\sim \\mathcal{N}(\\mu_1, \\sigma_1^2)$ và $X_2 \\sim \\mathcal{N}(\\mu_2, \\sigma_2^2)$, phân phối của $X = X_1 + X_2$ là gì?",
    opts: [
      "Phân phối Gauss với phương sai $\\sigma^2 = \\max(\\sigma_1^2, \\sigma_2^2)$",
      "Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$",
      "Không phải phân phối Gauss với phương sai $\\sigma^2 = \\min(\\sigma_1^2, \\sigma_2^2)$",
      "Phân phối Gauss với phương sai $\\sigma^2 = \\min(\\sigma_1^2, \\sigma_2^2)$"
    ],
    exp: "Tổng của hai biến ngẫu nhiên Gauss độc lập là một biến ngẫu nhiên Gauss có phương sai bằng tổng các phương sai thành phần: $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$."
  },
  "12-5": {
    q: "Số bit được truyền trong một giây được gọi là:",
    opts: [
      "Tốc độ mã hóa",
      "Tốc độ điều chế",
      "Tốc độ truyền dữ liệu",
      "Không có đáp án nào ở trên"
    ],
    exp: "Tốc độ truyền dữ liệu (tốc độ bit, bps) đo số bit được truyền mỗi giây."
  },
  "12-6": {
    q: "Quá trình ergodic là gì?",
    opts: [
      "Tất cả các phương án trên",
      "Tính chất theo thời gian và tính chất thống kê là tương tự nhau",
      "Tính chất theo thời gian có thể được nghiên cứu từ tính chất thống kê",
      "Tính chất thống kê có thể được nghiên cứu từ tính chất theo thời gian"
    ],
    exp: "Đối với một quá trình ngẫu nhiên ergodic, trung bình theo thời gian bằng trung bình thống kê (tập hợp), nên có thể suy ra cái này từ cái kia."
  },
  "12-7": {
    q: "Dựa vào đồ thị BER theo $E_b / N_0$ (dB) so sánh BPSK/QPSK, 8-PSK và 16-PSK, phát biểu nào là ĐÚNG?",
    opts: [
      "16-PSK có hiệu năng BER kém nhất.",
      "BPSK và QPSK có cùng hiệu năng BER (và tốt nhất).",
      "QPSK có tốc độ truyền dữ liệu gấp đôi BPSK (với cùng tốc độ ký hiệu/băng thông).",
      "Tất cả các phương án trên"
    ],
    exp: "BPSK và QPSK có cùng đường cong BER theo $E_b / N_0$ (QPSK truyền 2 bit/ký hiệu), trong khi $m$-PSK bậc cao hơn (8-PSK, 16-PSK) có hiệu năng suy giảm dần."
  },
  "12-8": {
    q: "Hai giá trị nhị phân được biểu diễn bởi hai tần số sóng mang khác nhau trong phương pháp điều chế:",
    opts: [
      "PSK",
      "ASK",
      "FSK",
      "Không có đáp án nào ở trên"
    ],
    exp: "Khóa dịch tần (FSK) mã hóa bit 0 và 1 nhị phân bằng các tần số sóng mang khác nhau."
  },
  "12-9": {
    q: "Biểu đồ mắt (eye diagram) cung cấp thông tin về:",
    opts: [
      "Tỷ số tín hiệu trên nhiễu (SNR)",
      "Phương pháp điều chế thông tin",
      "Tất cả các phương án trên",
      "Rung pha đồng hồ (sự biến thiên thời gian giữa các tín hiệu)"
    ],
    exp: "Đáp án đã đính chính/tốt nhất: Biểu đồ mắt cho biết trực tiếp biên độ dự trữ nhiễu, nhiễu liên ký hiệu (ISI), thời điểm lấy mẫu tối ưu và rung pha đồng hồ — nó KHÔNG xác định duy nhất phương pháp điều chế."
  },
  "12-10": {
    q: "Ví dụ về bộ lọc thỏa mãn tiêu chí Nyquist không có ISI:",
    opts: [
      "Cả bộ lọc cosin nâng và căn cosin nâng",
      "Bộ lọc cosin nâng (RC)",
      "Bộ lọc căn cosin nâng (RRC)",
      "Bộ lọc cosin"
    ],
    exp: "Lưu ý: Nói chặt chẽ, bộ lọc cosin nâng (RC) thỏa mãn tiêu chí Nyquist không có ISI. Một bộ lọc căn cosin nâng (RRC) đơn lẻ thì KHÔNG — chỉ cặp bộ lọc RRC phối hợp ở máy phát và máy thu (TX+RX) mới tạo ra đáp ứng tổng thể là RC."
  },
  "12-11": {
    q: "Phương pháp điều chế nào có biên độ sóng mang không đổi với tần số cao ở mức logic 1 và tần số thấp ở mức logic 0?",
    opts: [
      "FSK",
      "PSK",
      "ASK",
      "RZ"
    ],
    exp: "Chuyển đổi tần số sóng mang giữa tần số cao (1) và tần số thấp (0) với biên độ không đổi là FSK nhị phân (Binary FSK)."
  },
  "12-12": {
    q: "Biểu thức nào sau đây là tiêu chí Nyquist thỏa mãn không có ISI trong miền tần số?",
    opts: [
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{2n}{T}\\right) = T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{T}\\right) = 0.5T$",
      "$\\displaystyle \\sum_{n} X\\left(f - \\frac{n}{2T}\\right) = T$"
    ],
    exp: "Tổng các phổ gập dịch đi các bội của $1/T$ phải bằng hằng số $T$ để không xảy ra ISI tại các thời điểm ký hiệu $kT$."
  },
  "12-13": {
    q: "Đối với một hệ thống truyền thông kỹ thuật số với tốc độ bit $M\\text{ kbps}$ và điều chế 8-PSK, băng thông thông dải tối thiểu (Nyquist) là:",
    opts: [
      "$2M\\text{ kHz}$",
      "$M/3\\text{ kHz}$",
      "$M/2\\text{ kHz}$",
      "$M\\text{ kHz}$"
    ],
    exp: "8-PSK mang $\\log_2(8) = 3$ bit/ký hiệu $\\Rightarrow$ tốc độ ký hiệu $R_s = M/3\\text{ kbaud} \\Rightarrow$ băng thông thông dải tối thiểu $B = R_s = M/3\\text{ kHz}$."
  },
  "12-14": {
    q: "Điều kiện nào cần thỏa mãn để có một hệ thống truyền thông kỹ thuật số tốt?",
    opts: [
      "Tất cả các phương án đều đúng",
      "Độ tin cậy cao",
      "Công suất truyền thấp",
      "Tốc độ truyền cao"
    ],
    exp: "Một hệ thống truyền thông kỹ thuật số tốt cần cân bằng giữa tốc độ dữ liệu cao, BER thấp (độ tin cậy cao) và công suất phát thấp."
  },
  "12-15": {
    q: "Nguyên nhân nào làm cho tín hiệu thu được khác với tín hiệu phát đi (chọn đáp án đúng nhất)?",
    opts: [
      "Sự xuất hiện của các hiện tượng can nhiễu nhân tạo",
      "Sự xuất hiện của các hiện tượng can nhiễu tự nhiên",
      "Sự xuất hiện của nhiễu",
      "Sự xuất hiện của nhiễu và các nguồn can nhiễu"
    ],
    exp: "Cả nhiễu ngẫu nhiên (ví dụ: nhiễu nhiệt) và can nhiễu (tự nhiên và nhân tạo) đều làm méo tín hiệu thu được."
  },
  "12-16": {
    q: "Mục đích của biểu đồ mắt (eye diagram) là gì?",
    opts: [
      "Không có đáp án nào ở trên",
      "Để xác định thời điểm lấy mẫu tối ưu tại đầu ra của bộ lọc phối hợp (matched filter)",
      "Để xác định tốc độ lấy mẫu tại đầu ra của bộ lọc phối hợp (matched filter)",
      "Để xác định thời gian truyền tín hiệu"
    ],
    exp: "Độ mở dọc lớn nhất của mắt cho biết thời điểm lấy mẫu tối ưu với biên độ dự trữ nhiễu tốt nhất và ISI nhỏ nhất."
  },
  "12-17": {
    q: "Điều chế 2-PSK (BPSK) là gì?",
    opts: [
      "Dữ liệu nhị phân được biểu diễn bằng 2 giá trị thay đổi của góc pha của một tín hiệu cosin",
      "Dữ liệu nhị phân được biểu diễn bằng 2 giá trị thay đổi của góc pha",
      "Dữ liệu nhị phân được biểu diễn bằng 2 giá trị thay đổi của tần số",
      "Không có đáp án nào ở trên"
    ],
    exp: "BPSK mã hóa bit 0/1 nhị phân bằng hai giá trị pha ($0$ và $\\pi$) của sóng mang hình sin/cosin."
  },
  "12-18": {
    q: "Tính công suất trung bình của tín hiệu răng cưa tuần hoàn $g(t) = t$ với $-1 < t < 1$ (chu kỳ $T = 2$).",
    opts: [
      "$1/6$",
      "$1/3$",
      "$1/\\sqrt{3}$",
      "$1$"
    ],
    exp: "$\\displaystyle P = \\frac{1}{T} \\int_{-1}^{1} t^2\\,dt = \\frac{1}{2} \\left[\\frac{t^3}{3}\\right]_{-1}^{1} = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$."
  },
  "12-19": {
    q: "AWGN là viết tắt của cụm từ nào?",
    opts: [
      "Add White Gauss Noise",
      "Additive White Gauss Noise",
      "Additive White Gaussian Noise",
      "Additional White Gaussian Noise"
    ],
    exp: "AWGN = Additive White Gaussian Noise (nhiễu trắng Gauss cộng)."
  },
  "12-20": {
    q: "Nếu tín hiệu nhận được liên tục tuân theo phân phối chuẩn (Gauss), thì hình chiếu rời rạc của nó lên một vectơ cơ sở sẽ tuân theo:",
    opts: [
      "Phân phối đều",
      "Phân phối mũ",
      "Phân phối chuẩn (Gauss)",
      "Không có đáp án đúng"
    ],
    exp: "Phép chiếu tuyến tính (tích vô hướng/tích phân) của một quá trình Gauss tạo ra một biến ngẫu nhiên Gauss."
  },
  "12-21": {
    q: "Một cặp bộ lọc căn cosin nâng (RRC) ở máy phát và máy thu (TX + RX) có thể:",
    opts: [
      "Giảm/triệt tiêu nhiễu liên ký hiệu (ISI) trong tín hiệu thu được",
      "Tăng thành phần tần số thấp của tín hiệu mong muốn",
      "Giảm thiểu mọi nhiễu tần số từ tín hiệu thu được",
      "Không có đáp án nào ở trên"
    ],
    exp: "Cặp bộ lọc RRC ở máy phát và máy thu tạo thành bộ lọc cosin nâng (RC) thỏa mãn tiêu chí Nyquist không có ISI đồng thời đóng vai trò là bộ lọc phối hợp (matched filter)."
  },
  "12-22": {
    q: "Thuật toán Gram–Schmidt được dùng để làm gì?",
    opts: [
      "Để xây dựng một cơ sở trực giao cho chòm sao tín hiệu",
      "Để xây dựng một cơ sở trực chuẩn cho chòm sao tín hiệu",
      "Để xây dựng các biểu diễn tổ hợp tuyến tính của các tín hiệu trong chòm sao",
      "Không có đáp án nào ở trên"
    ],
    exp: "Thuật toán Gram–Schmidt trực giao hóa VÀ chuẩn hóa một tập tín hiệu thành một cơ sở trực chuẩn có số chiều tối thiểu (năng lượng đơn vị)."
  },
  "12-23": {
    q: "ASK ít được sử dụng trong modem vì:",
    opts: [
      "Nó rất nhạy với nhiễu",
      "Nó chỉ quan tâm đến biên độ",
      "Nó chỉ chuyển đổi giữa trạng thái BẬT (ON) và TẮT (OFF)",
      "Không có đáp án nào ở trên"
    ],
    exp: "Nhiễu và pha-đinh cộng trực tiếp vào biên độ tín hiệu, khiến ASK rất dễ bị lỗi."
  },
  "12-24": {
    q: "Đối với một xác suất lỗi nhất định, điều chế trực giao nhị phân 2-FSK đòi hỏi công suất/$E_b$ lớn hơn 2-PSK bao nhiêu LẦN?",
    opts: [
      "1 lần",
      "0 lần",
      "2 lần",
      "3 lần"
    ],
    exp: "2-FSK kém hơn 2-PSK (đối cực) $3\\text{ dB}$; mức $3\\text{ dB}$ theo tỷ số công suất tuyến tính là $10^{3/10} \\approx 2$ lần."
  },
  "12-25": {
    q: "Để giảm thiểu nhiễu nhiệt, nhiệt độ hoạt động của bộ thu lý tưởng nên:",
    opts: [
      "Không ảnh hưởng đến khả năng thu nhận",
      "Thấp",
      "Cao",
      "Không có đáp án đúng"
    ],
    exp: "Công suất nhiễu nhiệt $N = kTB$ tỷ lệ với nhiệt độ tuyệt đối $T$, do đó nhiệt độ càng thấp thì nhiễu càng giảm."
  },
  "12-26": {
    q: "Trong học phần này, nhiễu được giả định có những tính chất nào?",
    opts: [
      "Trắng, cộng, Gauss và ergodic",
      "Trắng, cộng, Gauss",
      "Trắng, cộng, Gauss và nhân tạo",
      "Trắng, cộng"
    ],
    exp: "Trong mô hình của học phần, nhiễu kênh được mô hình hóa là nhiễu cộng, trắng, Gauss và ergodic (nhiễu trắng Gauss dừng có tính ergodic về giá trị trung bình/tự tương quan)."
  },
  "12-27": {
    q: "ASK là kết quả của việc kết hợp khóa dịch (shift keying) với:",
    opts: [
      "Điều chế tương tự",
      "Điều chế biên độ",
      "Điều chế số",
      "Không có đáp án nào ở trên"
    ],
    exp: "Khóa dịch biên độ (ASK) là dạng số của điều chế biên độ."
  },
  "12-28": {
    q: "Quy trình xác định các bit thu được tại bộ thu là gì?",
    opts: [
      "Sử dụng vùng Voronoi và hợp lý cực đại (Maximum Likelihood), kết hợp với ánh xạ ngược",
      "Chiếu tín hiệu thu được lên cơ sở trực chuẩn, xác định vectơ chòm sao 'gần nhất' và áp dụng ánh xạ ngược để khôi phục các bit",
      "Không có đáp án nào ở trên",
      "Sử dụng tiêu chí hợp lý cực đại (Maximum Likelihood)"
    ],
    exp: "Bộ thu AWGN tối ưu chiếu $r(t)$ lên cơ sở trực chuẩn, chọn điểm tín hiệu gần nhất (khoảng cách Euclid nhỏ nhất / ML) và áp dụng ánh xạ ngược để lấy lại các bit."
  },
  "12-29": {
    q: "Đối với một hệ thống truyền thông kỹ thuật số với tốc độ bit $M\\text{ kbps}$, điều chế 16-PAM và bộ lọc RRC với hệ số roll-off $\\alpha$, băng thông băng gốc của hệ thống là:",
    opts: [
      "$\\displaystyle \\frac{M(1 + \\alpha)}{8}\\text{ kHz}$",
      "$\\displaystyle \\frac{M(1 + \\alpha)}{2}\\text{ kHz}$",
      "$M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{2M(1 + \\alpha)}{3}\\text{ kHz}$"
    ],
    exp: "16-PAM có $k = 4$ bit/ký hiệu $\\Rightarrow R_s = M/4\\text{ kbaud}$. Băng thông băng gốc RRC $\\displaystyle B = \\frac{R_s(1 + \\alpha)}{2} = \\frac{M(1 + \\alpha)}{8}\\text{ kHz}$."
  },
  "12-30": {
    q: "Phát biểu nào là ĐÚNG về một tín hiệu năng lượng điển hình $g(t)$?",
    opts: [
      "Tín hiệu năng lượng luôn là hàm không liên tục",
      "Tín hiệu năng lượng có biên độ tiến về $0$ khi $t \\to \\pm\\infty$",
      "Tín hiệu năng lượng có biên độ không bị chặn khi $t \\to \\infty$",
      "Không có đáp án nào ở trên"
    ],
    exp: "Để $\\displaystyle \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt < \\infty$ hội tụ, các tín hiệu năng lượng thông thường suy giảm về $0$ khi $|t| \\to \\infty$."
  },
  "12-31": {
    q: "Băng thông của một tín hiệu là gì?",
    opts: [
      "Dải tần số được cơ quan quản lý tần số cấp phép cho kênh truyền",
      "Tốc độ truyền dữ liệu của nguồn thông tin",
      "Dải tần số nơi tập trung phần lớn năng lượng của tín hiệu",
      "Tốc độ truyền cực đại của kênh"
    ],
    exp: "Băng thông tín hiệu là khoảng tần số chứa phần lớn/chủ yếu năng lượng hoặc công suất của tín hiệu."
  },
  "12-32": {
    q: "Rung pha thời gian (time jitter) là:",
    opts: [
      "Độ lệch về vị trí/thời điểm của các xung",
      "Sự thay đổi tần số",
      "Sự thay đổi biên độ",
      "Tất cả các phương án trên"
    ],
    exp: "Rung pha thời gian (time jitter) là độ lệch ngẫu nhiên về thời điểm của xung/ký hiệu (điểm cắt không) so với các thời điểm tuần hoàn lý tưởng."
  },
  "12-33": {
    q: "BPSK điều chế bao nhiêu bit trên mỗi ký hiệu?",
    opts: [
      "1 bit/ký hiệu",
      "4 bit/ký hiệu",
      "2 bit/ký hiệu",
      "Không có đáp án nào ở trên"
    ],
    exp: "BPSK có 2 điểm trên chòm sao $\\Rightarrow \\log_2(2) = 1$ bit/ký hiệu."
  },
  "12-34": {
    q: "Phát biểu nào là ĐÚNG về điều chế tuyến tính (Linear modulation)?",
    opts: [
      "Cả hai: dịch phổ tín hiệu lên tần số sóng mang và đặt tâm băng thông băng gốc quanh $f_0$ và $-f_0$",
      "Chỉ: băng thông của tín hiệu băng gốc có tâm quanh $f_0$ và $-f_0$",
      "Chỉ: dịch phổ tín hiệu lên tần số sóng mang tương ứng",
      "Không có đáp án nào ở trên"
    ],
    exp: "Điều chế tuyến tính thông dải dịch phổ tín hiệu băng gốc để có tâm đối xứng quanh $+f_0$ và $-f_0$."
  },
  "12-35": {
    q: "Phát biểu nào là ĐÚNG về bộ lọc phối hợp (matched filter)?",
    opts: [
      "Nó đo độ tương quan giữa tín hiệu thu được và đáp ứng xung của chính nó",
      "Đặc tính của nó được phối hợp với dạng xung đầu vào",
      "Đáp ứng xung của nó phụ thuộc vào hình dạng của tín hiệu phát đi",
      "Tất cả các phương án trên"
    ],
    exp: "$h(t) = s(T - t)$ phối hợp với dạng tín hiệu và cực đại hóa SNR đầu ra bằng cách tính tương quan với $s(t)$ tại $t = T$."
  },
  "12-36": {
    q: "Đối với một xác suất lỗi nhất định, 2-FSK kém hơn 2-PSK một lượng là:",
    opts: [
      "1 dB",
      "3 dB",
      "2 dB",
      "0 dB"
    ],
    exp: "FSK nhị phân trực giao yêu cầu $E_b / N_0$ cao hơn BPSK đối cực $3\\text{ dB}$ để đạt cùng BER."
  },
  "12-37": {
    q: "Lực lượng (kích thước $m$) của một chòm sao tín hiệu cho ta biết:",
    opts: [
      "Số bit trên mỗi ký hiệu trong ánh xạ một-một sử dụng không gian Hamming ($k = \\log_2 m$)",
      "Độ dài của chuỗi bit nhị phân và không gian Hamming",
      "Sơ đồ điều chế",
      "Tất cả các phương án trên"
    ],
    exp: "Với $m$ tín hiệu trên chòm sao, mỗi ký hiệu mang $k = \\log_2(m)$ bit; riêng kích thước chòm sao không xác định duy nhất sơ đồ điều chế."
  },
  "12-38": {
    q: "Đối tượng nào sau đây được coi là một bản tin số (lưu trữ/biểu diễn dưới dạng số)?",
    opts: [
      "Tệp nhạc (tệp âm thanh số)",
      "Bản ghi băng video tương tự",
      "Số đo của nhiệt kế phòng",
      "Bản ghi âm thanh tương tự"
    ],
    exp: "Tệp nhạc số bao gồm các chữ số nhị phân rời rạc; số đo nhiệt kế liên tục và các bản ghi tương tự là tín hiệu tương tự."
  },
  "12-39": {
    q: "Với tốc độ lấy mẫu $f_s = 2{,}000\\text{ mẫu/s}$, chu kỳ lấy mẫu Nyquist $T_s$ là bao nhiêu?",
    opts: [
      "0.4 ms",
      "0.2 ms",
      "0.5 ms",
      "0.3 ms"
    ],
    exp: "$\\displaystyle T_s = \\frac{1}{f_s} = \\frac{1}{2000} = 0.0005\\text{ s} = 0.5\\text{ ms}$."
  },
  "12-40": {
    q: "BER là viết tắt của cụm từ nào?",
    opts: [
      "Bit Error Rate",
      "Bit Evaluation Rate",
      "Bit Error Relay",
      "Bit Efficient Rate"
    ],
    exp: "BER = Bit Error Rate (tỷ lệ lỗi bit — xác suất hoặc tỷ lệ bit thu được bị giải mã sai)."
  },
  "12-41": {
    q: "Hiện tượng phần đuôi của một ký hiệu chồng lấn sang khoảng thời gian của ký hiệu liền kề được gọi là:",
    opts: [
      "Nhiễu liên sóng",
      "Nhiễu liên ký hiệu (ISI)",
      "Nhiễu liên sóng mang",
      "Nhiễu liên bit"
    ],
    exp: "Phần đuôi xung tràn sang các chu kỳ ký hiệu lân cận gây ra nhiễu liên ký hiệu (Inter-Symbol Interference — ISI)."
  },
  "12-42": {
    q: "Trong phương thức điều chế $m$-PSK, xác suất lỗi tăng lên khi $m$ tăng vì:",
    opts: [
      "Bộ phát hiện hợp lý cực đại (maximum likelihood) không hoạt động tốt",
      "Nhiễu nhiệt tăng",
      "Đối với năng lượng hữu hạn, các vùng Voronoi thu hẹp (các ký hiệu nằm gần nhau hơn)",
      "Không có đáp án đúng"
    ],
    exp: "Càng nhiều điểm được xếp trên cùng một đường tròn năng lượng không đổi thì khoảng cách Euclid tối thiểu càng giảm và các vùng Voronoi càng thu hẹp."
  },
  "12-43": {
    q: "Cơ sở trực chuẩn của 8-PSK có bao nhiêu vectơ cơ sở?",
    opts: [
      "4",
      "3",
      "2",
      "1"
    ],
    exp: "Mọi chòm sao $m$-PSK với $m \\geq 3$ đều nằm trên một đường tròn trong không gian tín hiệu 2 chiều (sóng mang $\\cos$ và $\\sin$), do đó có $N = 2$ vectơ cơ sở."
  },
  "12-44": {
    q: "Tốc độ ký hiệu (baud rate) biểu thị:",
    opts: [
      "Tốc độ thu ký hiệu tối đa",
      "Tốc độ truyền ký hiệu (số ký hiệu mỗi giây)",
      "Băng thông tối đa được cấp cho hệ thống",
      "Giá trị ISI tối đa cho phép"
    ],
    exp: "Tốc độ ký hiệu $R_s = 1/T$ đo số lượng ký hiệu được truyền trong một giây."
  },
  "12-45": {
    q: "Quá trình ánh xạ các mẫu tương tự có biên độ liên tục thành các mức rời rạc hữu hạn được gọi là:",
    opts: [
      "Rời rạc hóa",
      "Lượng tử hóa",
      "Số hóa",
      "Điều chế"
    ],
    exp: "Lấy mẫu làm rời rạc hóa thời gian; lượng tử hóa ánh xạ biên độ mẫu liên tục vào một tập hữu hạn các mức rời rạc."
  },
  "12-46": {
    q: "Tại sao chúng ta biểu diễn tín hiệu bằng cơ sở trực chuẩn?",
    opts: [
      "Để truyền chuỗi bit hiệu quả hơn",
      "Để chuyển việc xác định các bit đã truyền thành việc tìm vectơ tương ứng trong không gian tọa độ",
      "Để chuyển việc xác định các bit đã truyền thành việc vẽ dạng sóng tín hiệu",
      "Để thu nhận chuỗi bit dễ dàng hơn"
    ],
    exp: "Cơ sở trực chuẩn chuyển bài toán phát hiện dạng sóng thành hình học Euclid đơn giản (tìm vectơ gần nhất) đồng thời bảo toàn năng lượng và tích vô hướng."
  },
  "12-47": {
    q: "So với bộ lọc thông thấp lý tưởng (ideal low-pass filter), hệ thống sử dụng bộ lọc cosin nâng / căn cosin nâng (RC / RRC):",
    opts: [
      "Tăng băng thông hệ thống với hệ số $(1 + \\alpha)$",
      "Giảm băng thông hệ thống với hệ số $(1 + \\alpha)$",
      "Giữ nguyên băng thông hệ thống",
      "Giảm băng thông hệ thống với hệ số $\\alpha$"
    ],
    exp: "Hệ số băng thông dư $\\alpha$ mở rộng băng thông Nyquist tối thiểu thêm một hệ số $(1 + \\alpha)$."
  },
  "12-48": {
    q: "Trong mô hình truyền thông $u_T \\to s(t) \\to r(t) = s(t) + n(t)$, phát biểu nào sau đây là đúng?",
    opts: [
      "Khôi phục $s(t)$ từ $r(t)$ là quá trình không tổn hao (không lỗi)",
      "Khôi phục $u_T$ từ $s(t)$ là quá trình có tổn hao",
      "Khôi phục $s(t)$ từ $r(t)$ là quá trình có tổn hao (có thể xảy ra lỗi)",
      "Không có đáp án đúng"
    ],
    exp: "Do nhiễu ngẫu nhiên $n(t)$ cộng vào $r(t)$, việc ước lượng $s(t)$ từ $r(t)$ về bản chất là không hoàn hảo (có thể xảy ra lỗi)."
  },
  "12-49": {
    q: "Cho hai biến ngẫu nhiên độc lập $X_1 \\sim \\mathcal{N}(0, \\sigma_1^2)$ và $X_2 \\sim \\mathcal{N}(0, \\sigma_2^2)$, phân phối của $X = X_1 \\cdot X_2$ là gì?",
    opts: [
      "Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\cdot \\sigma_2^2$",
      "Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\cdot \\sigma_2^2$",
      "Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$",
      "Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$"
    ],
    exp: "Tích của hai biến ngẫu nhiên Gauss độc lập có trung bình 0 KHÔNG phải là phân phối Gauss, và $\\operatorname{Var}(X_1 X_2) = E[X_1^2] E[X_2^2] = \\sigma_1^2 \\sigma_2^2$."
  },
  "12-50": {
    q: "Phát biểu nào sau đây về BPSK là ĐÚNG?",
    opts: [
      "Nó có thể bao gồm cả điều chế khóa dịch pha và điều chế khóa dịch tần",
      "Nó là một điều chế biên độ xung điển hình",
      "Nó là một điều chế khóa dịch pha điển hình",
      "Không có đáp án đúng"
    ],
    exp: "BPSK (Binary Phase Shift Keying) là phương pháp điều chế khóa dịch pha nền tảng."
  },
  "12-51": {
    q: "Tính chất \"trắng\" (white) của nhiễu AWGN là gì?",
    opts: [
      "Không có đáp án đúng",
      "Mật độ phổ công suất (PSD) của nhiễu đồng đều ở tần số cao và thay đổi ở tần số thấp",
      "Mật độ phổ công suất (PSD) của nhiễu không đổi (đồng đều) trên mọi tần số",
      "Mật độ phổ công suất (PSD) của nhiễu đồng đều ở tần số thấp và thay đổi ở tần số cao"
    ],
    exp: "Giống như ánh sáng trắng chứa công suất bằng nhau ở mọi bước sóng, nhiễu trắng có $\\text{PSD} = N_0 / 2$ phẳng trên mọi tần số."
  },
  "12-52": {
    q: "SNR là viết tắt của:",
    opts: [
      "Serial-to-notch ratio (Tỷ số nối tiếp trên khía)",
      "Signal-to-noise ratio (Tỷ số tín hiệu trên nhiễu)",
      "Serial-to-noise ratio (Tỷ số nối tiếp trên nhiễu)"
    ],
    exp: "SNR = Signal-to-Noise Ratio (Tỷ số tín hiệu trên nhiễu, $P_{\\text{signal}} / P_{\\text{noise}}$)."
  },
  "12-53": {
    q: "Đối với một hệ thống truyền thông kỹ thuật số với tốc độ bit $M\\text{ kbps}$ và mức điều chế 8-PAM, phương án băng thông hệ thống trong biểu mẫu là:",
    opts: [
      "$2M\\text{ kHz}$",
      "$M/2\\text{ kHz}$",
      "$M/3\\text{ kHz}$",
      "$M\\text{ kHz}$"
    ],
    exp: "Ghi chú đề thi: 8-PAM có 3 bit/ký tự $\\Rightarrow R_s = M/3\\text{ kbaud}$. Biểu mẫu chọn $M/3\\text{ kHz}$ (băng thông Nyquist lý tưởng băng gốc chặt chẽ là $R_s/2 = M/6\\text{ kHz}$; $M/3\\text{ kHz}$ bằng tốc độ ký tự / bề rộng băng thông dải thông hai phía)."
  },
  "12-54": {
    q: "Điều chế tín hiệu băng gốc (baseband) có tần số sóng mang (bộ dao động) là:",
    opts: [
      "$f_0 = 0\\text{ Hz}$",
      "$f_0 \\neq 0\\text{ Hz}$",
      "$f_0 = 10\\text{ Hz}$",
      "$f_0 = 50\\text{ Hz}$"
    ],
    exp: "Truyền dẫn băng gốc có phổ tập trung quanh thành phần một chiều DC ($f_0 = 0\\text{ Hz}$), không dịch tần sóng mang."
  },
  "12-55": {
    q: "Tại sao xảy ra nhiễu liên ký hiệu (ISI)?",
    opts: [
      "Do lọc / giới hạn băng thông tín hiệu cho phù hợp với kênh truyền",
      "Do tần số quá cao",
      "Do biên độ tín hiệu quá lớn",
      "Do truyền dữ liệu quá nhanh"
    ],
    exp: "Việc giới hạn băng thông (lọc) một xung làm nó trải rộng theo thời gian, khiến phần đuôi của các ký tự liền kề chồng lấn lên nhau (ISI)."
  },
  "12-56": {
    q: "Tín hiệu mũ phức $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ là:",
    opts: [
      "Tín hiệu năng lượng với năng lượng $0.5A^2$",
      "Tín hiệu công suất với công suất $A^2$",
      "Không phải là tín hiệu công suất do nó không tuần hoàn",
      "Tín hiệu năng lượng với năng lượng $A^2$"
    ],
    exp: "$|x(t)|^2 = A^2$ không đổi với mọi $t \\Rightarrow$ năng lượng vô hạn và công suất trung bình hữu hạn $P = A^2$."
  },
  "12-57": {
    q: "Một kênh nhiễu trắng có mật độ phổ công suất (PSD) một phía là $2.5 \\times 10^{-3}\\text{ W/Hz}$ và băng thông $B = 4\\text{ kHz}$. Công suất nhiễu là bao nhiêu?",
    opts: [
      "10 W",
      "5 W",
      "10 mW",
      "5 mW"
    ],
    exp: "$N = N_0 \\cdot B = (2.5 \\times 10^{-3}) \\times 4000 = 10\\text{ W}$."
  },
  "12-58": {
    q: "Hiện tượng nào sau đây mô tả aliasing?",
    opts: [
      "Chồng đỉnh",
      "Chồng biên độ",
      "Chồng phổ",
      "Chồng pha"
    ],
    exp: "Lấy mẫu dưới tốc độ Nyquist khiến các bản sao phổ dịch chuyển bị chồng lấn lên nhau — hiện tượng chồng phổ (spectral overlap)."
  },
  "12-59": {
    q: "Cho tín hiệu $s(t) = A$ trên $[0, 1]$ và $[2, 4]$ (bằng $0$ ở nơi khác) với nhiễu AWGN có $\\text{PSD} = N_0/2\\text{ [W/Hz]}$, tỷ số SNR cực đại tại đầu ra bộ lọc phối hợp (matched filter) là bao nhiêu?",
    opts: [
      "$\\displaystyle \\frac{6A^2}{N_0}$",
      "$\\displaystyle \\frac{2A^2}{N_0}$",
      "$\\displaystyle \\frac{4A^2}{N_0}$",
      "$\\displaystyle \\frac{A^2}{N_0}$"
    ],
    exp: "Năng lượng $E_s = A^2(1 + 2) = 3A^2$. SNR cực đại của bộ lọc phối hợp là $\\displaystyle \\text{SNR} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0}$."
  },
  "12-60": {
    q: "Điều chế được sử dụng để:",
    opts: [
      "Giảm băng thông",
      "Phân tách các đường truyền khác nhau",
      "Cho phép sử dụng ăng-ten có kích thước thực tế",
      "Đảm bảo thông tin có thể truyền đi khoảng cách xa"
    ],
    exp: "Việc dịch tín hiệu băng gốc lên tần số sóng mang cao làm giảm mạnh bước sóng, giúp ăng-ten có kích thước thực tế bức xạ hiệu quả (đồng thời cho phép ghép kênh phân chia theo tần số FDM và truyền cự ly xa)."
  },
  "12-61": {
    q: "Nhược điểm của truyền thông số là gì?",
    opts: [
      "Chi phí thấp hơn",
      "Phức tạp hơn",
      "Cần nhiều băng thông hơn",
      "Cần nhiều băng thông hơn VÀ phức tạp hơn"
    ],
    exp: "Hệ thống số đánh đổi băng thông lớn hơn cùng độ phức tạp phần cứng/xử lý cao hơn để lấy khả năng kháng nhiễu và tính linh hoạt."
  },
  "12-62": {
    q: "Trong $m$-PSK, khi bậc điều chế $m$ tăng lên (với $E_b / N_0$ cố định), xác suất lỗi sẽ:",
    opts: [
      "Tăng hoặc giảm",
      "Giảm",
      "Tăng",
      "Không có đáp án đúng"
    ],
    exp: "Giá trị $m$ càng lớn thì các điểm trên chòm sao càng nằm sát nhau trên đường tròn, làm tăng xác suất lỗi ký tự/bit."
  },
  "12-63": {
    q: "Ưu điểm chính của truyền thông số so với truyền thông tương tự là gì (chọn đáp án đúng nhất)?",
    opts: [
      "Khả năng kháng nhiễu và hỗ trợ các kỹ thuật xử lý tín hiệu nâng cao",
      "Chi phí và độ phức tạp thấp hơn",
      "Khả năng kháng nhiễu và cải thiện độ trung thực của bản tin gốc vượt hơn cả nguồn",
      "Chỉ có khả năng kháng nhiễu và tăng tính bảo mật thông tin"
    ],
    exp: "Truyền thông số chống lại nhiễu tích lũy nhờ tái tạo tín hiệu (regeneration) và cho phép nén, mã hóa, mật mã hóa cũng như xử lý tín hiệu số (DSP)."
  },
  "12-64": {
    q: "Phát biểu nào sau đây về đáp ứng tần số của bộ lọc thông thấp (low-pass filter) là ĐÚNG?",
    opts: [
      "Cho tất cả các tần số dưới tần số cắt đi qua",
      "Cho tất cả các tần số trên một tần số định trước đi qua",
      "Cho tất cả các tần số đi qua như nhau",
      "Cho tất cả các tần số trên tần số cắt đi qua"
    ],
    exp: "Bộ lọc thông thấp cho các tần số thấp ($|f| < f_c$) đi qua và suy giảm các tần số cao hơn."
  },
  "12-65": {
    q: "Một hệ thống PAM dùng bộ lọc thông thấp lý tưởng có hiệu suất phổ $\\eta_{\\text{id}}$; hệ thống bộ lọc cosin nâng (RC) tương ứng (hệ số roll-off $\\alpha$) có hiệu suất phổ $\\eta$. Hệ thức nào sau đây là đúng?",
    opts: [
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{2}{1 + \\alpha}$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = 2 + \\alpha$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = 1 + \\alpha$",
      "$\\displaystyle \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{1}{1 + \\alpha}$"
    ],
    exp: "$B_{\\text{rc}} = (1 + \\alpha) B_{\\text{id}}$, và $\\displaystyle \\eta = \\frac{R_b}{B} \\Rightarrow \\frac{\\eta_{\\text{id}}}{\\eta} = \\frac{B_{\\text{rc}}}{B_{\\text{id}}} = 1 + \\alpha$."
  },
  "12-66": {
    q: "Phát biểu nào sau đây là ĐÚNG về biểu diễn tín hiệu trong miền thời gian và miền tần số?",
    opts: [
      "Chúng cho chúng ta thông tin về dung lượng kênh",
      "Chúng cho chúng ta hiểu biết đầy đủ về các tính chất của một tín hiệu",
      "Chúng cho chúng ta thông tin về tính chất của nguồn và kênh",
      "Chúng cho chúng ta thông tin về phổ tín hiệu để thiết kế bộ thu"
    ],
    exp: "Khi kết hợp lại, biểu diễn trong miền thời gian và miền tần số mô tả hoàn chỉnh một tín hiệu."
  },
  "12-67": {
    q: "Nếu $s(t) = e^{-|t|}$ được đưa qua bộ lọc phối hợp (matched filter) của nó, phổ Fourier của tín hiệu đầu ra là gì?",
    opts: [
      "$\\displaystyle \\frac{2}{1 + \\omega^2}$",
      "$\\displaystyle \\frac{2}{(1 + \\omega^2)^2}$",
      "$\\displaystyle \\frac{4}{(1 + \\omega^2)^2}$",
      "$\\displaystyle \\frac{1}{1 + \\omega^2}$"
    ],
    exp: "$\\displaystyle \\mathcal{F}\\{e^{-|t|}\\} = \\frac{2}{1 + \\omega^2}$. Bộ lọc phối hợp $\\displaystyle H(\\omega) = S^*(\\omega) = \\frac{2}{1 + \\omega^2} \\Rightarrow Y(\\omega) = |S(\\omega)|^2 = \\frac{4}{(1 + \\omega^2)^2}$."
  },
  "12-68": {
    q: "$m$-PAM nhìn chung được phân loại là:",
    opts: [
      "Điều chế thông cao (high-pass)",
      "Điều chế thông thấp / băng gốc (low-pass / baseband)",
      "Điều chế chặn dải (band-stop)",
      "Điều chế thông dải (band-pass)"
    ],
    exp: "Điều chế biên độ xung ($m$-PAM) thường có phổ tập trung quanh $f = 0\\text{ Hz}$ (băng gốc / thông thấp)."
  },
  "12-69": {
    q: "Tín hiệu công suất là tín hiệu:",
    opts: [
      "Tuần hoàn và có năng lượng hữu hạn",
      "Tuần hoàn và chỉ tồn tại trên một khoảng thời gian hữu hạn",
      "Không có đáp án đúng",
      "Có năng lượng vô hạn (với công suất trung bình hữu hạn khác không)"
    ],
    exp: "Tín hiệu công suất có $0 < P < \\infty$, do đó tổng năng lượng là vô hạn $E = \\infty$."
  },
  "12-70": {
    q: "Tốc độ dữ liệu (data rate) được định nghĩa là:",
    opts: [
      "Số bit thông tin trung bình trên mỗi giây",
      "Lượng thông tin trên mỗi đơn vị thời gian",
      "Tốc độ truyền thông tin",
      "Tất cả các đáp án trên"
    ],
    exp: "Cả ba cách diễn đạt trên đều mô tả tốc độ dữ liệu (bit/giây)."
  },
  "12-71": {
    q: "$m$-PSK là gì?",
    opts: [
      "Dữ liệu nhị phân được biểu diễn bằng $m$ góc pha phân biệt của tín hiệu sóng mang cosin",
      "Dữ liệu nhị phân được biểu diễn bằng $m$ góc pha thay đổi (không nêu rõ sóng mang)",
      "Không có đáp án đúng",
      "Dữ liệu nhị phân được biểu diễn bằng $m$ tần số thay đổi"
    ],
    exp: "$m$-PSK mã hóa $\\log_2(m)$ bit mỗi ký tự bằng $m$ góc pha cách đều của một sóng mang hình sin/cosin."
  },
  "12-72": {
    q: "Ưu điểm chính của bộ lọc Nyquist thông thấp lý tưởng (hàm sinc) là gì?",
    opts: [
      "Dễ triển khai",
      "Sử dụng băng thông nhỏ nhất có thể",
      "Thời gian truyền lớn nhất",
      "Tất cả các đáp án trên"
    ],
    exp: "Bộ lọc lý tưởng đạt băng thông Nyquist tối thiểu theo lý thuyết ($\\alpha = 0$), mặc dù nó không nhân quả và không thể hiện thực hóa."
  },
  "12-73": {
    q: "Một xung $s(t)$ là đoạn dốc tuyến tính tăng từ $(0, 0)$ đến $(T, 1)$ và bằng $0$ ở nơi khác. Đáp ứng xung $h(t)$ của bộ lọc phối hợp (matched filter) của nó là gì?",
    opts: [
      "Hình tam giác đối xứng từ $t = 0$ đến $2T$, đạt đỉnh tại $(T, 1)$",
      "Đoạn dốc tuyến tính tăng từ $(0, 0)$ đến $(T, 1)$",
      "Đoạn dốc tuyến tính giảm từ $(0, 1)$ đến $(T, 0)$"
    ],
    exp: "Bộ lọc phối hợp nhân quả được đảo ngược thời gian và dịch: $h(t) = s(T - t)$, là một đoạn dốc giảm từ $(0, 1)$ đến $(T, 0)$."
  },
  "12-74": {
    q: "Đáp ứng tần số (lưu ý: đề Google Form ghi là đáp ứng xung) của bộ lọc căn cosin nâng (RRC) được định nghĩa bởi:",
    opts: [
      "Một hàm chữ nhật",
      "Một hàm sin",
      "Một hàm căn cosin nâng (root raised cosine)",
      "Một hàm cosin nâng (raised cosine)"
    ],
    exp: "Ghi chú Google Form: Hình dạng căn cosin nâng định nghĩa ĐÁP ỨNG TẦN SỐ $|H_{\\text{RRC}}(f)| = \\sqrt{H_{\\text{RC}}(f)}$, chứ không phải đáp ứng xung trong miền thời gian."
  },
  "12-75": {
    q: "Nhiễu liên ký hiệu (ISI) xảy ra ở:",
    opts: [
      "Chỉ trong miền thời gian",
      "Cả miền thời gian và miền tần số",
      "Chỉ trong miền tần số",
      "Không có đáp án đúng"
    ],
    exp: "ISI là sự chồng lấn của các dạng sóng ký tự trong miền thời gian (do giới hạn băng thông ở miền tần số gây ra, và quan sát được dưới dạng chồng lấn xung ở miền thời gian)."
  },
  "12-76": {
    q: "Khi nào SER (tỷ lệ lỗi ký tự) bằng trực tiếp BER (tỷ lệ lỗi bit)?",
    opts: [
      "Không có đáp án đúng",
      "Thời lượng ký tự gấp $m$ lần thời lượng bit",
      "Tốc độ ký tự và tốc độ bit bằng nhau (1 bit/ký tự)",
      "Thời lượng bit gấp $m$ lần thời lượng ký tự"
    ],
    exp: "Khi $R_s = R_b$ (điều chế nhị phân, 1 bit/ký tự), mỗi lỗi ký tự chính là đúng một lỗi bit nên $\\text{SER} = \\text{BER}$."
  },
  "12-77": {
    q: "ISI là viết tắt của cụm từ nào?",
    opts: [
      "Inter Signaling Interference",
      "Inter Symbol Interference",
      "Inter Signal Interference",
      "Không có đáp án đúng"
    ],
    exp: "ISI = Inter-Symbol Interference (Nhiễu liên ký hiệu)."
  },
  "12-78": {
    q: "Với tốc độ bit $M\\text{ kbps}$, điều chế 16-PSK và hệ số roll-off $\\alpha$ của bộ lọc căn cosin nâng (RRC), băng thông thông dải (passband) của hệ thống là:",
    opts: [
      "$M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{2M(1 + \\alpha)}{3}\\text{ kHz}$",
      "$2M(1 + \\alpha)\\text{ kHz}$",
      "$\\displaystyle \\frac{M(1 + \\alpha)}{2}\\text{ kHz}$"
    ],
    exp: "Cảnh báo lỗi đề Google Form: 16-PSK mang $\\log_2(16) = 4$ bit/ký tự $\\Rightarrow R_s = M/4\\text{ kbaud} \\Rightarrow$ băng thông thông dải RRC chính xác là $\\displaystyle B = R_s(1 + \\alpha) = \\frac{M(1 + \\alpha)}{4}\\text{ kHz}$ (không có trong bốn phương án của Google Form)."
  },
  "12-79": {
    q: "Phát biểu nào sau đây là ĐÚNG đối với một tín hiệu công suất $g(t)$?",
    opts: [
      "Tín hiệu công suất luôn hội tụ về một giá trị dương",
      "Tín hiệu công suất có thể là một hàm tuần hoàn",
      "Một tín hiệu có thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất",
      "Tín hiệu công suất phân kỳ khi $t \\to \\infty$"
    ],
    exp: "Các tín hiệu tuần hoàn (có công suất khác không trên mỗi chu kỳ) là ví dụ kinh điển của tín hiệu công suất. Không có tín hiệu khác không nào vừa là tín hiệu năng lượng vừa là tín hiệu công suất."
  },
  "12-80": {
    q: "Phép chập (convolution) trong miền thời gian tương ứng với phép nhân trong:",
    opts: [
      "Miền mặt phẳng",
      "Miền tần số",
      "Miền không gian",
      "Miền thời gian"
    ],
    exp: "Theo định lý phép chập, $x(t) * h(t) \\leftrightarrow X(f) \\cdot H(f)$."
  },
  "12-81": {
    q: "Phương thức điều chế nào bị ảnh hưởng nhiều nhất bởi nhiễu AWGN (với cùng công suất trung bình)?",
    opts: [
      "ASK",
      "FSK",
      "PSK",
      "Tất cả đều bị ảnh hưởng bởi AWGN như nhau"
    ],
    exp: "ASK mã hóa dữ liệu trực tiếp vào biên độ nên nhạy cảm nhất với nhiễu cộng so với FSK và PSK có đường bao không đổi."
  },
  "12-82": {
    q: "Đầu vào và đầu ra của bộ lọc tuyến tính bất biến theo thời gian (LTI) liên hệ với nhau bằng:",
    opts: [
      "Thông dải (bandpass)",
      "Biến đổi Fourier",
      "Phép chập (convolution)",
      "Phép nghịch đảo"
    ],
    exp: "Đối với hệ thống LTI, $y(t) = x(t) * h(t)$ (phép chập với đáp ứng xung của nó)."
  },
  "12-83": {
    q: "Đặc trưng nào thuộc về nhiễu trắng có mật độ phổ công suất (PSD) là $N_0 / 2$?",
    opts: [
      "Hàm mật độ xác suất (PDF) của nó là Gauss (không được đảm bảo chỉ từ tính chất trắng)",
      "Mật độ phổ công suất (PSD) của nó là $\\frac{N_0}{2}\\delta(f)$",
      "Hàm tự tương quan của nó chỉ phụ thuộc vào $\\tau$ (đúng với mọi quá trình dừng diện rộng WSS, không riêng nhiễu trắng)",
      "Hàm tự tương quan của nó là $\\frac{N_0}{2}\\delta(\\tau)$"
    ],
    exp: "Biến đổi Fourier ngược của PSD phẳng $S_n(f) = N_0 / 2$ là hàm tự tương quan dạng xung Dirac $R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$."
  },
  "12-84": {
    q: "Truyền thông số __________ trước những thay đổi của môi trường so với truyền thông tương tự.",
    opts: [
      "độc lập",
      "ít nhạy hơn",
      "không có đáp án đúng",
      "nhạy"
    ],
    exp: "Tín hiệu số chịu nhiễu và méo tốt hơn nhiều so với tín hiệu tương tự, khiến chúng ít nhạy hơn (không phải hoàn toàn độc lập)."
  },
  "12-85": {
    q: "Một hệ thống truyền thông tổng quát hoàn chỉnh bao gồm:",
    opts: [
      "Nguồn thông tin, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra",
      "Bản tin, Bộ phát, Kênh truyền, Bộ thu",
      "Bộ chuyển đổi đầu vào, Bộ phát, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra",
      "Bộ phát, Kênh truyền, Bộ thu"
    ],
    exp: "Chuỗi khối đầu-cuối: Bộ chuyển đổi đầu vào (input transducer) → Bộ phát (transmitter) → Kênh truyền (channel) → Bộ thu (receiver) → Bộ chuyển đổi đầu ra (output transducer)."
  },
  "12-86": {
    q: "Trong điều chế 4-ASK:",
    opts: [
      "Dữ liệu nhị phân được biểu diễn bằng 4 mức biên độ tín hiệu",
      "Dữ liệu nhị phân được biểu diễn bằng 4 mức biên độ của sóng mang cosin",
      "Dữ liệu nhị phân được biểu diễn bằng 4 mức tần số tín hiệu",
      "Dữ liệu nhị phân được biểu diễn bằng 4 mức giá trị tín hiệu"
    ],
    exp: "4-ASK là điều chế thông dải sử dụng 4 mức biên độ phân biệt của sóng mang hình sin/cosin (2 bit/ký tự)."
  },
  "12-87": {
    q: "Trong mô hình TCP/IP, các kỹ thuật truyền thông số (điều chế, mã hóa đường truyền, tín hiệu) chủ yếu nằm ở tầng nào?",
    opts: [
      "Tầng Vật lý (Physical layer)",
      "Tầng Liên kết dữ liệu (Data Link layer)",
      "Không có đáp án đúng",
      "Tất cả các tầng ngoại trừ tầng ứng dụng"
    ],
    exp: "Điều chế, giải điều chế, định dạng xung và chuyển đổi bit thành tín hiệu diễn ra ở tầng Vật lý (Physical Layer)."
  },
  "12-88": {
    q: "Bộ lọc phối hợp (matched filter) được dùng để làm gì?",
    opts: [
      "Xác định trực tiếp biểu diễn vectơ mà không cần cơ sở",
      "Tính hình chiếu của tín hiệu thu được lên các hàm cơ sở trực chuẩn",
      "Tính các miền Voronoi",
      "Triệt tiêu trực tiếp nhiễu liên ký hiệu (ISI)"
    ],
    exp: "Một dãy bộ lọc phối hợp (lấy mẫu tại $t = T$) tính chính xác các hình chiếu tích vô hướng của $r(t)$ lên cơ sở trực chuẩn đồng thời cực đại hóa SNR."
  },
  "12-89": {
    q: "Một cơ sở trực chuẩn được xây dựng từ chòm sao điều chế là:",
    opts: [
      "Một tập các tín hiệu trực giao từng đôi một, có năng lượng hữu hạn và số lượng phần tử nhỏ nhất",
      "Không có đáp án đúng",
      "Một tập các tín hiệu trực giao",
      "Một tập các tín hiệu trực giao từng đôi một, có năng lượng đơn vị và số lượng phần tử nhỏ nhất đủ để biểu diễn chòm sao"
    ],
    exp: "Trực chuẩn có nghĩa là trực giao từng đôi một VÀ mỗi tín hiệu cơ sở có năng lượng đơn vị ($E = 1$), sinh ra không gian tín hiệu với số phần tử tối thiểu."
  }
};
