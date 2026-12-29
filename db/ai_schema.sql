PRAGMA foreign_keys = ON;

-- Dedicated SQLite schema for AI-generated practice questions.
-- Kept physically separate from db/tel_quiz.sqlite (real exam / official LMS questions).

CREATE TABLE IF NOT EXISTS chapters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  chapter_num INTEGER NOT NULL,
  title_en TEXT NOT NULL,
  title_vi TEXT NOT NULL,
  UNIQUE(subject_id, chapter_num)
);

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  chapter_num INTEGER NOT NULL,
  question_num INTEGER NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('single', 'multi')),
  q_en TEXT NOT NULL,
  q_vi TEXT NOT NULL,
  exp_rule_en TEXT,
  exp_rule_vi TEXT,
  exp_wrong_en TEXT,
  exp_wrong_vi TEXT,
  slide_ref TEXT,
  image_path TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(subject_id, chapter_num, question_num),
  FOREIGN KEY(subject_id, chapter_num) REFERENCES chapters(subject_id, chapter_num) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS options (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  opt_index INTEGER NOT NULL,
  text_en TEXT NOT NULL,
  text_vi TEXT NOT NULL,
  is_correct INTEGER NOT NULL CHECK(is_correct IN (0, 1)),
  UNIQUE(question_id, opt_index)
);

CREATE INDEX IF NOT EXISTS idx_ai_chapters_subject ON chapters(subject_id, chapter_num);
CREATE INDEX IF NOT EXISTS idx_ai_questions_subject_chapter ON questions(subject_id, chapter_num, question_num);
CREATE INDEX IF NOT EXISTS idx_ai_options_question ON options(question_id, opt_index);
