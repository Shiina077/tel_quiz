const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const {
  ROOT_DIR,
  DB_PATH,
  AI_DB_PATH,
  openDatabase,
  openAiDatabase,
  getSubjectsWithChapters,
  getQuestionsForSubject,
  getQuestionById,
  getAiChaptersAndQuestions,
  sortMergedQuestions,
  mergeSubjectWithAi,
  validateQuestionPayload
} = require("../db/helpers");

const PORT = Number(process.env.PORT || 3456);
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const db = openDatabase(DB_PATH);
const aiDb = fs.existsSync(AI_DB_PATH) ? openAiDatabase(AI_DB_PATH) : null;

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function replaceOptions(questionId, opts, ans) {
  db.prepare("DELETE FROM options WHERE question_id = ?").run(questionId);
  const insertOpt = db.prepare(`
    INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
    VALUES (?, ?, ?, ?, ?)
  `);
  const ansSet = new Set(ans);
  opts.forEach((o, i) => {
    insertOpt.run(questionId, i, o.en.trim(), o.vi.trim(), ansSet.has(i) ? 1 : 0);
  });
}

function serveStatic(req, res, pathname) {
  const rel = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const resolved = path.resolve(ROOT_DIR, rel);
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== path.join(ROOT_DIR, "index.html")) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }
  // Never expose SQLite DB file directly via static serving
  if (rel.startsWith("db/") || rel.startsWith("server/") || rel.startsWith("scripts/")) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }
  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      sendJson(res, 404, { error: "Not found" });
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(resolved).pipe(res);
  });
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method;

  // GET /api/health
  if (pathname === "/api/health") {
    if (method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
    const sqliteVersion = db.prepare("SELECT sqlite_version() AS v").get().v;
    const subjects = db.prepare("SELECT COUNT(*) AS c FROM subjects").get().c;
    const questions = db.prepare("SELECT COUNT(*) AS c FROM questions").get().c;
    const aiQuestions = aiDb ? aiDb.prepare("SELECT COUNT(*) AS c FROM questions").get().c : 0;
    return sendJson(res, 200, { ok: true, mode: "sqlite-api", sqliteVersion, subjects, questions, aiQuestions });
  }

  // GET /api/subjects
  if (pathname === "/api/subjects") {
    if (method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
    const baseSubjects = getSubjectsWithChapters(db);
    const merged = baseSubjects.map(s => {
      if (!aiDb) return { ...s, examCount: s.questionCount, aiCount: 0 };
      const aiEntry = getAiChaptersAndQuestions(aiDb, s.id);
      return mergeSubjectWithAi(s, aiEntry);
    });
    return sendJson(res, 200, { subjects: merged });
  }

  // /api/subjects/:subjectId/questions
  const subjMatch = pathname.match(/^\/api\/subjects\/([^/]+)\/questions$/);
  if (subjMatch) {
    const subjectId = decodeURIComponent(subjMatch[1]);
    const subjExists = db.prepare("SELECT id FROM subjects WHERE id = ?").get(subjectId);
    if (!subjExists) return sendJson(res, 404, { error: `Subject '${subjectId}' not found.` });

    if (method === "GET") {
      const chParam = searchParams.get("chapter");
      const chapter = chParam !== null ? Number(chParam) : null;
      if (chParam !== null && !Number.isInteger(chapter)) {
        return sendJson(res, 400, { error: "`chapter` query parameter must be an integer." });
      }
      const flaggedParam = searchParams.get("flagged");
      const flagged = flaggedParam === "1" || flaggedParam === "true";
      const originParam = searchParams.get("origin");
      if (originParam !== null && originParam !== "exam" && originParam !== "ai") {
        return sendJson(res, 400, { error: "`origin` query parameter must be 'exam' or 'ai'." });
      }

      const examQs = originParam === "ai"
        ? []
        : getQuestionsForSubject(db, subjectId, { chapter, flagged });
      const aiQs = (!aiDb || flagged || originParam === "exam")
        ? []
        : getAiChaptersAndQuestions(aiDb, subjectId, { chapter }).questions;
      const questions = sortMergedQuestions([...examQs, ...aiQs]);
      return sendJson(res, 200, { subjectId, questions });
    }

    if (method === "POST") {
      let body;
      try {
        body = await readJsonBody(req);
      } catch (e) {
        return sendJson(res, 400, { error: e.message });
      }
      const errMsg = validateQuestionPayload(body);
      if (errMsg) return sendJson(res, 400, { error: errMsg });

      const exp = body.exp || {};
      const ruleEn = exp.rule?.en || null;
      const ruleVi = exp.rule?.vi || null;
      const wrongEn = exp.wrong?.en || null;
      const wrongVi = exp.wrong?.vi || null;
      const noteEn = exp.note?.en || null;
      const noteVi = exp.note?.vi || null;

      let existed = false;
      let qId;
      db.exec("BEGIN");
      try {
        if (body.chapterTitle && body.chapterTitle.en && body.chapterTitle.vi) {
          db.prepare(`
            INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(subject_id, chapter_num) DO NOTHING
          `).run(subjectId, body.ch, body.chapterTitle.en, body.chapterTitle.vi);
        }
        const chRow = db.prepare("SELECT id FROM chapters WHERE subject_id = ? AND chapter_num = ?").get(subjectId, body.ch);
        if (!chRow) {
          db.exec("ROLLBACK");
          return sendJson(res, 400, { error: `Chapter ${body.ch} does not exist for '${subjectId}'. Supply chapterTitle.{en,vi} to create it.` });
        }
        const existing = db.prepare("SELECT id FROM questions WHERE subject_id = ? AND chapter_num = ? AND question_num = ?").get(subjectId, body.ch, body.n);
        if (existing) {
          existed = true;
          qId = existing.id;
          db.prepare(`
            UPDATE questions SET
              type = ?, flag = ?, q_en = ?, q_vi = ?,
              exp_rule_en = ?, exp_rule_vi = ?,
              exp_wrong_en = ?, exp_wrong_vi = ?,
              exp_note_en = ?, exp_note_vi = ?,
              updated_at = datetime('now')
            WHERE id = ?
          `).run(body.type, body.flag || null, body.q.en.trim(), body.q.vi.trim(), ruleEn, ruleVi, wrongEn, wrongVi, noteEn, noteVi, qId);
        } else {
          const ins = db.prepare(`
            INSERT INTO questions (
              subject_id, chapter_num, question_num, type, flag,
              q_en, q_vi, exp_rule_en, exp_rule_vi,
              exp_wrong_en, exp_wrong_vi, exp_note_en, exp_note_vi
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(subjectId, body.ch, body.n, body.type, body.flag || null, body.q.en.trim(), body.q.vi.trim(), ruleEn, ruleVi, wrongEn, wrongVi, noteEn, noteVi);
          qId = Number(ins.lastInsertRowid);
        }
        replaceOptions(qId, body.opts, body.ans);
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        return sendJson(res, 500, { error: e.message });
      }
      return sendJson(res, existed ? 200 : 201, { id: qId, question: getQuestionById(db, qId) });
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  }

  // /api/questions/:id
  const qMatch = pathname.match(/^\/api\/questions\/(\d+)$/);
  if (qMatch) {
    const id = Number(qMatch[1]);
    const existing = db.prepare("SELECT * FROM questions WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: `Question id=${id} not found.` });

    if (method === "GET") {
      return sendJson(res, 200, { question: getQuestionById(db, id) });
    }
    if (method === "PUT") {
      let body;
      try {
        body = await readJsonBody(req);
      } catch (e) {
        return sendJson(res, 400, { error: e.message });
      }
      const merged = {
        ch: body.ch ?? existing.chapter_num,
        n: body.n ?? existing.question_num,
        type: body.type,
        flag: body.flag ?? null,
        q: body.q,
        opts: body.opts,
        ans: body.ans
      };
      const errMsg = validateQuestionPayload(merged);
      if (errMsg) return sendJson(res, 400, { error: errMsg });

      const exp = body.exp || {};
      db.exec("BEGIN");
      try {
        db.prepare(`
          UPDATE questions SET
            chapter_num = ?, question_num = ?, type = ?, flag = ?,
            q_en = ?, q_vi = ?,
            exp_rule_en = ?, exp_rule_vi = ?,
            exp_wrong_en = ?, exp_wrong_vi = ?,
            exp_note_en = ?, exp_note_vi = ?,
            updated_at = datetime('now')
          WHERE id = ?
        `).run(
          merged.ch, merged.n, merged.type, merged.flag,
          merged.q.en.trim(), merged.q.vi.trim(),
          exp.rule?.en || null, exp.rule?.vi || null,
          exp.wrong?.en || null, exp.wrong?.vi || null,
          exp.note?.en || null, exp.note?.vi || null,
          id
        );
        replaceOptions(id, merged.opts, merged.ans);
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        return sendJson(res, 500, { error: e.message });
      }
      return sendJson(res, 200, { id, question: getQuestionById(db, id) });
    }
    if (method === "DELETE") {
      db.prepare("DELETE FROM questions WHERE id = ?").run(id);
      return sendJson(res, 200, { deleted: true, id });
    }
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  // POST /api/attempts
  if (pathname === "/api/attempts") {
    if (method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
    let body;
    try {
      body = await readJsonBody(req);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
    if (
      typeof body.subjectId !== "string" ||
      !Number.isInteger(body.ch) ||
      !Number.isInteger(body.n) ||
      !Array.isArray(body.selected) ||
      typeof body.isCorrect !== "boolean" ||
      (body.mode !== "practice" && body.mode !== "exam")
    ) {
      return sendJson(res, 400, { error: "Invalid attempt payload." });
    }
    const subjExists = db.prepare("SELECT id FROM subjects WHERE id = ?").get(body.subjectId);
    if (!subjExists) return sendJson(res, 404, { error: `Subject '${body.subjectId}' not found.` });

    const resIns = db.prepare(`
      INSERT INTO attempts (subject_id, chapter_num, question_num, selected_json, is_correct, mode)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(body.subjectId, body.ch, body.n, JSON.stringify(body.selected), body.isCorrect ? 1 : 0, body.mode);
    return sendJson(res, 201, { id: Number(resIns.lastInsertRowid), recorded: true });
  }

  // GET /api/stats
  if (pathname === "/api/stats") {
    if (method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
    const subjectFilter = searchParams.get("subject");
    const where = subjectFilter ? "WHERE subject_id = ?" : "";
    const params = subjectFilter ? [subjectFilter] : [];

    const totals = db.prepare(`SELECT COUNT(*) AS total, COALESCE(SUM(is_correct), 0) AS correct FROM attempts ${where}`).get(...params);
    const bySubject = db.prepare(`
      SELECT subject_id AS subjectId, COUNT(*) AS total, SUM(is_correct) AS correct
      FROM attempts ${where}
      GROUP BY subject_id
      ORDER BY subject_id ASC
    `).all(...params).map(r => ({
      ...r,
      accuracy: r.total > 0 ? Math.round((r.correct * 100) / r.total) : 0
    }));
    const byChapter = db.prepare(`
      SELECT subject_id AS subjectId, chapter_num AS ch, COUNT(*) AS total, SUM(is_correct) AS correct
      FROM attempts ${where}
      GROUP BY subject_id, chapter_num
      ORDER BY subject_id ASC, chapter_num ASC
    `).all(...params).map(r => ({
      ...r,
      accuracy: r.total > 0 ? Math.round((r.correct * 100) / r.total) : 0
    }));

    return sendJson(res, 200, {
      totalAttempts: totals.total,
      correctAttempts: totals.correct,
      accuracy: totals.total > 0 ? Math.round((totals.correct * 100) / totals.total) : 0,
      bySubject,
      byChapter
    });
  }

  return sendJson(res, 404, { error: "API route not found" });
}

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (url.pathname.startsWith("/api/")) {
      handleApi(req, res, url).catch(err => {
        console.error("API error:", err);
        sendJson(res, 500, { error: "Internal server error" });
      });
    } else {
      serveStatic(req, res, url.pathname);
    }
  } catch (err) {
    console.error("Request error:", err);
    sendJson(res, 400, { error: "Bad request" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`tel_quiz server running at http://${HOST}:${PORT}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    if (aiDb) aiDb.close();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
