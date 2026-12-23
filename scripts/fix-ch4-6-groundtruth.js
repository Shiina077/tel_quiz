const { DB_PATH, openDatabase } = require("../db/helpers");

function setCorrectAnswers(db, questionId, correctIndices) {
  const ansSet = new Set(correctIndices);
  const opts = db.prepare("SELECT id, opt_index FROM options WHERE question_id = ?").all(questionId);
  const upd = db.prepare("UPDATE options SET is_correct = ? WHERE id = ?");
  for (const o of opts) {
    upd.run(ansSet.has(o.opt_index) ? 1 : 0, o.id);
  }
}

function applyPatch(db, patch) {
  const row = db
    .prepare("SELECT id FROM questions WHERE subject_id = 'ice' AND chapter_num = ? AND question_num = ?")
    .get(patch.ch, patch.n);
  if (!row) {
    throw new Error(`Question ICE Ch${patch.ch} Q${patch.n} not found.`);
  }

  db.prepare(`
    UPDATE questions SET
      type = COALESCE(?, type),
      flag = ?,
      exp_rule_en = COALESCE(?, exp_rule_en),
      exp_rule_vi = COALESCE(?, exp_rule_vi),
      exp_wrong_en = COALESCE(?, exp_wrong_en),
      exp_wrong_vi = COALESCE(?, exp_wrong_vi),
      exp_note_en = COALESCE(?, exp_note_en),
      exp_note_vi = COALESCE(?, exp_note_vi),
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    patch.type ?? null,
    patch.flag ?? null,
    patch.ruleEn ?? null,
    patch.ruleVi ?? null,
    patch.wrongEn ?? null,
    patch.wrongVi ?? null,
    patch.noteEn ?? null,
    patch.noteVi ?? null,
    row.id
  );

  if (patch.ans) {
    setCorrectAnswers(db, row.id, patch.ans);
  }
  console.log(`Updated ICE Ch${patch.ch} Q${patch.n} (id=${row.id}, type=${patch.type || "keep"}, ans=${patch.ans ? patch.ans.join(",") : "keep"}, flag=${patch.flag})`);
}

function main() {
  const db = openDatabase(DB_PATH);

  const patches = [
    {
      ch: 4,
      n: 5,
      flag: "typo",
      noteEn: "Lecture Notes §4.4 (pp. 63–66): The primary definition of Gram–Schmidt is constructing an orthonormal basis ({{OPT:1}}). Finding the dimension $d = |B|$ ({{OPT:0}}) is a direct byproduct after discarding zero/dependent vectors.",
      noteVi: "Bài giảng §4.4 (tr. 63–66): Mục đích chính của Gram–Schmidt là xây dựng cơ sở trực chuẩn ({{OPT:1}}). Việc xác định số chiều $d = |B|$ ({{OPT:0}}) là hệ quả trực tiếp sau khi loại bỏ các véc-tơ phụ thuộc/không."
    },
    {
      ch: 4,
      n: 6,
      type: "multi",
      ans: [0, 3],
      flag: "corrected",
      ruleEn: "Both {{OPT:0}} ($\\operatorname{span}\\{\\phi_1,\\phi_2\\}$, eq. 4.23 p. 66) and {{OPT:3}} ($\\operatorname{span}\\{s_1,s_2,s_3,s_4\\}$, the original definition of $S$ in the stem) describe the exact same signal space $S$.",
      ruleVi: "Cả {{OPT:0}} ($\\operatorname{span}\\{\\phi_1,\\phi_2\\}$, CT 4.23 tr. 66) và {{OPT:3}} ($\\operatorname{span}\\{s_1,s_2,s_3,s_4\\}$, đúng theo định nghĩa $S$ trong đề) đều mô tả cùng một không gian tín hiệu $S$.",
      wrongEn: "{{OPT:1}}: squares $\\alpha_i^2 \\ge 0$ miss negative coordinates; {{OPT:2}}: $s_1,s_2$ may be linearly dependent and fail to span $S$.",
      wrongVi: "{{OPT:1}}: bình phương $\\alpha_i^2 \\ge 0$ làm mất các tọa độ âm; {{OPT:2}}: $s_1,s_2$ có thể phụ thuộc tuyến tính nên không sinh hết $S$.",
      noteEn: "Audited vs. IT4593_LectureNotes.pdf §4.4 (eq. 4.23, p. 66): Changed single [{{OPT:0}}] → multi [{{OPT:0}}, {{OPT:3}}]. Since $\\{s_1,s_2,s_3,s_4\\}$ is redundant (not a basis), prefer {{OPT:0}} if a single-choice form asks for the canonical basis representation.",
      noteVi: "Đối chiếu IT4593_LectureNotes.pdf §4.4 (CT 4.23, tr. 66): Sửa từ chọn 1 [{{OPT:0}}] → chọn nhiều [{{OPT:0}}, {{OPT:3}}]. Vì $\\{s_1,s_2,s_3,s_4\\}$ bị dư (không phải cơ sở), nếu đề chỉ cho chọn 1 đáp án thì ưu tiên {{OPT:0}}."
    },
    {
      ch: 4,
      n: 9,
      type: "multi",
      ans: [1, 3],
      flag: "corrected",
      ruleEn: "In IT4593_LectureNotes.pdf §4.1 (pp. 59–60), an ergodic process is defined both verbally ({{OPT:1}}: statistical properties can be inferred from one sufficiently long realization) and algebraically via eqs. (4.1)–(4.4) ({{OPT:3}}: $\\overline{X}_n = \\overline{X}$, where time average eq. 4.2 uses $T \\to \\infty$).",
      ruleVi: "Trong IT4593_LectureNotes.pdf §4.1 (tr. 59–60), quá trình ergodic được định nghĩa cả bằng lời ({{OPT:1}}: có thể suy ra đặc trưng thống kê từ một hiện thực đủ dài) lẫn bằng biểu thức (4.1)–(4.4) ({{OPT:3}}: $\\overline{X}_n = \\overline{X}$, với trung bình thời gian ở CT 4.2 lấy $T \\to \\infty$).",
      wrongEn: "{{OPT:0}}: independence is not required and samples may be non-stationary; {{OPT:2}}: identical distribution alone (e.g., constant random variable $X(t)=A$) does not guarantee ergodicity.",
      wrongVi: "{{OPT:0}}: không đòi hỏi độc lập thống kê; {{OPT:2}}: cùng phân bố thôi chưa đủ (ví dụ biến ngẫu nhiên hằng $X(t)=A$ không có tính ergodic).",
      noteEn: "Audited vs. IT4593_LectureNotes.pdf §4.1 (pp. 59–60): Changed single [{{OPT:1}}] → multi [{{OPT:1}}, {{OPT:3}}]. Note that strict stochastic theory distinguishes mean-ergodicity ($\\overline{X}_n = \\overline{X}$) from full ergodicity (all moments/higher-order statistics), whereas the lecture notes present both statements. Preferred key if single-choice UI: {{OPT:1}}.",
      noteVi: "Đối chiếu IT4593_LectureNotes.pdf §4.1 (tr. 59–60): Sửa từ chọn 1 [{{OPT:1}}] → chọn nhiều [{{OPT:1}}, {{OPT:3}}]. Lý thuyết ngẫu nhiên chặt chẽ phân biệt ergodic theo trung bình ($\\overline{X}_n = \\overline{X}$) với ergodic toàn phần (mọi mô-men), nhưng bài giảng trình bày cả hai phát biểu. Nếu UI chỉ cho chọn 1 thì ưu tiên {{OPT:1}}."
    },
    {
      ch: 4,
      n: 16,
      flag: "typo",
      noteEn: "Lecture Notes §4.3 (p. 62) vs. §4.4 (p. 66): Mutual orthogonality ({{OPT:0}}) and unit energy ({{OPT:1}}) are the defining requirements of an orthonormal basis. Non-uniqueness under Gram–Schmidt ({{OPT:3}}) is an algorithm property, not a requirement of a basis.",
      noteVi: "Bài giảng §4.3 (tr. 62) và §4.4 (tr. 66): Trực giao lẫn nhau ({{OPT:0}}) và năng lượng đơn vị ({{OPT:1}}) là điều kiện bắt buộc của cơ sở trực chuẩn. Tính không duy nhất khi chạy Gram–Schmidt ({{OPT:3}}) là đặc tính của thuật toán, không phải điều kiện định nghĩa cơ sở."
    },
    {
      ch: 5,
      n: 8,
      flag: "typo",
      noteEn: "Lecture Notes §5.3 (p. 80) & Lec04.2E Slide 28: {{OPT:1}} (projection $r_S(t)$ / vector $\\mathbf{r}$) is the minimal sufficient statistic emphasized in class, since $e(t) \\perp S$ carries only independent noise. Note: in strict statistics, the full waveform {{OPT:0}} is trivially sufficient too, so without the word 'minimal' one could argue {{OPT:2}}.",
      noteVi: "Bài giảng §5.3 (tr. 80) & Lec04.2E Slide 28: {{OPT:1}} (phép chiếu $r_S(t)$ / véc-tơ $\\mathbf{r}$) là thống kê đủ tối thiểu được nhấn mạnh trên lớp vì phần dư $e(t) \\perp S$ chỉ chứa nhiễu độc lập. Lưu ý: về mặt thống kê chặt chẽ, bản thân toàn bộ {{OPT:0}} cũng là một thống kê đủ tầm thường, nên nếu bỏ chữ 'tối thiểu' có thể tranh luận chọn {{OPT:2}}."
    },
    {
      ch: 6,
      n: 10,
      flag: null,
      ruleEn: "By IT4593_LectureNotes.pdf §6.6 (eqs. 6.20–6.21, pp. 104–105), the correlation receiver correlates $r(t)$ against each constellation waveform $s_i(t)$ over $[0, T]$: $\\int_0^T r(t)s_i(t)\\,dt$ ({{OPT:0}}), then selects $\\arg\\max_{s_i \\in M}\\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$.",
      ruleVi: "Theo IT4593_LectureNotes.pdf §6.6 (CT 6.20–6.21, tr. 104–105), bộ thu tương quan tính tích phân $\\int_0^T r(t)s_i(t)\\,dt$ với từng dạng sóng $s_i(t)$ trong chùm tín hiệu ({{OPT:0}}), sau đó chọn $\\arg\\max_{s_i \\in M}\\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$.",
      wrongEn: "{{OPT:1}}: bias term must be $-\\frac{1}{2}E_{s_i}$, NOT $+E_{s_i}$ (eq. 6.21, p. 105); {{OPT:2}}: uses $m$ correlators (one per signal in $M$), not $d$ (pp. 105–106); {{OPT:3}}: typically more costly than the basis MF receiver when $m \\gg d$.",
      wrongVi: "{{OPT:1}}: số hạng bù phải là $-\\frac{1}{2}E_{s_i}$, KHÔNG phải $+E_{s_i}$ (CT 6.21, tr. 105); {{OPT:2}}: cần $m$ nhánh tương quan (mỗi tín hiệu một nhánh), không phải $d$ (tr. 105–106); {{OPT:3}}: thường tốn kém hơn bộ thu lọc phối hợp theo cơ sở khi $m \\gg d$."
    },
    {
      ch: 6,
      n: 14,
      flag: "typo",
      noteEn: "Lecture Notes §6.2 (p. 97), Lec04.3E Slide 10 & Q6.15 (p. 112): {{OPT:0}} ($h(t)=\\rho(T-t)$) is the standard matched filter matched directly to $\\rho(t)$, producing Q6.15's peak $y(T)=A^2T$. For $A=1$, {{OPT:1}} ($h(t)=\\rho(T-t)/\\sqrt{T}$) corresponds to the unit-energy basis MF scaling and achieves the exact same maximum SNR.",
      noteVi: "Bài giảng §6.2 (tr. 97), Lec04.3E Slide 10 & Q6.15 (tr. 112): {{OPT:0}} ($h(t)=\\rho(T-t)$) là bộ lọc phối hợp chuẩn ứng với $\\rho(t)$, cho đỉnh ở Q6.15 là $y(T)=A^2T$. Với $A=1$, {{OPT:1}} ($h(t)=\\rho(T-t)/\\sqrt{T}$) là dạng chuẩn hóa theo véc-tơ cơ sở đơn vị năng lượng và cho cùng SNR cực đại."
    }
  ];

  db.exec("BEGIN");
  try {
    for (const p of patches) {
      applyPatch(db, p);
    }
    db.exec("COMMIT");
    console.log(`Applied ${patches.length} ICE Ch 4-6 ground-truth audit updates.`);
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    db.close();
  }
}

main();
