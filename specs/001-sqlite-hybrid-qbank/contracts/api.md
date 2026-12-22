# REST API Contract — `tel_quiz` Server

Base URL (default): `http://127.0.0.1:3456` (configurable via `PORT` and `HOST` env vars).
All API responses use `Content-Type: application/json; charset=utf-8`.

## `GET /api/health`
Returns server and database readiness.
- **200 OK**:
```json
{
  "ok": true,
  "mode": "sqlite-api",
  "sqliteVersion": "3.53.3",
  "subjects": 2,
  "questions": 421
}
```

## `GET /api/subjects`
Lists all subjects ordered by `sort_order`, including chapters and question counts.
- **200 OK**: `{ "subjects": [ { id, name: {en,vi}, meta: {en,vi}, unit: {en,vi}, questionCount, flaggedCount, chapters: [{ id, title: {en,vi}, count }] } ] }`

## `GET /api/subjects/:subjectId/questions`
Returns questions for a subject.
- **Query params**:
  - `chapter` (optional integer): filter by `chapter_num`
  - `flagged` (optional `1`/`true`): return only rows where `flag IS NOT NULL`
- **200 OK**: `{ "subjectId": "ice", "questions": [ ...same shape as bundle question... ] }`
- **404 Not Found**: unknown `subjectId`

## `POST /api/subjects/:subjectId/questions`
Upserts a question (by `(subject_id, chapter_num, question_num)`) and replaces its options in a single transaction. Creates the chapter row if `chapterTitle` is supplied and the chapter does not exist yet.
- **Body**:
```json
{
  "ch": 2,
  "n": 21,
  "type": "single",
  "flag": null,
  "q": { "en": "...", "vi": "..." },
  "opts": [{ "en": "...", "vi": "..." }],
  "ans": [0],
  "exp": { "rule": { "en": "...", "vi": "..." }, "wrong": { "en": null, "vi": null }, "note": { "en": null, "vi": null } }
}
```
- **201 Created** (insert) / **200 OK** (update): `{ "id": 422, "question": { ... } }`
- **400 Bad Request**: validation failure

## `PUT /api/questions/:id`
Updates an existing question and its options by surrogate `id`.
- **200 OK**: `{ "id": 422, "question": { ... } }`
- **404 Not Found**: unknown `id`
- **400 Bad Request**: invalid payload

## `DELETE /api/questions/:id`
Deletes a question by surrogate `id` (cascades to `options`).
- **200 OK**: `{ "deleted": true, "id": 422 }`
- **404 Not Found**: unknown `id`

## `POST /api/attempts`
Records one checked answer attempt.
- **Body**: `{ "subjectId": "ice", "ch": 2, "n": 6, "selected": [1], "isCorrect": true, "mode": "practice" }`
- **201 Created**: `{ "id": 1, "recorded": true }`
- **400 Bad Request**: invalid payload

## `GET /api/stats`
Returns aggregate attempt statistics (optionally filtered by `?subject=<id>`).
- **200 OK**:
```json
{
  "totalAttempts": 12,
  "correctAttempts": 9,
  "accuracy": 75,
  "bySubject": [ { "subjectId": "ice", "total": 12, "correct": 9, "accuracy": 75 } ],
  "byChapter": [ { "subjectId": "ice", "ch": 2, "total": 5, "correct": 4, "accuracy": 80 } ]
}
```

## Error Format
```json
{ "error": "Human-readable error message" }
```
Status codes: `400` invalid input, `404` not found, `405` method not allowed, `500` unexpected server error.
