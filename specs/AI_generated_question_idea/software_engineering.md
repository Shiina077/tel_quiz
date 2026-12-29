# Software Engineering (IT3180/IT4082E) — AI Question Idea Spec

> **Status:** Blueprint only (**0 AI-generated Qs currently**).
> Existing real bank: **504 verified MCQs** across Ch 1–10 (`db/tel_quiz.sqlite`) + **6 written UML diagram case studies** (`data/written_se.js`).

Because Software Engineering already has a large real MCQ bank (`504` Qs) covering broad definitions and past exams, future AI generation should **avoid duplicating basic theory**. Instead, it should target **calculation, scenario-based design, and written-rubric anti-patterns**.

---

## Chapter-by-Chapter Theory Summary & Future AI Ideas

### Chapter 1 — Overview of Software Engineering
- **Theory:** Software crisis, software characteristics (intangible, doesn't wear out), software engineering layers, ethics, and quality attributes.
- **Why AI might be added later:** Real bank already has 38 Qs. Only add short scenario MCQs comparing competing quality attributes (e.g., reliability vs. maintainability vs. performance).

### Chapter 2 — Software Lifecycle & Process Models
- **Theory:** Waterfall, V-Model, Incremental, Prototyping, Spiral (risk-driven), Iterative models — phases, deliverables, strengths, and risk profiles.
- **Why AI might be added later:** Real bank has 30 Qs. Target **project-selection scenario Qs** (given fixed/changing requirements, safety risk, tight deadline → pick the best lifecycle model and justify why).

### Chapter 3 — Agile Methodology (Scrum / XP)
- **Theory:** Agile Manifesto values/principles, Scrum roles (PO, SM, Dev Team), artifacts (Product Backlog, Sprint Backlog, Increment), ceremonies (Planning, Daily, Review, Retrospective), XP practices (TDD, pair programming, CI).
- **Why AI might be added later:** Real bank has 45 Qs. Add subtle **Scrum anti-pattern / role-boundary traps** (e.g., who prioritizes backlog, who cancels a sprint, Daily Scrum timebox & scope).

### Chapter 4 — Project Management
- **Theory:** Estimation (COCOMO, Function Points, LOC), scheduling (Gantt, WBS), network diagrams (**PERT/CPM**: ES, EF, LS, LF, Slack/Float, Critical Path), and risk management.
- **High-value AI idea (Calculation-focused):** Parameterized **PERT/CPM calculation MCQs** — finding expected time $t_e = (O + 4M + P)/6$, total project duration, float/slack of a non-critical task, and impact of a task delay on the critical path.

### Chapter 5 — Configuration Management (SCM)
- **Theory:** Version control, baselines, change control board (CCB), branching/merging strategies, CI/CD, and configuration audits.
- **Why AI might be added later:** Real bank has 52 Qs. Add short **branching/workflow conflict & CCB process** scenario questions.

### Chapter 6 — Requirements Engineering
- **Theory:** Functional vs. non-functional requirements, elicitation techniques, SRS properties (complete, unambiguous, verifiable, traceable), Use Case modeling (`<<include>>`, `<<extend>>`, generalization), domain analysis.
- **High-value AI idea (Written-exam bridge):** Targeted MCQs catching **Use Case diagram traps** directly tied to the written exam rubric (confusing `<<include>>` vs. `<<extend>>` arrow direction, modeling system-internal steps as actors, missing boundary).

### Chapter 7 — Software Design
- **Theory:** Architecture (3-tier / layered MVC / client-server / microservices), cohesion & coupling levels, SOLID principles, GoF Design Patterns (Singleton, Factory, Observer, Strategy, Adapter, Facade, Decorator), Class/Sequence/Component diagrams.
- **High-value AI idea (Scenario + Written-exam bridge):**
  - **Pattern-selection scenarios** (real-world problem description → choose exact GoF pattern).
  - **Coupling/cohesion ranking** questions (data vs. stamp vs. control vs. common vs. content coupling).
  - **Class & Component diagram rubric traps** (composition vs. aggregation vs. dependency, Controller–Service–Repository/DAO 3-layer separation).

### Chapter 8 — Software Construction
- **Theory:** Coding standards, defensive programming, refactoring, debugging, code review, static analysis, and unit testing integration.
- **Why AI might be added later:** Real bank has 33 Qs. Target **refactoring smell → technique** scenarios and short **control-flow / code-review bug** snippets.

### Chapter 9 — Software Quality Assurance & Testing
- **Theory:** Verification vs. validation, testing pyramid (unit → integration → system → acceptance), White-box (statement/branch/path coverage, **Cyclomatic Complexity $V(G)$**), Black-box (**Equivalence Partitioning**, **Boundary Value Analysis**, Decision Tables), regression testing.
- **High-value AI idea (Calculation-focused):**
  - **Cyclomatic Complexity $V(G) = E - N + 2 = P + 1$** from short pseudocode/branch counts.
  - **BVA / EP minimum test-case count** calculations given valid/invalid input intervals (e.g., age `18..65`, password length `8..16`).
  - **Coverage traps** (why 100% statement coverage does not guarantee 100% branch coverage).

---

## Proposed Batch Sizing (When Approved)
Keep SE AI batches focused and high-signal (~45–60 Qs total rather than bloating past the 504 real MCQs):
- **PERT/CPM & estimation calcs (Ch 4):** ~12 Qs
- **Use Case & UML rubric traps (Ch 6 & Ch 7):** ~15 Qs
- **GoF Design Patterns & Coupling/Cohesion scenarios (Ch 7):** ~12 Qs
- **Testing math: $V(G)$, BVA, EP, coverage (Ch 9):** ~15 Qs
- Storage target: `db/ai_qbank.sqlite` (`subject_id = 'se'`), `slide_ref` citing IT3180/IT4082E slides & `WRITTEN_EXAM_GUIDE.md` rubrics.
