PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  name_en TEXT NOT NULL,
  name_vi TEXT NOT NULL,
  meta_en TEXT NOT NULL,
  meta_vi TEXT NOT NULL,
  unit_en TEXT NOT NULL,
  unit_vi TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chapters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  chapter_num INTEGER NOT NULL,
  title_en TEXT NOT NULL,
  title_vi TEXT NOT NULL,
  UNIQUE(subject_id, chapter_num)
);

CREATE TABLE IF NOT EXISTS exam_sets (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL,
  title_en TEXT NOT NULL,
  title_vi TEXT NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 45
);

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  chapter_num INTEGER NOT NULL,
  question_num INTEGER NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('single', 'multi')),
  flag TEXT CHECK(flag IN ('corrected', 'typo') OR flag IS NULL),
  q_en TEXT NOT NULL,
  q_vi TEXT NOT NULL,
  exp_rule_en TEXT,
  exp_rule_vi TEXT,
  exp_wrong_en TEXT,
  exp_wrong_vi TEXT,
  exp_note_en TEXT,
  exp_note_vi TEXT,
  image_path TEXT,
  exam_set_id TEXT REFERENCES exam_sets(id) ON DELETE SET NULL,
  exam_order INTEGER,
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

CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  chapter_num INTEGER NOT NULL,
  question_num INTEGER NOT NULL,
  selected_json TEXT NOT NULL,
  is_correct INTEGER NOT NULL CHECK(is_correct IN (0, 1)),
  mode TEXT NOT NULL CHECK(mode IN ('practice', 'exam')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject_id, chapter_num);
CREATE INDEX IF NOT EXISTS idx_questions_subject_chapter ON questions(subject_id, chapter_num, question_num);
CREATE INDEX IF NOT EXISTS idx_options_question ON options(question_id, opt_index);
CREATE INDEX IF NOT EXISTS idx_attempts_subject_chapter ON attempts(subject_id, chapter_num);
CREATE INDEX IF NOT EXISTS idx_questions_exam_set ON questions(exam_set_id, exam_order);
