// Computer Networks (IT3080 / IT3080E) Written & Calculation Problems
// Extracted from Slide/New Slide (Ch 1-5) and Old Slide (Ch 6).
// All problems carry "verified_lecturer" provenance (direct slide/theory exercises).

window.WRITTEN_CN_DATA = {
  version: "1.0",
  caseStudies: [
    // =========================================================================
    // 1. CH 1: DELAY, PIPE CAPACITY & ADDRESSING
    // =========================================================================
    {
      id: "cn_ch1_delay",
      semester: "Ch 1",
      sourceStatus: "verified_lecturer",
      totalPoints: 2.0,
      title: {
        en: "Ch 1: Delay, Pipe Capacity & Addressing",
        vi: "Ch 1: Độ trễ, Dung lượng đường truyền & Địa chỉ"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 1 (p29 Exercise A–D and p73 Addressing Quizz).",
        vi: "Trích từ New Slide Chương 1 (bài tập p29 A–D và Quizz địa chỉ p73)."
      },
      prompt: {
        en: "Practice the fundamental link-delay calculations and Internet identifier scopes introduced in Chapter 1.",
        vi: "Ôn tập các phép tính độ trễ đường truyền và phạm vi các loại định danh trên Internet ở Chương 1."
      },
      parts: [
        {
          id: "p1_delay",
          label: { en: "Ex p29: Delay & Pipe", vi: "Bài p29: Độ trễ & Đường truyền" },
          points: 1.25,
          prompt: {
            en: "Packets of size $L = 1000\\text{ bytes}$ are sent over an optical cable with bandwidth $R = 100\\text{ Mbps}$ and length $d = 100\\text{ km}$. Assume propagation speed $s = 200{,}000\\text{ km/s}$. Calculate:\n(A) Time for the source to push one packet onto the link ($d_{\\text{trans}}$).\n(B) Time for one bit to reach the destination ($d_{\\text{prop}}$).\n(C) Maximum number of packets that can simultaneously be in flight on the link.\n(D) Effective data rate if every single sent bit requires a 1-bit ACK before the next bit is sent.",
            vi: "Các gói tin kích thước $L = 1000\\text{ byte}$ được gửi qua cáp quang băng thông $R = 100\\text{ Mbps}$, chiều dài $d = 100\\text{ km}$. Giả sử tốc độ lan truyền $s = 200{,}000\\text{ km/s}$. Tính:\n(A) Thời gian nguồn đẩy hết 1 gói tin lên đường truyền ($d_{\\text{trans}}$).\n(B) Thời gian 1 bit truyền tới đích ($d_{\\text{prop}}$).\n(C) Số gói tin tối đa có thể đồng thời tồn tại trên đường truyền.\n(D) Tốc độ thực tế nếu mỗi bit gửi đi phải chờ bit ACK phản hồi từ đích."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "(A) Convert packet size to bits: $L = 1000 \\times 8 = 8000\\text{ bits}$.\n$$d_{\\text{trans}} = \\frac{L}{R} = \\frac{8000}{100 \\times 10^6} = 80\\ \\mu\\text{s} = 0.08\\text{ ms}$$\n(B) Propagation delay:\n$$d_{\\text{prop}} = \\frac{d}{s} = \\frac{100\\text{ km}}{200{,}000\\text{ km/s}} = 0.0005\\text{ s} = 0.5\\text{ ms}$$\n(C) Bandwidth-delay product (pipe capacity):\n$$\\text{BDP} = R \\times d_{\\text{prop}} = 100 \\times 10^6 \\times 0.0005 = 50{,}000\\text{ bits} = 6250\\text{ bytes}$$\nNumber of packets in flight: $50{,}000 / 8000 = 6.25$ packets (6 complete packets).\n(D) Stop-and-wait per bit takes $\\text{RTT} \\approx 2 \\times d_{\\text{prop}} = 1.0\\text{ ms}$ (1-bit transmission delay $0.01\\ \\mu\\text{s}$ is negligible):\n$$R_{\\text{eff}} \\approx \\frac{1\\text{ bit}}{1.0\\text{ ms}} = 1000\\text{ bps}$$",
            vi: "(A) Đổi kích thước gói sang bit: $L = 1000 \\times 8 = 8000\\text{ bit}$.\n$$d_{\\text{trans}} = \\frac{L}{R} = \\frac{8000}{100 \\times 10^6} = 80\\ \\mu\\text{s} = 0.08\\text{ ms}$$\n(B) Độ trễ lan truyền:\n$$d_{\\text{prop}} = \\frac{d}{s} = \\frac{100\\text{ km}}{200{,}000\\text{ km/s}} = 0.0005\\text{ s} = 0.5\\text{ ms}$$\n(C) Tích băng thông – độ trễ (dung lượng đường ống):\n$$\\text{BDP} = R \\times d_{\\text{prop}} = 100 \\times 10^6 \\times 0.0005 = 50{,}000\\text{ bit} = 6250\\text{ byte}$$\nSố gói tối đa trên đường truyền: $50{,}000 / 8000 = 6.25$ gói (6 gói nguyên vẹn).\n(D) Gửi 1 bit chờ 1 bit ACK mất $\\text{RTT} \\approx 2 \\times d_{\\text{prop}} = 1.0\\text{ ms}$ (bỏ qua $0.01\\ \\mu\\text{s}$ truyền 1 bit):\n$$R_{\\text{eff}} \\approx \\frac{1\\text{ bit}}{1.0\\text{ ms}} = 1000\\text{ bps}$$"
          },
          commonMistakes: {
            en: "Forgetting to multiply bytes by 8 before dividing by bps, or mixing km with m/s.",
            vi: "Quên nhân 8 để đổi byte sang bit trước khi chia cho bps, hoặc không đồng nhất đơn vị km với m/s."
          },
          rubric: [
            { id: "cn1_a", pts: 0.3, text: { en: "Part (A): $d_{\\text{trans}} = 80\\ \\mu\\text{s} = 0.08\\text{ ms}$", vi: "Ý (A): $d_{\\text{trans}} = 80\\ \\mu\\text{s} = 0.08\\text{ ms}$" } },
            { id: "cn1_b", pts: 0.3, text: { en: "Part (B): $d_{\\text{prop}} = 0.5\\text{ ms}$", vi: "Ý (B): $d_{\\text{prop}} = 0.5\\text{ ms}$" } },
            { id: "cn1_c", pts: 0.35, text: { en: "Part (C): BDP = 50,000 bits → 6.25 packets (6 full)", vi: "Ý (C): BDP = 50,000 bit → 6.25 gói (6 gói đầy)" } },
            { id: "cn1_d", pts: 0.3, text: { en: "Part (D): $R_{\\text{eff}} \\approx 1000\\text{ bps}$", vi: "Ý (D): $R_{\\text{eff}} \\approx 1000\\text{ bps}$" } }
          ]
        },
        {
          id: "p2_addr",
          label: { en: "Quizz p73: Identifiers", vi: "Quizz p73: Định danh" },
          points: 0.75,
          prompt: {
            en: "1. What does each of the following identify: (a) IP address, (b) Transport port, (c) MAC address, (d) Domain name?\n2. What uniquely identifies a network application process on the Internet — host IP alone, port alone, or both?",
            vi: "1. Cho biết mỗi đối tượng sau dùng để định danh gì: (a) Địa chỉ IP, (b) Cổng giao vận (port), (c) Địa chỉ MAC, (d) Tên miền (domain name)?\n2. Thành phần nào định danh duy nhất một tiến trình ứng dụng trên Internet — chỉ IP, chỉ port, hay cả hai?"
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "1.\n• IP address: identifies a network interface / host globally across IP networks (Layer 3).\n• Transport port: identifies a specific application process running inside a host (Layer 4).\n• MAC address: identifies a network interface card (NIC) uniquely within a local LAN segment (Layer 2).\n• Domain name: human-readable alias for a host/service (Application Layer), resolved to IP via DNS.\n2. Neither IP nor port alone suffices — a unique application endpoint (socket) requires the pair (IP address, Transport port) (plus protocol TCP/UDP).",
            vi: "1.\n• Địa chỉ IP: định danh một card mạng / host trên toàn mạng IP (tầng 3).\n• Port giao vận: định danh một tiến trình ứng dụng cụ thể bên trong host (tầng 4).\n• Địa chỉ MAC: định danh card mạng (NIC) trong phạm vi mạng cục bộ LAN (tầng 2).\n• Tên miền: tên gợi nhớ cho con người ở tầng ứng dụng, phân giải sang IP qua DNS.\n2. Chỉ IP hoặc chỉ port đều chưa đủ — phải kết hợp cặp (IP address, Transport port) (kèm giao thức TCP/UDP) mới định danh duy nhất một socket ứng dụng."
          },
          commonMistakes: {
            en: "Saying port alone uniquely identifies an application globally (two different hosts can both listen on port 80).",
            vi: "Nói chỉ số port đủ để định danh duy nhất ứng dụng trên Internet (hai host khác nhau đều có thể mở port 80)."
          },
          rubric: [
            { id: "cn1_q1", pts: 0.45, text: { en: "Correctly defines IP, port, MAC, and domain name scopes", vi: "Nêu đúng phạm vi của IP, port, MAC và tên miền" } },
            { id: "cn1_q2", pts: 0.3, text: { en: "Explains unique identification requires BOTH IP address and port (socket)", vi: "Giải thích định danh duy nhất cần cặp IP + port (socket)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. CH 2: LINE CODING & MANCHESTER DECODING
    // =========================================================================
    {
      id: "cn_ch2_linecodes",
      semester: "Ch 2",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.0,
      title: {
        en: "Ch 2: Line Coding & Manchester Decoding",
        vi: "Ch 2: Mã hóa đường truyền & Giải mã Manchester"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 2 (p26 Exercise-01 and p27 Exercise-02).",
        vi: "Trích từ New Slide Chương 2 (bài tập p26 Exercise-01 và p27 Exercise-02)."
      },
      prompt: {
        en: "Follow the slide p26 convention used in class: NRZ-L (0 = +V, 1 = −V), Bipolar AMI (0 = 0V, 1 = alternating ±V starting at +V), and Manchester (0 = High→Low, 1 = Low→High).",
        vi: "Dùng quy ước slide p26 trên lớp: NRZ-L (0 = +V, 1 = −V), Bipolar AMI (0 = 0V, 1 = luân phiên ±V bắt đầu từ +V), và Manchester (0 = Cao→Thấp, 1 = Thấp→Cao)."
      },
      parts: [
        {
          id: "p1_encode",
          label: { en: "Ex-01 (p26): Draw Signals", vi: "Bài 01 (p26): Vẽ dạng sóng" },
          points: 1.5,
          prompt: {
            en: "Draw the signal waveform generated when encoding the 16-bit sequence 11000000 11001101 using:\n• NRZ-L\n• Bipolar AMI\n• Manchester",
            vi: "Vẽ dạng sóng tín hiệu khi mã hóa chuỗi 16 bit 11000000 11001101 bằng:\n• NRZ-L\n• Bipolar AMI\n• Manchester"
          },
          promptDiagram: null,
          diagram: "images/written_cn/ch2_ex1_linecodes.svg",
          modelAnswer: {
            en: "1. NRZ-L: 1 sits at −V and 0 sits at +V. Notice the long run of 6 zeros creates a flat segment with no clock transitions.\n2. Bipolar AMI: 0 stays at 0V; the six 1-bits alternate +V, −V, +V, −V, +V, −V.\n3. Manchester: every bit has a guaranteed mid-bit transition — 1 transitions Low→High (L→H) and 0 transitions High→Low (H→L), enabling self-clocking at the cost of double transition rate.",
            vi: "1. NRZ-L: bit 1 ở mức −V, bit 0 ở mức +V. Chuỗi 6 bit 0 liên tiếp tạo đoạn phẳng dễ mất đồng bộ clock.\n2. Bipolar AMI: bit 0 ở mức 0V; sáu bit 1 luân phiên +V, −V, +V, −V, +V, −V.\n3. Manchester: mỗi bit đều có chuyển mức giữa chu kỳ — bit 1 chuyển Thấp→Cao (L→H), bit 0 chuyển Cao→Thấp (H→L), tự đồng bộ xung nhịp tốt."
          },
          commonMistakes: {
            en: "Forgetting to alternate polarity in Bipolar AMI after a run of zeros, or drawing Manchester transitions at the start of a bit instead of the midpoint.",
            vi: "Quên đảo dấu bit 1 tiếp theo trong Bipolar AMI sau chuỗi bit 0, hoặc đặt nhầm chuyển mức Manchester ở đầu bit thay vì giữa bit."
          },
          rubric: [
            { id: "cn2_nrz", pts: 0.4, text: { en: "NRZ-L waveform accurate for all 16 bits", vi: "Dạng sóng NRZ-L đúng cả 16 bit" } },
            { id: "cn2_ami", pts: 0.55, text: { en: "Bipolar AMI: zeros at 0V, all six 1-bits strictly alternating ±V", vi: "Bipolar AMI: bit 0 ở 0V, 6 bit 1 đảo dấu luân phiên ±V" } },
            { id: "cn2_man", pts: 0.55, text: { en: "Manchester: mid-bit transition on every bit (1=L→H, 0=H→L)", vi: "Manchester: chuyển mức giữa mỗi bit (1=L→H, 0=H→L)" } }
          ]
        },
        {
          id: "p2_decode",
          label: { en: "Ex-02 (p27): Decode Manchester", vi: "Bài 02 (p27): Giải mã Manchester" },
          points: 1.5,
          prompt: {
            en: "The waveform below was generated using standard Manchester encoding. Acting as the receiver:\n1. Identify the starting and ending boundaries of each complete bit.\n2. Recover the original transmitted bit sequence (per slide p26 rule: L→H = 1, H→L = 0).",
            vi: "Dạng sóng dưới đây được tạo bởi mã hóa Manchester chuẩn. Trong vai trò bộ thu:\n1. Xác định ranh giới bắt đầu và kết thúc của từng bit hoàn chỉnh.\n2. Khôi phục chuỗi bit gốc (theo quy ước slide p26: L→H = 1, H→L = 0)."
          },
          promptDiagram: "images/written_cn/ch2_ex2_prompt.svg",
          diagram: "images/written_cn/ch2_ex2_solution.svg",
          modelAnswer: {
            en: "1. Measure half-bit width ($T/2$) from the shortest pulses. Locate the four double-width flat intervals (width $T$, highlighted in amber): every double-width flat segment spans the boundary between two consecutive identical bits (1→1 or 0→0), so the bit boundary sits directly at the midpoint of each wide interval.\n2. Counting out from those boundaries yields 1 leading half-bit (H), **10 complete bits**, and 1 trailing half-bit (H). Reading each midpoint transition:\n(L→H) (L→H) (L→H) (H→L) (H→L) (L→H) (L→H) (H→L) (L→H) (H→L)\n→ Decoded sequence (Slide p26 convention): **1110011010**.\n(Note: under IEEE 802.3 reversed convention where H→L = 1, L→H = 0, the complement would be 0001100101.)",
            vi: "1. Xác định độ rộng nửa chu kỳ bit ($T/2$) từ các xung ngắn nhất. Tìm 4 đoạn phẳng rộng gấp đôi (độ rộng $T$, tô vàng): mỗi đoạn phẳng rộng $T$ nằm vắt qua ranh giới giữa hai bit giống nhau liên tiếp, nên vạch chia bit luôn nằm chính giữa các đoạn này.\n2. Kẻ lưới đều $T$ ta thu được 1 nửa bit đầu (H), **10 bit hoàn chỉnh**, và 1 nửa bit cuối (H). Đọc chuyển mức ở giữa từng bit:\n(L→H) (L→H) (L→H) (H→L) (H→L) (L→H) (L→H) (H→L) (L→H) (H→L)\n→ Chuỗi bit gốc (theo slide p26): **1110011010**.\n(Lưu ý: nếu dùng quy ước ngược của IEEE 802.3 H→L = 1, L→H = 0 thì chuỗi đảo sẽ là 0001100101.)"
          },
          commonMistakes: {
            en: "Starting bit boundaries at the very left edge of the cropped drawing instead of locking onto the double-width (T) intervals first — shifting by T/2 produces illegal HH/LL mid-bit pairs!",
            vi: "Kẻ ranh giới bit ngay từ mép trái ảnh thay vì căn theo các đoạn phẳng rộng T — lệch nửa chu kỳ sẽ tạo ra cặp HH/LL vô nghĩa ở giữa bit!"
          },
          rubric: [
            { id: "cn2_sync", pts: 0.7, text: { en: "Correctly locks bit boundaries at the center of the four width-T intervals (1 leading + 1 trailing half-bit)", vi: "Định vị đúng ranh giới bit ở chính giữa 4 đoạn rộng T (dư nửa bit đầu và cuối)" } },
            { id: "cn2_bits", pts: 0.8, text: { en: "Recovers exact 10-bit sequence: 1110011010 (or notes IEEE inverted 0001100101)", vi: "Giải mã chính xác chuỗi 10 bit: 1110011010 (hoặc ghi chú 0001100101 theo IEEE)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. CH 3: CHECKSUM, CRC & LINK-LAYER ARQ
    // =========================================================================
    {
      id: "cn_ch3_error_arq",
      semester: "Ch 3",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.0,
      title: {
        en: "Ch 3: Checksum, CRC & Link-Layer ARQ",
        vi: "Ch 3: Checksum, CRC & Truyền tin cậy ARQ"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 3 (p09 Checksum, p12 CRC, and p23 ARQ Exercises).",
        vi: "Trích từ New Slide Chương 3 (ví dụ Checksum p09, CRC p12 và bài tập ARQ p23)."
      },
      prompt: {
        en: "Master error-detection arithmetic (one's-complement checksum & modulo-2 CRC) and sliding-window timing at the Data Link Layer.",
        vi: "Ôn luyện tính toán phát hiện lỗi (checksum bù 1, CRC chia modulo 2) và thời gian truyền ARQ cửa sổ trượt ở tầng Liên kết dữ liệu."
      },
      parts: [
        {
          id: "p1_checksum",
          label: { en: "p09: 4-bit Checksum", vi: "p09: Checksum 4 bit" },
          points: 0.75,
          prompt: {
            en: "Compute the 4-bit one's-complement checksum for the data: 0011 0110 1000. Show the transmitted frame and how the receiver verifies it.",
            vi: "Tính mã checksum bù 1 (4 bit) cho dữ liệu: 0011 0110 1000. Nêu khung gửi đi và cách bên nhận kiểm tra."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Add 4-bit words with end-around carry:\n• $0011 + 0110 = 1001$\n• $1001 + 1000 = 1\\,0001$ (overflow carry = 1)\n• Wrap carry around: $0001 + 1 = 0010$\n• One's complement (invert bits): checksum $= 1101$.\nTransmitted: 0011 0110 1000 1101.\nReceiver sums all four words: $0010 + 1101 = 1111$ (all ones → no detected error).",
            vi: "Cộng các từ 4 bit kèm cộng vòng bit nhớ (carry):\n• $0011 + 0110 = 1001$\n• $1001 + 1000 = 1\\,0001$ (nhớ = 1)\n• Cộng vòng bit nhớ: $0001 + 1 = 0010$\n• Đảo bit (bù 1): checksum $= 1101$.\nChuỗi gửi: 0011 0110 1000 1101.\nBên nhận cộng cả 4 từ: $0010 + 1101 = 1111$ (toàn bit 1 → không phát hiện lỗi)."
          },
          commonMistakes: {
            en: "Dropping the overflow carry bit instead of adding it back into the LSB.",
            vi: "Bỏ qua bit tràn thay vì cộng vòng nó vào bit thấp nhất (LSB)."
          },
          rubric: [
            { id: "cn3_cs1", pts: 0.35, text: { en: "Adds words and wraps carry around correctly (gets 0010)", vi: "Cộng đúng và cộng vòng bit tràn (ra 0010)" } },
            { id: "cn3_cs2", pts: 0.4, text: { en: "Inverts bits to get 1101 and shows receiver sum = 1111", vi: "Đảo bit ra 1101 và kiểm tra tổng bên nhận = 1111" } }
          ]
        },
        {
          id: "p2_crc",
          label: { en: "p12: CRC Division", vi: "p12: Chia CRC" },
          points: 0.75,
          prompt: {
            en: "Given data $D = 1101011011$ and generator polynomial $G = 10011$ ($r = 4$), compute the CRC remainder $R$, write the transmitted bits $\\langle D, R \\rangle$, and verify at the receiver.",
            vi: "Cho dữ liệu $D = 1101011011$ và đa thức sinh $G = 10011$ ($r = 4$). Tính phần dư CRC $R$, viết chuỗi gửi đi $\\langle D, R \\rangle$ và kiểm tra tại bên nhận."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Append $r = 4$ zeros: $D \\cdot 2^4 = 11010110110000$.\nPerform modulo-2 (XOR) division by $G = 10011$:\nRemainder $R = 1110$.\nTransmitted frame: $\\langle D, R \\rangle = 11010110111110$.\nReceiver divides $11010110111110$ by $10011$ (XOR) → remainder $0000$ (no error detected).",
            vi: "Thêm $r = 4$ bit 0 vào cuối: $11010110110000$.\nThực hiện phép chia modulo 2 (XOR) cho $G = 10011$:\nPhần dư $R = 1110$.\nChuỗi gửi đi: $\\langle D, R \\rangle = 11010110111110$.\nBên nhận chia $11010110111110$ cho $10011$ → phần dư $0000$ (không lỗi)."
          },
          commonMistakes: {
            en: "Using normal arithmetic borrow/subtract instead of bitwise XOR, or appending 5 zeros instead of $r = \\text{len}(G) - 1 = 4$.",
            vi: "Dùng phép trừ có mượn thông thường thay vì XOR, hoặc thêm 5 bit 0 thay vì $r = \\text{len}(G) - 1 = 4$."
          },
          rubric: [
            { id: "cn3_crc1", pts: 0.45, text: { en: "Correctly appends 4 zeros and XOR-divides to obtain $R = 1110$", vi: "Thêm 4 bit 0 và chia XOR đúng ra $R = 1110$" } },
            { id: "cn3_crc2", pts: 0.3, text: { en: "Writes full codeword 11010110111110 and verifies remainder 0000", vi: "Ghi chuỗi gửi 11010110111110 và kiểm chứng dư 0000" } }
          ]
        },
        {
          id: "p3_arq",
          label: { en: "p23: Stop-and-Wait & Window", vi: "p23: Stop-and-Wait & Cửa sổ trượt" },
          points: 1.5,
          prompt: {
            en: "A link has rate $R = 100\\text{ Mbps}$ and round-trip time $\\text{RTT} = 3\\text{ ms}$. Send a file $L = 100\\text{ KB}$ split into $1\\text{ KB}$ frames (100 frames, headers & ACK size negligible).\n1. Total transmission time using Stop-and-Wait ($W = 1$).\n2. Total transmission time using Sliding Window ($W = 7$).\n3. Minimum window size $W$ for fastest (non-stop) transmission.",
            vi: "Đường truyền có tốc độ $R = 100\\text{ Mbps}$, $\\text{RTT} = 3\\text{ ms}$. Cần gửi tệp $L = 100\\text{ KB}$ chia thành các khung $1\\text{ KB}$ (100 khung, bỏ qua header và kích thước ACK).\n1. Thời gian truyền với Stop-and-Wait ($W = 1$).\n2. Thời gian truyền với cửa sổ trượt $W = 7$.\n3. Kích thước cửa sổ tối thiểu $W$ để truyền nhanh nhất (không phải chờ)."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Using decimal KB ($1\\text{ KB} = 1000\\text{ B}$; binary $1024\\text{ B}$ shown in parentheses):\n• Frame transmission time: $t_f = \\frac{8000}{100\\times 10^6} = 0.08\\text{ ms}$ ($0.08192\\text{ ms}$).\n1. **Stop-and-Wait ($W = 1$):**\n$$T = 100 \\cdot t_f + 99 \\cdot \\text{RTT} = 8 + 297 = 305.00\\text{ ms}\\quad (305.19\\text{ ms})$$\n(If counting the final ACK wait: $100(t_f + \\text{RTT}) = 308.00\\text{ ms}$.)\n2. **Sliding Window ($W = 7$):** Since $7 t_f = 0.56\\text{ ms} < \\text{RTT}$, each batch waits for ACK. 100 frames = 14 full batches + 2 frames:\n$$T = 14(\\text{RTT} + t_f) + 2 t_f = 14(3.08) + 0.16 = 43.28\\text{ ms}\\quad (43.31\\text{ ms})$$\n(With final ACK: $46.20\\text{ ms}$ if rounding up 15 rounds.)\n3. **Optimal Window (no idle wait):** $(W - 1)t_f \\ge \\text{RTT} \\Rightarrow W \\ge \\frac{\\text{RTT}}{t_f} + 1 = \\frac{3}{0.08} + 1 = 38.5 \\Rightarrow W_{\\min} = 39$ ($38$ for $1024\\text{ B}$). Fastest time $\\approx L/R + \\text{RTT} = 11.00\\text{ ms}$ ($11.19\\text{ ms}$).",
            vi: "Tính theo KB thập phân ($1\\text{ KB} = 1000\\text{ B}$; giá trị $1024\\text{ B}$ trong ngoặc):\n• Thời gian truyền 1 khung: $t_f = \\frac{8000}{100\\times 10^6} = 0.08\\text{ ms}$ ($0.08192\\text{ ms}$).\n1. **Stop-and-Wait ($W = 1$):**\n$$T = 100 \\cdot t_f + 99 \\cdot \\text{RTT} = 8 + 297 = 305.00\\text{ ms}\\quad (305.19\\text{ ms})$$\n(Nếu tính cả thời gian chờ ACK cuối: $308.00\\text{ ms}$.)\n2. **Cửa sổ trượt ($W = 7$):** Vì $7 t_f = 0.56\\text{ ms} < \\text{RTT}$, mỗi đợt phải dừng chờ ACK. 100 khung = 14 đợt đủ + 2 khung dư:\n$$T = 14(\\text{RTT} + t_f) + 2 t_f = 14(3.08) + 0.16 = 43.28\\text{ ms}\\quad (43.31\\text{ ms})$$\n3. **Cửa sổ tối ưu (truyền liên tục):** $(W - 1)t_f \\ge \\text{RTT} \\Rightarrow W \\ge \\frac{3}{0.08} + 1 = 38.5 \\Rightarrow W_{\\min} = 39$ ($38$ nếu dùng $1024\\text{ B}$). Thời gian tối thiểu $\\approx L/R + \\text{RTT} = 11.00\\text{ ms}$ ($11.19\\text{ ms}$)."
          },
          commonMistakes: {
            en: "Multiplying round time by $7 t_f + \\text{RTT}$ instead of $t_f + \\text{RTT}$ (frame 1's ACK arrives $\\text{RTT}$ after frame 1 finishes, overlapping with frames 2–7).",
            vi: "Tính sai chu kỳ mỗi đợt thành $7 t_f + \\text{RTT}$ thay vì $t_f + \\text{RTT}$ (ACK của khung 1 bắt đầu quay về ngay sau khi gửi xong khung 1, chồng lấp với khung 2–7)."
          },
          rubric: [
            { id: "cn3_a1", pts: 0.5, text: { en: "Stop-and-Wait: $t_f = 0.08\\text{ ms}$ and $T \\approx 305\\text{ ms}$ (or $308\\text{ ms}$ incl. last ACK)", vi: "Stop-and-Wait: $t_f = 0.08\\text{ ms}$, $T \\approx 305\\text{ ms}$ (hoặc $308\\text{ ms}$)" } },
            { id: "cn3_a2", pts: 0.5, text: { en: "Window $W=7$: 15 rounds, $T \\approx 43.28\\text{ ms}$ (clearly states assumption)", vi: "Cửa sổ $W=7$: 15 đợt, $T \\approx 43.28\\text{ ms}$ (nêu rõ giả thiết)" } },
            { id: "cn3_a3", pts: 0.5, text: { en: "Optimal $W \\ge 39$ (or 38 for KiB) and min time $\\approx 11\\text{ ms}$", vi: "Cửa sổ tối ưu $W \\ge 39$ (hoặc 38 với KiB) và $T_{\\min} \\approx 11\\text{ ms}$" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 4. CH 4: IPV4 CLASSES, CIDR MASKS & SUBNETTING
    // =========================================================================
    {
      id: "cn_ch4_subnetting",
      semester: "Ch 4",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.0,
      title: {
        en: "Ch 4: IPv4 Classes, CIDR Masks & Subnetting",
        vi: "Ch 4: Lớp IPv4, Mặt nạ CIDR & Chia mạng con"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 4 (p09 Classes, p11 CIDR Exercice, and p13 Subnetting Exercise).",
        vi: "Trích từ New Slide Chương 4 (p09 Lớp IP, p11 Địa chỉ & Mask CIDR, p13 Chia subnet)."
      },
      prompt: {
        en: "Solve all three classic IPv4 addressing exercises from Chapter 4.",
        vi: "Giải trọn bộ 3 bài tập địa chỉ IPv4 cơ bản trong Chương 4."
      },
      parts: [
        {
          id: "p1_classes",
          label: { en: "p09: Address Classes", vi: "p09: Phân lớp IP" },
          points: 0.75,
          prompt: {
            en: "Determine the classful IPv4 class (A, B, or C) for each address:\n(1) 10.10.10.9\n(2) 192.168.70.5\n(3) 129.60.4.7",
            vi: "Xác định lớp địa chỉ IPv4 (A, B hay C) cho từng địa chỉ:\n(1) 10.10.10.9\n(2) 192.168.70.5\n(3) 129.60.4.7"
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "• (1) 10.10.10.9 → **Class A** (first octet $10 \\in [1, 126]$, leading bit 0). Also RFC 1918 private.\n• (2) 192.168.70.5 → **Class C** (first octet $192 \\in [192, 223]$, leading bits 110). Also RFC 1918 private.\n• (3) 129.60.4.7 → **Class B** (first octet $129 \\in [128, 191]$, leading bits 10).",
            vi: "• (1) 10.10.10.9 → **Lớp A** (octet đầu $10 \\in [1, 126]$, bit đầu 0). Cũng thuộc dải private RFC 1918.\n• (2) 192.168.70.5 → **Lớp C** (octet đầu $192 \\in [192, 223]$, bit đầu 110). Cũng thuộc dải private RFC 1918.\n• (3) 129.60.4.7 → **Lớp B** (octet đầu $129 \\in [128, 191]$, bit đầu 10)."
          },
          commonMistakes: {
            en: "Confusing 128–191 (Class B) with Class A or Class C, or forgetting 127 is reserved for loopback.",
            vi: "Nhầm khoảng 128–191 (Lớp B) hoặc quên rằng 127 dành cho loopback."
          },
          rubric: [
            { id: "cn4_c1", pts: 0.25, text: { en: "10.10.10.9 = Class A", vi: "10.10.10.9 = Lớp A" } },
            { id: "cn4_c2", pts: 0.25, text: { en: "192.168.70.5 = Class C", vi: "192.168.70.5 = Lớp C" } },
            { id: "cn4_c3", pts: 0.25, text: { en: "129.60.4.7 = Class B", vi: "129.60.4.7 = Lớp B" } }
          ]
        },
        {
          id: "p2_cidr",
          label: { en: "p11: Host/Net/Bcast", vi: "p11: Host/Mạng/Broadcast" },
          points: 1.0,
          prompt: {
            en: "Classify each CIDR address as a Host address, Network address, or Broadcast address:\n(1) 203.178.142.128/25\n(2) 203.178.142.128/24\n(3) 203.178.142.127/25\n(4) 203.178.142.127/24",
            vi: "Phân loại từng địa chỉ CIDR sau là Địa chỉ Host, Địa chỉ Mạng (Network), hay Broadcast:\n(1) 203.178.142.128/25\n(2) 203.178.142.128/24\n(3) 203.178.142.127/25\n(4) 203.178.142.127/24"
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Remember /25 splits the last octet into two blocks: 0..127 and 128..255.\n• (1) 203.178.142.128/25 → **Network address** (host bits = 0000000).\n• (2) 203.178.142.128/24 → **Host address** (host bits = 10000000).\n• (3) 203.178.142.127/25 → **Broadcast address** of ...0/25 (host bits = 1111111).\n• (4) 203.178.142.127/24 → **Host address** (host bits = 01111111).",
            vi: "Mặt nạ /25 chia octet cuối thành 2 dải: 0..127 và 128..255.\n• (1) 203.178.142.128/25 → **Địa chỉ mạng (Network)** (các bit host đều = 0).\n• (2) 203.178.142.128/24 → **Địa chỉ host**.\n• (3) 203.178.142.127/25 → **Địa chỉ Broadcast** của mạng ...0/25 (7 bit host đều = 1).\n• (4) 203.178.142.127/24 → **Địa chỉ host**."
          },
          commonMistakes: {
            en: "Judging .128 or .127 without checking the prefix length /n — the mask completely changes the role of the address.",
            vi: "Nhìn số .128 hay .127 mà không xét prefix /n — mặt nạ quyết định vai trò địa chỉ."
          },
          rubric: [
            { id: "cn4_m1", pts: 0.25, text: { en: "(1) Network address", vi: "(1) Địa chỉ mạng" } },
            { id: "cn4_m2", pts: 0.25, text: { en: "(2) Host address", vi: "(2) Địa chỉ host" } },
            { id: "cn4_m3", pts: 0.25, text: { en: "(3) Broadcast address", vi: "(3) Địa chỉ broadcast" } },
            { id: "cn4_m4", pts: 0.25, text: { en: "(4) Host address", vi: "(4) Địa chỉ host" } }
          ]
        },
        {
          id: "p3_subnet",
          label: { en: "p13: Divide Subnets", vi: "p13: Chia mạng con" },
          points: 1.25,
          prompt: {
            en: "1. Given 200.23.16.0/24, divide it into **8 equal subnets**. List each subnet's network address, prefix mask, and usable host count.\n2. Find the smallest (most specific) CIDR prefix required so a subnet can hold: (a) 14 hosts, (b) 30 hosts, (c) 31 hosts, (d) 70 hosts.",
            vi: "1. Cho dải 200.23.16.0/24, chia thành **8 subnet bằng nhau**. Ghi rõ địa chỉ mạng, prefix và số host dùng được của mỗi subnet.\n2. Tìm prefix CIDR nhỏ nhất (tiết kiệm nhất) để mỗi mạng chứa đủ: (a) 14 host, (b) 30 host, (c) 31 host, (d) 70 host."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "1. $8 = 2^3$ → borrow 3 host bits → new mask **/27** (255.255.255.224), block size $2^{32-27} = 32$, usable hosts $= 32 - 2 = 30$ per subnet:\n• 200.23.16.0/27, .32/27, .64/27, .96/27, .128/27, .160/27, .192/27, .224/27.\n2. Using $2^{32-n} - 2 \\ge H$:\n• (a) 14 hosts → $2^4 - 2 = 14 \\Rightarrow$ **/28**\n• (b) 30 hosts → $2^5 - 2 = 30 \\Rightarrow$ **/27**\n• (c) 31 hosts → exceeds 30! Need $2^6 - 2 = 62 \\Rightarrow$ **/26**\n• (d) 70 hosts → exceeds 62! Need $2^7 - 2 = 126 \\Rightarrow$ **/25**",
            vi: "1. $8 = 2^3$ → mượn 3 bit host → mask mới **/27** (255.255.255.224), bước nhảy $2^5 = 32$, số host dùng được $= 32 - 2 = 30$ mỗi subnet:\n• 200.23.16.0/27, .32/27, .64/27, .96/27, .128/27, .160/27, .192/27, .224/27.\n2. Áp dụng $2^{32-n} - 2 \\ge H$:\n• (a) 14 host → $2^4 - 2 = 14 \\Rightarrow$ **/28**\n• (b) 30 host → $2^5 - 2 = 30 \\Rightarrow$ **/27**\n• (c) 31 host → vượt 30! Cần $2^6 - 2 = 62 \\Rightarrow$ **/26**\n• (d) 70 host → vượt 62! Cần $2^7 - 2 = 126 \\Rightarrow$ **/25**"
          },
          commonMistakes: {
            en: "Forgetting the - 2 rule (network & broadcast addresses) — 31 hosts does NOT fit inside /27!",
            vi: "Quên trừ 2 (địa chỉ mạng & broadcast) — 31 host KHÔNG vừa trong /27!"
          },
          rubric: [
            { id: "cn4_s1", pts: 0.65, text: { en: "Lists all 8 /27 subnets (.0, .32, ..., .224) with 30 usable hosts each", vi: "Liệt kê đủ 8 subnet /27 (.0, .32, ..., .224), mỗi mạng 30 host" } },
            { id: "cn4_s2", pts: 0.6, text: { en: "Correct masks: 14→/28, 30→/27, 31→/26, 70→/25", vi: "Mask đúng: 14→/28, 30→/27, 31→/26, 70→/25" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 5. CH 4: FRAGMENTATION, CIDR LPM & STATIC ROUTING
    // =========================================================================
    {
      id: "cn_ch4_frag_cidr",
      semester: "Ch 4",
      sourceStatus: "verified_lecturer",
      totalPoints: 4.0,
      title: {
        en: "Ch 4: Fragmentation, CIDR LPM & Static Routing",
        vi: "Ch 4: Phân mảnh IP, LPM & Định tuyến tĩnh"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 4 (p20 Fragmentation example, p58 CIDR LPM Exercise, and p58 Static Routing topology).",
        vi: "Trích từ New Slide Chương 4 (ví dụ phân mảnh p20, bài tập LPM p58 và bài tập bảng định tuyến tĩnh p58)."
      },
      prompt: {
        en: "Three core forwarding exam problems directly from the Chapter 4 lecture slides.",
        vi: "Ba dạng bài tự luận trọng tâm về chuyển tiếp gói IP trong slide Chương 4."
      },
      parts: [
        {
          id: "p1_frag",
          label: { en: "p20: IPv4 Fragmentation", vi: "p20: Phân mảnh IPv4" },
          points: 1.0,
          prompt: {
            en: "An IPv4 packet has total length $4020\\text{ bytes}$ (20-byte header, $4000\\text{ bytes}$ payload), ID = x. It traverses a link with $\\text{MTU} = 1500\\text{ bytes}$. Calculate Total Length, ID, MF (fragflag), and Offset for every fragment.",
            vi: "Một gói IPv4 tổng chiều dài $4020\\text{ byte}$ (header 20 byte, payload $4000\\text{ byte}$), ID = x, đi qua đường truyền $\\text{MTU} = 1500\\text{ byte}$. Tính Total Length, ID, MF (fragflag) và Offset cho từng mảnh."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Max payload per fragment $= \\lfloor (1500 - 20) / 8 \\rfloor \\times 8 = 1480\\text{ bytes}$ (already a multiple of 8).\n• **Fragment 1:** bytes 0..1479 → Length = 1500, ID = x, MF = 1, Offset = 0 / 8 = 0.\n• **Fragment 2:** bytes 1480..2959 → Length = 1500, ID = x, MF = 1, Offset = 1480 / 8 = 185.\n• **Fragment 3:** bytes 2960..3999 (1040 B data) → Length = 1040 + 20 = 1060, ID = x, MF = 0, Offset = 2960 / 8 = 370.",
            vi: "Payload tối đa mỗi mảnh $= \\lfloor (1500 - 20) / 8 \\rfloor \\times 8 = 1480\\text{ byte}$ (chia hết cho 8).\n• **Mảnh 1:** byte 0..1479 → Length = 1500, ID = x, MF = 1, Offset = 0/8 = 0.\n• **Mảnh 2:** byte 1480..2959 → Length = 1500, ID = x, MF = 1, Offset = 1480/8 = 185.\n• **Mảnh 3:** byte 2960..3999 (1040 B dữ liệu) → Length = 1060, ID = x, MF = 0, Offset = 2960/8 = 370."
          },
          commonMistakes: {
            en: "Forgetting that Offset is measured in 8-byte units (not bytes) or adding the header into the payload offset.",
            vi: "Quên chia offset cho 8 (đơn vị 8 byte), hoặc cộng cả header 20 byte vào offset."
          },
          rubric: [
            { id: "cn4_f1", pts: 0.35, text: { en: "Fragment 1: len=1500, MF=1, offset=0", vi: "Mảnh 1: len=1500, MF=1, offset=0" } },
            { id: "cn4_f2", pts: 0.35, text: { en: "Fragment 2: len=1500, MF=1, offset=185", vi: "Mảnh 2: len=1500, MF=1, offset=185" } },
            { id: "cn4_f3", pts: 0.3, text: { en: "Fragment 3: len=1060, MF=0, offset=370", vi: "Mảnh 3: len=1060, MF=0, offset=370" } }
          ]
        },
        {
          id: "p2_lpm",
          label: { en: "p58: CIDR LPM", vi: "p58: So khớp tiền tố dài nhất" },
          points: 1.5,
          prompt: {
            en: "A router has this CIDR forwarding table:\n• 135.46.56.0/22 → Interface 0\n• 135.46.60.0/22 → Interface 1\n• 192.53.40.0/23 → Router 1\n• default → Router 2\n\nDetermine the next hop for packets destined to:\n(a) 135.46.63.10\n(b) 135.46.57.14\n(c) 135.46.52.2\n(d) 192.53.40.7\n(e) 192.53.56.7",
            vi: "Một router có bảng định tuyến CIDR sau:\n• 135.46.56.0/22 → Interface 0\n• 135.46.60.0/22 → Interface 1\n• 192.53.40.0/23 → Router 1\n• default → Router 2\n\nXác định chặng kế tiếp (next hop) cho từng địa chỉ đích:\n(a) 135.46.63.10\n(b) 135.46.57.14\n(c) 135.46.52.2\n(d) 192.53.40.7\n(e) 192.53.56.7"
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Ranges covered:\n• 135.46.56.0/22 = 135.46.56.0 .. 135.46.59.255 (3rd octet 001110xx)\n• 135.46.60.0/22 = 135.46.60.0 .. 135.46.63.255 (3rd octet 001111xx)\n• 192.53.40.0/23 = 192.53.40.0 .. 192.53.41.255 (3rd octet 0010100x)\n\nResults:\n• (a) 135.46.63.10 → **Interface 1**\n• (b) 135.46.57.14 → **Interface 0**\n• (c) 135.46.52.2 → **Router 2 (default)**\n• (d) 192.53.40.7 → **Router 1**\n• (e) 192.53.56.7 → **Router 2 (default)**",
            vi: "Dải địa chỉ tương ứng:\n• 135.46.56.0/22 = 135.46.56.0 .. 135.46.59.255 (octet 3: 001110xx)\n• 135.46.60.0/22 = 135.46.60.0 .. 135.46.63.255 (octet 3: 001111xx)\n• 192.53.40.0/23 = 192.53.40.0 .. 192.53.41.255 (octet 3: 0010100x)\n\nKết quả:\n• (a) 135.46.63.10 → **Interface 1**\n• (b) 135.46.57.14 → **Interface 0**\n• (c) 135.46.52.2 → **Router 2 (default)**\n• (d) 192.53.40.7 → **Router 1**\n• (e) 192.53.56.7 → **Router 2 (default)**"
          },
          commonMistakes: {
            en: "Misreading /22 as covering 8 subnets instead of 4 values of the 3rd octet ($2^{24-22} = 4$).",
            vi: "Nhầm /22 chiếm 8 giá trị ở octet thứ 3 thay vì $2^{24-22} = 4$."
          },
          rubric: [
            { id: "cn4_l1", pts: 0.3, text: { en: "(a) Interface 1", vi: "(a) Interface 1" } },
            { id: "cn4_l2", pts: 0.3, text: { en: "(b) Interface 0", vi: "(b) Interface 0" } },
            { id: "cn4_l3", pts: 0.3, text: { en: "(c) Router 2 (default)", vi: "(c) Router 2 (default)" } },
            { id: "cn4_l4", pts: 0.3, text: { en: "(d) Router 1", vi: "(d) Router 1" } },
            { id: "cn4_l5", pts: 0.3, text: { en: "(e) Router 2 (default)", vi: "(e) Router 2 (default)" } }
          ]
        },
        {
          id: "p3_static",
          label: { en: "p58: Static Tables (B, C, D)", vi: "p58: Bảng định tuyến B, C, D" },
          points: 1.5,
          prompt: {
            en: "Given the topology below, write the complete static routing tables for routers **B**, **C**, and **D** so every host can reach every other subnet and the Internet (via router X).",
            vi: "Cho sơ đồ mạng dưới đây. Lập bảng định tuyến tĩnh cho các router **B**, **C**, và **D** để mọi host giao tiếp được với nhau và ra Internet (qua router X)."
          },
          promptDiagram: "images/written_cn/ch4_static_routing.svg",
          diagram: null,
          modelAnswer: {
            en: "• **Router B:**\n  - 155.0.0.0/8 → Direct (local LAN)\n  - 133.133.0.0/16 → Next hop C\n  - 203.203.203.0/24 → Next hop D\n  - 0.0.0.0/0 (default) → Next hop D\n\n• **Router C:**\n  - 133.133.0.0/16 → Direct (local LAN)\n  - 155.0.0.0/8 → Next hop B\n  - 203.203.203.0/24 → Next hop D\n  - 0.0.0.0/0 (default) → Next hop D\n\n• **Router D:**\n  - 203.203.203.0/24 → Direct (local LAN)\n  - 155.0.0.0/8 → Next hop B\n  - 133.133.0.0/16 → Next hop C\n  - 0.0.0.0/0 (default) → Next hop X (Internet)",
            vi: "• **Router B:**\n  - 155.0.0.0/8 → Trực tiếp (Direct)\n  - 133.133.0.0/16 → Qua C\n  - 203.203.203.0/24 → Qua D\n  - 0.0.0.0/0 (default) → Qua D\n\n• **Router C:**\n  - 133.133.0.0/16 → Trực tiếp (Direct)\n  - 155.0.0.0/8 → Qua B\n  - 203.203.203.0/24 → Qua D\n  - 0.0.0.0/0 (default) → Qua D\n\n• **Router D:**\n  - 203.203.203.0/24 → Trực tiếp (Direct)\n  - 155.0.0.0/8 → Qua B\n  - 133.133.0.0/16 → Qua C\n  - 0.0.0.0/0 (default) → Qua X (Internet)"
          },
          commonMistakes: {
            en: "Forgetting the default route 0.0.0.0/0 on B and C pointing to D, or pointing B's Internet traffic through C unnecessarily when B has a direct link to D.",
            vi: "Quên route mặc định 0.0.0.0/0 trên B và C trỏ tới D, hoặc đẩy lưu lượng Internet từ B vòng qua C dù B nối thẳng tới D."
          },
          rubric: [
            { id: "cn4_rb", pts: 0.5, text: { en: "Router B table correct (direct 155/8, C→133.133/16, D→203.203.203/24 & default)", vi: "Bảng Router B chính xác (kể cả default → D)" } },
            { id: "cn4_rc", pts: 0.5, text: { en: "Router C table correct (direct 133.133/16, B→155/8, D→203.203.203/24 & default)", vi: "Bảng Router C chính xác (kể cả default → D)" } },
            { id: "cn4_rd", pts: 0.5, text: { en: "Router D table correct (direct 203.203.203/24, B→155/8, C→133.133/16, default → X)", vi: "Bảng Router D chính xác (default → X)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 6. CH 4: DIJKSTRA & DISTANCE-VECTOR ROUTING
    // =========================================================================
    {
      id: "cn_ch4_routing_algos",
      semester: "Ch 4",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.5,
      title: {
        en: "Ch 4: Dijkstra & Distance-Vector Routing",
        vi: "Ch 4: Thuật toán Dijkstra & Distance-Vector"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 4 (p67 Dijkstra example #137 and p73–74 DV computation #149–150).",
        vi: "Trích từ New Slide Chương 4 (ví dụ Dijkstra p67 #137 và tính DV p73–74 #149–150)."
      },
      prompt: {
        en: "Complete both step-by-step routing algorithm tables directly from Chapter 4.",
        vi: "Hoàn thành bảng tính từng bước cho hai thuật toán định tuyến chính của Chương 4."
      },
      parts: [
        {
          id: "p1_dijkstra",
          label: { en: "p67: Dijkstra from u", vi: "p67: Dijkstra từ nút u" },
          points: 2.0,
          prompt: {
            en: "Run Dijkstra's Link-State algorithm starting from source node **u** on the graph below. Show N', D(v),p(v) through D(z),p(z) at each step, and state the final shortest path & cost from u to z.",
            vi: "Chạy thuật toán Dijkstra bắt đầu từ nút nguồn **u** trên đồ thị dưới đây. Ghi rõ N', D(v),p(v) đến D(z),p(z) qua từng bước và nêu đường đi ngắn nhất + chi phí từ u đến z."
          },
          promptDiagram: "images/written_cn/ch4_dijkstra.svg",
          diagram: null,
          modelAnswer: {
            en: "Step-by-step table:\n• **Step 0** (N' = {u}): v=7,u | w=3,u | x=5,u | y=∞ | z=∞\n• **Step 1** (add w, N' = {u,w}): v=6,w | x=5,u | y=11,w | z=∞\n• **Step 2** (add x, N' = {u,w,x}): v=6,w | y=11,w | z=14,x\n• **Step 3** (add v, N' = {u,w,x,v}): y=10,v | z=14,x\n• **Step 4** (add y, N' = {u,w,x,v,y}): z=12,y\n• **Step 5** (add z, N' = {u,w,x,v,y,z}).\n\nShortest path from u to z: **u → w → v → y → z**, total cost $= 3 + 3 + 4 + 2 = 12$.",
            vi: "Bảng từng bước:\n• **Bước 0** (N' = {u}): v=7,u | w=3,u | x=5,u | y=∞ | z=∞\n• **Bước 1** (chọn w, N' = {u,w}): v=6,w | x=5,u | y=11,w | z=∞\n• **Bước 2** (chọn x, N' = {u,w,x}): v=6,w | y=11,w | z=14,x\n• **Bước 3** (chọn v, N' = {u,w,x,v}): y=10,v | z=14,x\n• **Bước 4** (chọn y, N' = {u,w,x,v,y}): z=12,y\n• **Bước 5** (chọn z, N' = {u,w,x,v,y,z}).\n\nĐường ngắn nhất từ u đến z: **u → w → v → y → z**, tổng chi phí $= 3 + 3 + 4 + 2 = 12$."
          },
          commonMistakes: {
            en: "Taking the direct hop u → x → z (cost 14) instead of relaxing through w → v → y (cost 12).",
            vi: "Chọn đường ít hop u → x → z (chi phí 14) thay vì đường chi phí thấp nhất u → w → v → y → z (chi phí 12)."
          },
          rubric: [
            { id: "cn4_d1", pts: 0.5, text: { en: "Correct visitation order: u, w, x, v, y, z", vi: "Đúng thứ tự chọn nút: u, w, x, v, y, z" } },
            { id: "cn4_d2", pts: 0.8, text: { en: "All relaxation steps accurate (v→6,w; y→10,v; z→12,y)", vi: "Cập nhật đúng tất cả các bước (v→6,w; y→10,v; z→12,y)" } },
            { id: "cn4_d3", pts: 0.7, text: { en: "Final shortest path u→w→v→y→z with cost = 12", vi: "Đường đi u→w→v→y→z với tổng chi phí = 12" } }
          ]
        },
        {
          id: "p2_dv",
          label: { en: "p73–74: DV Update at b", vi: "p73–74: Cập nhật DV tại b" },
          points: 1.5,
          prompt: {
            en: "On the 9-node grid below ($c(a,b)=8$, all other edges $=1$), at $t=1$ node **b** receives initial distance vectors from neighbors **a**, **c**, and **e**:\n• $D_a = (0, 8, \\infty, 1, \\infty, \\infty, \\infty, \\infty, \\infty)$\n• $D_c = (\\infty, 1, 0, \\infty, \\infty, 1, \\infty, \\infty, \\infty)$\n• $D_e = (\\infty, 1, \\infty, 1, 0, 1, \\infty, 1, \\infty)$\nUsing Bellman-Ford $D_b(y) = \\min_{v \\in \\{a,c,e\\}}\\{c_{b,v} + D_v(y)\\}$, compute node **b**'s updated distance vector $D_b(a..i)$.",
            vi: "Trên lưới 9 nút dưới đây ($c(a,b)=8$, mọi cạnh khác $=1$), tại $t=1$ nút **b** nhận vector khoảng cách ban đầu từ các láng giềng **a**, **c**, và **e**:\n• $D_a = (0, 8, \\infty, 1, \\infty, \\infty, \\infty, \\infty, \\infty)$\n• $D_c = (\\infty, 1, 0, \\infty, \\infty, 1, \\infty, \\infty, \\infty)$\n• $D_e = (\\infty, 1, \\infty, 1, 0, 1, \\infty, 1, \\infty)$\nÁp dụng phương trình Bellman-Ford, tính vector khoảng cách mới $D_b(a..i)$ của nút **b**."
          },
          promptDiagram: "images/written_cn/ch4_dv_grid.svg",
          diagram: null,
          modelAnswer: {
            en: "Direct link costs from b: $c_{b,a}=8$, $c_{b,c}=1$, $c_{b,e}=1$.\n• $D_b(a) = \\min(8+0, 1+\\infty, 1+\\infty) = 8$\n• $D_b(b) = 0$\n• $D_b(c) = \\min(8+\\infty, 1+0, 1+\\infty) = 1$\n• $D_b(d) = \\min(8+1, 1+\\infty, 1+1) = 2$ (via e)\n• $D_b(e) = \\min(8+\\infty, 1+\\infty, 1+0) = 1$\n• $D_b(f) = \\min(8+\\infty, 1+1, 1+1) = 2$ (via c or e)\n• $D_b(g) = \\infty$\n• $D_b(h) = \\min(8+\\infty, 1+\\infty, 1+1) = 2$ (via e)\n• $D_b(i) = \\infty$\nResult: $D_b = (8, 0, 1, 2, 1, 2, \\infty, 2, \\infty)$.",
            vi: "Chi phí cạnh trực tiếp từ b: $c_{b,a}=8$, $c_{b,c}=1$, $c_{b,e}=1$.\n• $D_b(a) = \\min(8+0, 1+\\infty, 1+\\infty) = 8$\n• $D_b(b) = 0$\n• $D_b(c) = \\min(8+\\infty, 1+0, 1+\\infty) = 1$\n• $D_b(d) = \\min(8+1, 1+\\infty, 1+1) = 2$ (qua e)\n• $D_b(e) = 1$\n• $D_b(f) = \\min(1+1, 1+1) = 2$ (qua c hoặc e)\n• $D_b(g) = \\infty$\n• $D_b(h) = 1 + 1 = 2$ (qua e)\n• $D_b(i) = \\infty$\nKết quả: $D_b = (8, 0, 1, 2, 1, 2, \\infty, 2, \\infty)$."
          },
          commonMistakes: {
            en: "Forgetting to add the neighbor edge cost $c_{b,v}$ (especially $c_{b,a}=8$) before taking the minimum, or expecting g and i to be reachable in 1 iteration.",
            vi: "Quên cộng chi phí cạnh nối trực tiếp $c_{b,v}$ (nhất là $c_{b,a}=8$) trước khi lấy min, hoặc tưởng g và i đã tới được ngay ở bước 1."
          },
          rubric: [
            { id: "cn4_dv1", pts: 0.5, text: { en: "Sets up Bellman-Ford equation using c(b,a)=8, c(b,c)=1, c(b,e)=1", vi: "Viết đúng công thức Bellman-Ford với c(b,a)=8, c(b,c)=1, c(b,e)=1" } },
            { id: "cn4_dv2", pts: 0.6, text: { en: "Computes D_b(d)=2, D_b(f)=2, D_b(h)=2 correctly", vi: "Tính đúng D_b(d)=2, D_b(f)=2, D_b(h)=2" } },
            { id: "cn4_dv3", pts: 0.4, text: { en: "Keeps D_b(g)=∞, D_b(i)=∞ and D_b(a)=8", vi: "Giữ đúng D_b(g)=∞, D_b(i)=∞ và D_b(a)=8" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 7. CH 5: SELECTIVE REPEAT DILEMMA & TCP WINDOW TIMING
    // =========================================================================
    {
      id: "cn_ch5_tcp_sr",
      semester: "Ch 5",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.0,
      title: {
        en: "Ch 5: Selective Repeat Dilemma & TCP Window Timing",
        vi: "Ch 5: Nghịch lý Selective Repeat & Thời gian truyền TCP"
      },
      sourceNote: {
        en: "Extracted from New Slide Chapter 5 (p25 Selective Repeat Dilemma and p43 TCP Exercise).",
        vi: "Trích từ New Slide Chương 5 (nghịch lý Selective Repeat p25 và bài tập TCP p43)."
      },
      prompt: {
        en: "Two classic Transport Layer exam problems: preventing sequence-number wrap ambiguity in Selective Repeat, and TCP fixed-window transmission timing.",
        vi: "Hai bài tập tự luận kinh điển của tầng Giao vận: tránh nhập nhằng số thứ tự trong Selective Repeat và tính thời gian truyền TCP với cửa sổ cố định."
      },
      parts: [
        {
          id: "p1_sr",
          label: { en: "p25: SR Window Rule", vi: "p25: Điều kiện cửa sổ SR" },
          points: 1.0,
          prompt: {
            en: "In Selective Repeat with sequence numbers {0, 1, 2, 3} (4 numbers, $k=2$ bits) and window size $W = 3$:\n1. Explain why the receiver cannot distinguish a retransmitted pkt0 from a new pkt0 if all ACKs are lost.\n2. State the general inequality relating sequence number space size $2^k$ and window sizes ($W_S, W_R$).",
            vi: "Trong Selective Repeat với dãy số thứ tự {0, 1, 2, 3} (4 số, $k=2$ bit) và kích thước cửa sổ $W = 3$:\n1. Giải thích vì sao bên nhận không phân biệt được gói pkt0 gửi lại với pkt0 mới khi mất toàn bộ ACK.\n2. Nêu bất đẳng thức tổng quát giữa không gian số thứ tự $2^k$ và kích thước cửa sổ ($W_S, W_R$)."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "1. After receiving pkt0, pkt1, pkt2, the receiver advances its window to [3, 0, 1]. Because the receiver cannot observe the sender's state, it sees the exact same incoming state whether all 3 ACKs were lost (sender retransmits old pkt0) or all 3 ACKs arrived (sender sends brand-new pkt0 from the next cycle). Since 0 overlaps both the old and new windows, the duplicate old pkt0 is falsely accepted as new data.\n2. General rule to prevent window overlap: $$W_S + W_R \\le 2^k$$ When $W_S = W_R = W$, the window size must be at most half the sequence number space: $W \\le 2^{k-1}$ (so for 4 seq numbers, max valid $W = 2$).",
            vi: "1. Sau khi nhận pkt0, pkt1, pkt2, bên nhận trượt cửa sổ sang [3, 0, 1]. Do không thấy trạng thái bên gửi, bên nhận không phân biệt được trường hợp mất sạch ACK (bên gửi phát lại pkt0 cũ) với trường hợp ACK đã tới (bên gửi phát pkt0 mới của chu kỳ sau). Số 0 bị chồng lấp giữa cửa sổ cũ và mới nên pkt0 cũ bị nhận nhầm là dữ liệu mới.\n2. Điều kiện tổng quát tránh chồng lấp: $$W_S + W_R \\le 2^k$$ Khi $W_S = W_R = W$, kích thước cửa sổ tối đa bằng một nửa không gian số thứ tự: $W \\le 2^{k-1}$ (với 4 số thứ tự thì $W_{\\max} = 2$)."
          },
          commonMistakes: {
            en: "Giving the Go-Back-N rule ($W \\le 2^k - 1$) instead of Selective Repeat's stricter half-space rule ($W \\le 2^{k-1}$).",
            vi: "Nhầm quy tắc của Go-Back-N ($W \\le 2^k - 1$) với quy tắc chặt hơn của Selective Repeat ($W \\le 2^{k-1}$)."
          },
          rubric: [
            { id: "cn5_sr1", pts: 0.5, text: { en: "Explains receiver window [3,0,1] overlap causing old pkt0 to be mistaken for new pkt0", vi: "Giải thích đúng cửa sổ [3,0,1] chồng lấp khiến pkt0 cũ bị hiểu nhầm là mới" } },
            { id: "cn5_sr2", pts: 0.5, text: { en: "States $W_S + W_R \\le 2^k$ (and $W \\le 2^{k-1} = 2$ for 4 seq #s)", vi: "Nêu đúng $W_S + W_R \\le 2^k$ (và $W \\le 2^{k-1} = 2$)" } }
          ]
        },
        {
          id: "p2_tcp",
          label: { en: "p43: TCP Window Timing", vi: "p43: Thời gian truyền TCP" },
          points: 2.0,
          prompt: {
            en: "Transmit a file $O = 100\\text{ KB}$ ($100{,}000\\text{ B}$ decimal) over TCP with segment size $S = 536\\text{ bytes}$ and $\\text{RTT} = 3\\text{ ms}$. Assume fixed congestion window $W$.\nFor **both** $R = 20\\text{ Mbps}$ and $R = 100\\text{ Mbps}$, calculate:\n1. Transmission time if $W = 1$ (stop-and-wait).\n2. Transmission time if $W = 7$.\n3. Minimum window $W_{\\min}$ for continuous sending and minimum total transmission time.",
            vi: "Truyền tệp $O = 100\\text{ KB}$ ($100{,}000\\text{ B}$) qua TCP với kích thước segment $S = 536\\text{ byte}$, $\\text{RTT} = 3\\text{ ms}$ và cửa sổ $W$ cố định.\nTính cho **cả hai** trường hợp $R = 20\\text{ Mbps}$ và $R = 100\\text{ Mbps}$:\n1. Thời gian truyền khi $W = 1$ (stop-and-wait).\n2. Thời gian truyền khi $W = 7$.\n3. Cửa sổ tối thiểu $W_{\\min}$ để gửi liên tục và thời gian truyền tối thiểu."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "Number of segments: $N = \\lceil 100{,}000 / 536 \\rceil = 187$ segments (note: $102{,}400\\text{ B} \\Rightarrow 192$ segments).\n**Case A: $R = 20\\text{ Mbps}$** ($t_s = 536 \\times 8 / 20\\times 10^6 = 0.2144\\text{ ms}$):\n1. $W=1$: $187 t_s + 186\\,\\text{RTT} = 40.09 + 558 = 598.09\\text{ ms}$ ($601.09\\text{ ms}$ incl. last ACK).\n2. $W=7$: $7 t_s = 1.50\\text{ ms} < 3\\text{ ms}$. $187 = 26 \\times 7 + 5$ (27 rounds) → $26(3 + 0.2144) + 5(0.2144) = 84.65\\text{ ms}$.\n3. No-wait: $W \\ge \\frac{3\\text{ ms}}{0.2144\\text{ ms}} + 1 = 14.99 \\Rightarrow W_{\\min} = 15$. Min time $\\approx O/R + \\text{RTT} = 40 + 3 = 43.00\\text{ ms}$.\n\n**Case B: $R = 100\\text{ Mbps}$** ($t_s = 536 \\times 8 / 100\\times 10^6 = 0.04288\\text{ ms}$):\n1. $W=1$: $187 t_s + 186\\,\\text{RTT} = 8.02 + 558 = 566.02\\text{ ms}$ ($569.02\\text{ ms}$ incl. last ACK).\n2. $W=7$: $7 t_s = 0.30\\text{ ms} < 3\\text{ ms}$ → $26(3 + 0.04288) + 5(0.04288) = 79.33\\text{ ms}$.\n3. No-wait: $W \\ge \\frac{3\\text{ ms}}{0.04288\\text{ ms}} + 1 = 70.96 \\Rightarrow W_{\\min} = 71$. Min time $\\approx 8 + 3 = 11.00\\text{ ms}$.\n\n*(Note: slide #92 in the PDF has a typo substituting 100 ms instead of RTT = 3 ms into the formula — always use RTT = 3 ms from the prompt!)*",
            vi: "Số segment: $N = \\lceil 100{,}000 / 536 \\rceil = 187$ segment (nếu dùng $102{,}400\\text{ B} \\Rightarrow 192$).\n**Trường hợp A: $R = 20\\text{ Mbps}$** ($t_s = 0.2144\\text{ ms}$):\n1. $W=1$: $187 t_s + 186\\,\\text{RTT} = 598.09\\text{ ms}$ ($601.09\\text{ ms}$ gồm ACK cuối).\n2. $W=7$: $7 t_s = 1.50\\text{ ms} < 3\\text{ ms}$, $187 = 26 \\times 7 + 5$ → $26(3 + 0.2144) + 5(0.2144) = 84.65\\text{ ms}$.\n3. Gửi liên tục: $W \\ge 3 / 0.2144 + 1 = 14.99 \\Rightarrow W_{\\min} = 15$; $T_{\\min} \\approx 40 + 3 = 43.00\\text{ ms}$.\n\n**Trường hợp B: $R = 100\\text{ Mbps}$** ($t_s = 0.04288\\text{ ms}$):\n1. $W=1$: $566.02\\text{ ms}$ ($569.02\\text{ ms}$ gồm ACK cuối).\n2. $W=7$: $7 t_s = 0.30\\text{ ms} < 3\\text{ ms}$ → $26(3 + 0.04288) + 5(0.04288) = 79.33\\text{ ms}$.\n3. Gửi liên tục: $W \\ge 3 / 0.04288 + 1 = 70.96 \\Rightarrow W_{\\min} = 71$; $T_{\\min} \\approx 8 + 3 = 11.00\\text{ ms}$.\n\n*(Lưu ý: slide #92 trong PDF bị gõ nhầm 100 ms thay cho RTT = 3 ms — phải dùng RTT = 3 ms theo đề!)*"
          },
          commonMistakes: {
            en: "Blindly copying the 100 ms typo from slide #92 instead of RTT = 3 ms, or forgetting to round up N = ceil(O/S) and W_min.",
            vi: "Chép nhầm lỗi gõ 100 ms ở slide #92 thay vì RTT = 3 ms của đề, hoặc quên làm tròn lên khi tính N và W_min."
          },
          rubric: [
            { id: "cn5_t1", pts: 0.6, text: { en: "Computes N=187 segments and t_s for both 20 Mbps and 100 Mbps", vi: "Tính đúng N=187 segment và t_s cho 20 Mbps & 100 Mbps" } },
            { id: "cn5_t2", pts: 0.7, text: { en: "Correct W=1 and W=7 times for both rates (~598/84.65 ms & ~566/79.33 ms)", vi: "Đúng thời gian W=1 và W=7 ở cả 2 tốc độ" } },
            { id: "cn5_t3", pts: 0.7, text: { en: "Correct W_min (15 and 71) and minimum total times (43 ms & 11 ms)", vi: "Đúng W_min (15 và 71) cùng thời gian tối thiểu (43 ms & 11 ms)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 8. CH 6: WEB CACHING UTILIZATION & DELAY
    // =========================================================================
    {
      id: "cn_ch6_web_cache",
      semester: "Ch 6",
      sourceStatus: "verified_lecturer",
      totalPoints: 3.0,
      title: {
        en: "Ch 6: Web Caching Utilization & Delay",
        vi: "Ch 6: Hiệu năng Web Cache (Độ sử dụng & Độ trễ)"
      },
      sourceNote: {
        en: "Extracted from Old Slide Chapter 6 — Application Layer (slides s52–s55 Caching Example).",
        vi: "Trích từ Old Slide Chương 6 — Tầng Ứng dụng (ví dụ Web Cache slides s52–s55)."
      },
      prompt: {
        en: "An institutional network (1 Gbps LAN) connects to the public Internet via an access link. Average Web object size $= 100{,}000\\text{ bits}$, average browser request rate $= 15\\text{ req/s}$ (so total data rate $= 1.50\\text{ Mbps}$), and round-trip Internet delay from the router to origin servers $= 2\\text{ s}$.",
        vi: "Một mạng nội bộ (LAN 1 Gbps) kết nối Internet qua đường truy cập. Kích thước đối tượng Web trung bình $= 100{,}000\\text{ bit}$, tốc độ yêu cầu trung bình $= 15\\text{ req/s}$ (lưu lượng $= 1.50\\text{ Mbps}$), và độ trễ RTT từ router ra máy chủ gốc $= 2\\text{ s}$."
      },
      parts: [
        {
          id: "p1_base",
          label: { en: "s52–53: Baseline vs Upgrade", vi: "s52–53: Mặc định vs Nâng băng thông" },
          points: 1.25,
          prompt: {
            en: "1. With a $1.54\\text{ Mbps}$ access link, compute LAN utilization and access-link utilization. Explain why end-to-end delay explodes.\n2. If the link is upgraded to $154\\text{ Mbps}$, what is the new access-link utilization and approximate end-to-end delay?",
            vi: "1. Với đường truy cập $1.54\\text{ Mbps}$, tính độ sử dụng LAN và đường truy cập. Giải thích vì sao độ trễ đầu-cuối tăng vọt.\n2. Nếu nâng cấp đường truyền lên $154\\text{ Mbps}$, tính lại độ sử dụng và độ trễ xấp xỉ."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "1. **Baseline ($1.54\\text{ Mbps}$):**\n• LAN utilization $= 1.50 / 1000 = 0.0015$ ($0.15\\%$).\n• Access-link utilization $= 1.50 / 1.54 \\approx 0.974$ ($97\\%$).\nBecause utilization approaches 1, queuing delay grows rapidly (minutes!), dominating the 2 s Internet delay.\n2. **Upgrade ($154\\text{ Mbps}$):**\n• Access-link utilization $= 1.50 / 154 \\approx 0.0097$ ($0.97\\%$).\n• End-to-end delay $\\approx 2\\text{ s} + \\text{msecs} + \\mu\\text{secs} \\approx 2.01\\text{ s}$ (expensive upgrade).",
            vi: "1. **Cơ sở ($1.54\\text{ Mbps}$):**\n• Độ sử dụng LAN $= 1.50 / 1000 = 0.0015$ ($0.15\\%$).\n• Độ sử dụng đường truy cập $= 1.50 / 1.54 \\approx 0.974$ ($97\\%$).\nVì hệ số sử dụng xấp xỉ 1 nên độ trễ hàng đợi tăng vọt (lên hàng phút).\n2. **Nâng cấp ($154\\text{ Mbps}$):**\n• Độ sử dụng đường truy cập $= 1.50 / 154 \\approx 0.0097$ ($0.97\\%$).\n• Độ trễ $\\approx 2\\text{ s} + \\text{ms} \\approx 2.01\\text{ s}$ (tốn kém)."
          },
          commonMistakes: {
            en: "Calculating utilization with request count (15) instead of total bit rate ($15 \\times 100\\text{ kbit} = 1.50\\text{ Mbps}$).",
            vi: "Lấy trực tiếp số request (15) thay vì lưu lượng bit ($15 \\times 100\\text{ kbit} = 1.50\\text{ Mbps}$)."
          },
          rubric: [
            { id: "cn6_b1", pts: 0.65, text: { en: "Baseline: LAN 0.15%, access 97% (explains queuing delay blow-up)", vi: "Cơ sở: LAN 0.15%, access 97% (giải thích trễ hàng đợi)" } },
            { id: "cn6_b2", pts: 0.6, text: { en: "Upgraded 154 Mbps: access 0.97%, delay ≈ 2.01 s", vi: "Nâng cấp 154 Mbps: access 0.97%, trễ ≈ 2.01 s" } }
          ]
        },
        {
          id: "p2_cache",
          label: { en: "s54–55: Local Web Cache", vi: "s54–55: Lắp đặt Web Cache" },
          points: 1.75,
          prompt: {
            en: "Instead of upgrading the link (keep $1.54\\text{ Mbps}$), install a local Web cache with hit rate $0.4$ (40% served locally from cache in $\\sim 1\\text{ ms}$; 60% fetched from origin servers with delay $\\approx 2.01\\text{ s}$). Calculate:\n1. Data rate on the access link.\n2. New access-link utilization.\n3. Average end-to-end delay, and compare it against the 154 Mbps upgrade.",
            vi: "Thay vì nâng băng thông (giữ nguyên $1.54\\text{ Mbps}$), lắp đặt Web cache nội bộ với tỷ lệ hit $0.4$ (40% phục vụ tại chỗ trong $\\sim 1\\text{ ms}$; 60% lấy từ server gốc với trễ $\\approx 2.01\\text{ s}$). Tính:\n1. Lưu lượng trên đường truy cập.\n2. Độ sử dụng mới của đường truy cập.\n3. Độ trễ trung bình đầu-cuối và so sánh với phương án nâng lên 154 Mbps."
          },
          promptDiagram: null,
          diagram: null,
          modelAnswer: {
            en: "1. Access-link traffic $= 0.6 \\times 1.50\\text{ Mbps} = 0.90\\text{ Mbps}$.\n2. Access-link utilization $= 0.90 / 1.54 \\approx 0.584$ ($58\\%$) — low enough for negligible queuing delay.\n3. Average end-to-end delay:\n$$D_{\\text{avg}} = 0.6(2.01) + 0.4(0.001) \\approx 1.21\\text{ s}$$\nThis achieves **lower average delay** than the expensive $154\\text{ Mbps}$ link upgrade ($1.21\\text{ s} < 2.01\\text{ s}$) at a much lower cost.",
            vi: "1. Lưu lượng qua đường truy cập $= 0.6 \\times 1.50\\text{ Mbps} = 0.90\\text{ Mbps}$.\n2. Độ sử dụng đường truy cập $= 0.90 / 1.54 \\approx 0.584$ ($58\\%$) — độ trễ hàng đợi không đáng kể.\n3. Độ trễ trung bình:\n$$D_{\\text{avg}} = 0.6(2.01) + 0.4(0.001) \\approx 1.21\\text{ s}$$\nGiải pháp này cho **độ trễ trung bình thấp hơn** cả nâng cấp lên $154\\text{ Mbps}$ ($1.21\\text{ s} < 2.01\\text{ s}$) với chi phí rẻ hơn nhiều."
          },
          commonMistakes: {
            en: "Multiplying origin traffic by hit rate 0.4 instead of miss rate 1 - 0.4 = 0.6.",
            vi: "Nhân lưu lượng ra Internet với tỷ lệ hit 0.4 thay vì tỷ lệ miss 1 − 0.4 = 0.6."
          },
          rubric: [
            { id: "cn6_c1", pts: 0.5, text: { en: "Access-link data rate = 0.90 Mbps (using miss rate 0.6)", vi: "Lưu lượng đường truy cập = 0.90 Mbps (dùng miss rate 0.6)" } },
            { id: "cn6_c2", pts: 0.5, text: { en: "Utilization = 0.90 / 1.54 ≈ 0.58 (58%)", vi: "Độ sử dụng = 0.90 / 1.54 ≈ 0.58 (58%)" } },
            { id: "cn6_c3", pts: 0.75, text: { en: "Average delay ≈ 1.21 s (< 2.01 s upgrade) and cost conclusion", vi: "Độ trễ TB ≈ 1.21 s (< 2.01 s) và kết luận chi phí" } }
          ]
        }
      ]
    }
  ]
};
