const { DB_PATH, openDatabase } = require("../db/helpers");

const updates = [
  {
    ch: 2,
    n: 6,
    type: "multi",
    flag: "corrected",
    correctIndices: [1, 2], // B, C
    exp_rule_en:
      "Per IT4593_LectureNotes.pdf (Section 2.6, pp. 38–40, eq. 2.11) and Lec02E Slides 15–16:\n" +
      "- B is the exact average-power definition for a power signal.\n" +
      "- C is explicitly taught as a standard property (a periodic signal has average power equal to its single-period power, so $0 < P_g < \\infty$ and $E_g = \\infty$), consistent with Q2.16 Option A.",
    exp_rule_vi:
      "Theo IT4593_LectureNotes.pdf (Mục 2.6, tr. 38–40, công thức 2.11) và Lec02E Slide 15–16:\n" +
      "- B là công thức định nghĩa chính xác công suất trung bình của tín hiệu công suất.\n" +
      "- C là tính chất chuẩn trong bài giảng (tín hiệu tuần hoàn có công suất trung bình bằng công suất trên một chu kỳ, thỏa $0 < P_g < \\infty$ và $E_g = \\infty$), thống nhất với Câu 2.16 phương án A.",
    exp_wrong_en:
      "A: converse fails (non-periodic signals such as a nonzero constant, unit step $u(t)$, or stationary random noise are still power signals); D: false because energy and power signals are mutually exclusive ($E < \\infty \\Rightarrow P = 0$; $0 < P < \\infty \\Rightarrow E = \\infty$, p. 39).",
    exp_wrong_vi:
      "A: ngược mệnh đề (các tín hiệu không tuần hoàn như hằng số khác 0, hàm bước nhảy $u(t)$, hay nhiễu dừng vẫn là tín hiệu công suất); D: sai vì tập tín hiệu năng lượng và công suất rời nhau ($E < \\infty \\Rightarrow P = 0$; $0 < P < \\infty \\Rightarrow E = \\infty$, tr. 39).",
    exp_note_en:
      "CORRECTION vs single-choice key: updated from single [B] to multi [B, C] to match IT4593_LectureNotes.pdf pp. 38–40 and Q2.16. Mathematical caveat: C assumes standard nonzero bounded periodic signals (excluding the zero signal $x \\equiv 0$ with $P = 0$ and unbounded poles like $\\tan t$).",
    exp_note_vi:
      "Đính chính so với đáp án chọn 1: cập nhật từ chọn 1 [B] sang chọn nhiều [B, C] theo IT4593_LectureNotes.pdf tr. 38–40 và Câu 2.16. Lưu ý toán học: C xét các tín hiệu tuần hoàn hữu hạn khác 0 thông thường (loại trừ ngoại lệ $x \\equiv 0$ có $P = 0$ và tín hiệu có cực vô cực như $\\tan t$)."
  },
  {
    ch: 2,
    n: 9,
    type: "multi",
    flag: "corrected",
    correctIndices: [2, 3], // C, D
    exp_rule_en:
      "Per Theorem 2.1 (Nyquist–Shannon sampling theorem, eq. 2.4, p. 33), alias-free reconstruction requires:\n" +
      "$$f_s \\ge 2f_{\\max} = 2 \\times 16\\text{ kHz} = 32\\text{ kHz}.$$\n" +
      "Because $f_s = 16\\text{ kHz} < 32\\text{ kHz}$, Theorem 2.1 states explicitly that BOTH occur: aliasing (spectral overlap) happens (D), AND the original signal cannot be accurately reconstructed from the discrete samples (C).",
    exp_rule_vi:
      "Theo Định lý 2.1 (Nyquist–Shannon, công thức 2.4, tr. 33), điều kiện lấy mẫu để khôi phục chính xác tín hiệu là:\n" +
      "$$f_s \\ge 2f_{\\max} = 2 \\times 16\\text{ kHz} = 32\\text{ kHz}.$$\n" +
      "Vì $f_s = 16\\text{ kHz} < 32\\text{ kHz}$, Định lý 2.1 nêu rõ CẢ HAI hệ quả đều xảy ra: xuất hiện hiện tượng chồng phổ / nhiễu lấy mẫu (aliasing) (D), VÀ không thể khôi phục chính xác tín hiệu gốc từ các mẫu rời rạc (C).",
    exp_wrong_en:
      "A: impossible because spectral replicas overlap when $f_s < 2f_{\\max}$; B: false because sampling still yields a discrete sequence $s[n] = s(nT_s)$, just distorted by aliasing (not identically zero).",
    exp_wrong_vi:
      "A: sai vì các bản sao phổ bị chồng lấn khi $f_s < 2f_{\\max}$; B: sai vì quá trình lấy mẫu vẫn thu được dãy mẫu rời rạc $s[n] = s(nT_s)$, chỉ bị méo do chồng phổ chứ không bằng 0.",
    exp_note_en:
      "CORRECTION vs single-choice key: updated from single [D] to multi [C, D] per IT4593_LectureNotes.pdf Theorem 2.1 (p. 33), which states both consequences explicitly.",
    exp_note_vi:
      "Đính chính so với đáp án chọn 1: cập nhật từ chọn 1 [D] sang chọn nhiều [C, D] theo đúng Định lý 2.1 trong IT4593_LectureNotes.pdf (tr. 33)."
  },
  {
    ch: 3,
    n: 7,
    type: "multi",
    flag: "corrected",
    correctIndices: [0, 1, 2], // A, B, C
    exp_rule_en:
      "Binary labeling handles the 1-to-1 bijection $e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ between $k$-bit vectors and constellation signals (B), commonly using Gray labeling to minimize bit errors on adjacent-symbol confusion (A). The pulse shaper shapes the physical transmitted waveform to occupy suitable bandwidth and mitigate ISI (C).",
    exp_rule_vi:
      "Gán nhãn nhị phân thực hiện phép song ánh 1–1 $e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ giữa các vector $k$-bit và tín hiệu trong chùm $\\mathcal{M}$ (B), thường kết hợp gán nhãn Gray để giảm số bit sai khi nhầm lẫn ký hiệu lân cận (A). Bộ tạo dạng xung định hình dạng sóng vật lý truyền đi có băng thông phù hợp và hạn chế ISI (C).",
    exp_wrong_en:
      "D: mapping binary data to signal symbols/analog waveforms is the role of binary labeling and modulation, not the pulse shaper itself.",
    exp_wrong_vi:
      "D: việc ánh xạ dữ liệu nhị phân sang ký hiệu/tín hiệu tương tự là vai trò của khối gán nhãn và điều chế, không phải chức năng riêng của bộ tạo dạng xung.",
    exp_note_en:
      "CORRECTION vs Daotao.ai PDF: the original PDF also ticked D, but strictly per IT4593_LectureNotes.pdf (Sections 3.6–3.7, pp. 58–64), only A, B, and C are correct.",
    exp_note_vi:
      "Đính chính so với PDF Daotao.ai: bản PDF gốc có chọn thêm D, nhưng xét chặt chẽ theo IT4593_LectureNotes.pdf (Mục 3.6–3.7, tr. 58–64), chỉ có A, B và C đúng."
  },
  {
    ch: 3,
    n: 9,
    type: "multi",
    flag: "corrected",
    correctIndices: [1, 2], // B, C
    exp_rule_en:
      "Per Section 3.6 (eq. 3.13, p. 58), binary/Hamming labeling for $m = 4 \\Rightarrow k = 2$ bits is ANY 1-to-1 bijection $e: \\mathbb{H}_2 \\leftrightarrow \\mathcal{M}$:\n" +
      "- B ($10, 11, 01, 00$) is a valid 1-to-1 bijection that also satisfies cyclic Gray coding (every adjacent pair has $d_H = 1$).\n" +
      "- C ($00, 01, 10, 11$) is also a valid 1-to-1 bijection — in fact, it is the EXACT labeling given in Example 3.12 (eq. 3.16, p. 59) of the lecture notes.",
    exp_rule_vi:
      "Theo Mục 3.6 (công thức 3.13, tr. 58), gán nhãn nhị phân/Hamming cho chùm $m = 4 \\Rightarrow k = 2$ bit là MỌI phép song ánh 1–1 $e: \\mathbb{H}_2 \\leftrightarrow \\mathcal{M}$:\n" +
      "- B ($10, 11, 01, 00$) là song ánh 1–1 hợp lệ và đồng thời thỏa gán nhãn Gray vòng tròn (mọi cặp kề nhau có $d_H = 1$).\n" +
      "- C ($00, 01, 10, 11$) cũng là song ánh 1–1 hợp lệ — thực tế đây CHÍNH LÀ cách gán nhãn trong Ví dụ 3.12 (công thức 3.16, tr. 59) của bài giảng.",
    exp_wrong_en:
      "A: invalid because it mixes 1-bit labels ($1, 0$) with 2-bit labels ($10, 01$) instead of elements of $\\mathbb{H}_2$; D: invalid because label $10$ is duplicated (assigned to both $s_1$ and $s_3$) and $00$ is missing, violating the 1-to-1 bijection requirement.",
    exp_wrong_vi:
      "A: sai vì trộn lẫn nhãn 1-bit ($1, 0$) với nhãn 2-bit ($10, 01$), không thuộc $\\mathbb{H}_2$; D: sai vì trùng nhãn $10$ (gán cho cả $s_1$ và $s_3$) và thiếu $00$, vi phạm tính song ánh 1–1.",
    exp_note_en:
      "CORRECTION vs single-choice key: updated from single [B] to multi [B, C] per IT4593_LectureNotes.pdf Example 3.12 (eq. 3.16, p. 59). Minor sign typo in the PDF stem: $-\\cos(2\\pi f_0 t + \\pi/2) = +\\sin(2\\pi f_0 t)$; intended 4-PSK phases are $0, \\pi/2, \\pi, 3\\pi/2$ ($s_4 = -V P_T \\sin(2\\pi f_0 t)$).",
    exp_note_vi:
      "Đính chính so với đáp án chọn 1: cập nhật từ chọn 1 [B] sang chọn nhiều [B, C] theo Ví dụ 3.12 (công thức 3.16, tr. 59) trong IT4593_LectureNotes.pdf. Lỗi dấu nhẹ ở đề gốc: $-\\cos(2\\pi f_0 t + \\pi/2) = +\\sin(2\\pi f_0 t)$; ý đề là 4-PSK pha $0, \\pi/2, \\pi, 3\\pi/2$ ($s_4 = -V P_T \\sin(2\\pi f_0 t)$)."
  }
];

const db = openDatabase(DB_PATH);
const getQ = db.prepare("SELECT id FROM questions WHERE subject_id = 'ice' AND chapter_num = ? AND question_num = ?");
const updQ = db.prepare(`
  UPDATE questions SET
    type = ?, flag = ?,
    exp_rule_en = ?, exp_rule_vi = ?,
    exp_wrong_en = ?, exp_wrong_vi = ?,
    exp_note_en = ?, exp_note_vi = ?,
    updated_at = datetime('now')
  WHERE id = ?
`);
const updOpt = db.prepare("UPDATE options SET is_correct = ? WHERE question_id = ? AND opt_index = ?");
const countOpts = db.prepare("SELECT COUNT(*) AS c FROM options WHERE question_id = ?");

db.exec("BEGIN");
try {
  for (const u of updates) {
    const row = getQ.get(u.ch, u.n);
    if (!row) throw new Error(`Missing ICE ${u.ch}.${u.n}`);
    updQ.run(
      u.type, u.flag,
      u.exp_rule_en, u.exp_rule_vi,
      u.exp_wrong_en, u.exp_wrong_vi,
      u.exp_note_en, u.exp_note_vi,
      row.id
    );
    const { c } = countOpts.get(row.id);
    const ansSet = new Set(u.correctIndices);
    for (let i = 0; i < c; i++) {
      updOpt.run(ansSet.has(i) ? 1 : 0, row.id, i);
    }
    console.log(`Updated ICE ${u.ch}.${u.n} -> type=${u.type}, ans=${JSON.stringify(u.correctIndices)}, flag=${u.flag}`);
  }
  db.exec("COMMIT");
} catch (err) {
  db.exec("ROLLBACK");
  throw err;
}
db.close();
