# SkillTrace AI

**技能知源 — A trustworthy question-bank agent for vocational education**

> From curriculum to practice, every question has a source.

**[Live demo](https://skilltrace-ai.vercel.app)** · **[Public repository](https://github.com/rongyao123456/SkillTrace-AI)**

SkillTrace AI is a working OpenAI Build Week education-track MVP. It turns original teaching material and curriculum outcomes into atomic knowledge units, source-grounded question sets, auditable quality reviews, teacher-approved practice, and evidence-based student feedback.

The repository is designed to run without an API key. In that configuration the complete product operates in **Demo Mode** with deterministic, high-quality mock data. If `OPENAI_API_KEY` is present, the server-side AI adapter switches to **Live AI** and uses structured outputs through the OpenAI Responses API.

## Project Overview

SkillTrace AI demonstrates a complete accountable assessment workflow:

```text
Teaching material
  → curriculum alignment
  → atomic knowledge units
  → 5/3/2 question-set generation
  → source-evidence and quality review
  → teacher approval
  → published student practice
  → source-grounded learning feedback
```

The bundled demonstration project is **Fundamentals of Chinese Cooking / 中式烹调基础知识**. All teaching passages and curriculum items are short, original material written specifically for this demo. They are not copied from a published textbook.

## Problem

Generic AI question generation is fast, but a plausible-looking question can still:

- introduce facts that are absent from the assigned material;
- map weakly to the intended curriculum outcome;
- contain ambiguous wording or inconsistent answers;
- give teachers no efficient way to audit the source;
- return students to an answer key instead of the concept they misunderstood.

These problems are especially serious in vocational education, where assessment should reflect explicit procedural knowledge, safety requirements, and observable learning outcomes.

## Solution

SkillTrace AI makes traceability a required data relationship, not an optional citation. Every question binds to:

- one `knowledgePointId`;
- one `sourceDocumentId`;
- a positive `sourcePage`;
- an exact `sourceQuote`;
- one `curriculumStandardId`;
- a seven-dimension `qualityReview`.

Unsupported evidence is a blocking failure. The demo includes a deliberately rejected temperature question whose answer is not present in the source. Its fixed rejection reason is:

> The answer introduces information that is not explicitly supported by the source material.

That item cannot enter the publishable bank.

## Key Features

- **Traceable** — source page, quote, atomic knowledge unit and curriculum item remain visible.
- **Reviewable** — seven AI review dimensions and deterministic rules expose why an item passes or fails.
- **Curriculum-aligned** — knowledge units map to explicit learning outcomes before generation.
- **Teacher-controlled** — teachers can edit questions, approve, reject, request regeneration, batch approve and publish.
- **Student-centered** — incorrect answers return the student to “Why this answer is correct,” the exact source passage and the confusing concept.
- **Demo-first** — no API key, cloud database or external content is required for a full demonstration.
- **Responsive** — product surfaces are designed and tested for desktop and mobile viewports.

## Product Workflow

1. Open the demonstration project from the dashboard.
2. Select **Analyze Materials** and watch the four-stage analysis pipeline.
3. Inspect the 10 atomic knowledge units and their evidence.
4. Generate the fixed 10-question blueprint: 5 single choice, 3 multiple choice, 2 true/false.
5. Run the seven quality checks.
6. Inspect the deliberately rejected, unsupported question.
7. Edit and approve eligible questions in Teacher Review.
8. Batch approve the remaining passed questions and publish the set.
9. Complete the 10-question student practice.
10. Review the score, error knowledge units, explanations, source passages and next-step recommendation.

For a short judge-facing version, see [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md).

## Competition Kit

The repository now includes a judge-ready submission package:

- [Build Week pitch deck](outputs/skilltrace-ai-build-week-pitch.pptx) — eight-slide, four-minute presentation
- [Competition submission copy](submission/SUBMISSION_COPY.md) — short and long form application text
- [Judge Q&A](submission/JUDGE_QA.md) — concise answers to likely trust, AI and scaling questions
- [Demo-day checklist](submission/DEMO_DAY_CHECKLIST.md) — deployment, presentation and offline-fallback checks
- [Demonstration screenshots](submission/screenshots/) — landing, teacher workflow, quality rejection and learning feedback

## Technical Architecture

| Layer | Implementation |
| --- | --- |
| Web application | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4 plus a small tokenized global design system |
| Icons | Lucide React |
| Demo persistence | Browser `localStorage`, isolated behind `AppStateProvider` |
| Validation | Zod schemas and deterministic TypeScript quality rules |
| Mock AI | `MockAIService`, backed by the original demo corpus |
| Live AI | `OpenAIService`, Responses API structured outputs with `zodTextFormat` |
| Unit tests | Vitest + Testing Library environment |
| Core-flow tests | Playwright Chromium |
| Deployment | Production deployment on Vercel at `skilltrace-ai.vercel.app` |

Important folders:

```text
src/app/                 Routes and responsive product surfaces
src/components/          App shell, brand and status primitives
src/lib/ai/              Schemas, interface, Mock adapter and OpenAI adapter
src/lib/demo-data.ts     Original source, curriculum, knowledge and question corpus
src/lib/quality-rules.ts Deterministic publishing checks
src/lib/types.ts         Core domain model
e2e/                     Browser-level workflow tests
docs/                    Judge demo and Build Week scope notes
design/reference/        Generated visual concept used as the implementation spec
```

### AI service boundary

The application does not use one monolithic prompt. `AIService` exposes nine independent, structured tasks:

1. `extractKnowledgePoints`
2. `alignCurriculum`
3. `generateQuestions`
4. `validateSourceEvidence`
5. `reviewAnswerConsistency`
6. `detectAmbiguity`
7. `detectDuplicateQuestions`
8. `reviewDistractors`
9. `generateStudentFeedback`

Each task has its own Zod input schema, output schema, function and narrowly scoped system instruction. The UI is not coupled to either AI implementation.

## Data Model

The normalized TypeScript domain model includes:

- `Project`
- `SourceDocument` and `SourceSection`
- `CurriculumStandard`
- `KnowledgePoint`
- `Question` and `QuestionOption`
- `EvidenceSource`
- `QualityReview` and `QualityDimensionResult`
- `TeacherDecision`
- `QuestionSet`
- `PracticeSession`
- `StudentAnswer`
- `LearningFeedback`

The demo corpus contains 1 project, 2 source documents, 5 curriculum outcomes, 10 knowledge points, 24 questions, one rejected evidence example, two question sets, one completed practice session and one learning-feedback record.

## Deterministic Quality Rules

The publish validator enforces:

- exactly 10 questions per set;
- exactly 5 single-choice, 3 multiple-choice and 2 true/false questions;
- at least two correct answers for a multiple-choice question;
- exactly one core knowledge point per question;
- source document and non-empty supporting quote;
- positive source page;
- non-empty explanation;
- no publishing after a rejected evidence review;
- warning for over-concentrated answer positions;
- warning for highly similar stems;
- error when a true/false answer contradicts its explanation.

AI review complements these rules; it does not replace them.

## How Codex Was Used

Codex acted as product manager, UI designer, full-stack engineer and test engineer during Build Week. It was used to:

- translate the domain method into a working product architecture;
- generate and implement the restrained education-technology visual system;
- create the typed data model and original Chinese-cooking demonstration corpus;
- implement the teacher and student workflows;
- design the AI adapter boundary and structured schemas;
- write deterministic rules, unit tests and Playwright flows;
- run the application, inspect browser screenshots and fix interaction and responsive issues;
- produce the project documentation and judge-facing demonstration material.

## How OpenAI Models Are Used

In Live AI mode, OpenAI models receive bounded JSON input for one task at a time and must return data matching the corresponding Zod schema. The current example model setting is `gpt-5.6-luna`, configurable through `OPENAI_MODEL`.

The model is responsible for semantic work: extracting atomic concepts, aligning learning outcomes, drafting grounded questions, reviewing meaning and generating evidence-based feedback. Deterministic format and publishing constraints remain application code. Teachers remain the final publishing authority.

No browser-exposed code reads the API key. The key is accessed only by the server-side adapter through `process.env.OPENAI_API_KEY`.

## Local Development

Requirements:

- Node.js 20 or newer
- npm 10 or newer

Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment file is required for Demo Mode.

Production build:

```bash
npm run build
npm start
```

## Environment Variables

Copy the example file only when Live AI is needed:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENAI_API_KEY` | No | Enables the server-side Live AI adapter when present |
| `OPENAI_MODEL` | No | Overrides the default model (`gpt-5.6-luna`) |

Never commit `.env.local` or an API key. The repository `.gitignore` excludes local environment files.

## Testing

```bash
npm run typecheck  # strict TypeScript
npm run lint       # Next.js/React ESLint rules
npm test           # Vitest unit and domain tests
npm run test:e2e   # Playwright teacher + student workflows
npm run build      # production compilation and prerender check
```

The current suite contains 10 unit/service/domain tests and 2 browser-level core-flow tests. Playwright covers material analysis, knowledge selection, question generation, quality rejection, teacher batch approval, publishing, ten-question practice, scoring and source-grounded feedback.

## Build Week Development Scope

### Pre-existing Domain Knowledge

Before Build Week, the project owner already had:

- a vocational-education question-bank methodology;
- professional domain knowledge;
- standards for splitting material into minimal knowledge points;
- assessment-writing and question-quality conventions.

These are the intellectual and domain foundations of the project. They are not represented as pre-existing application code in this repository.

### Work Built During Build Week

Build Week produced:

- the runnable web application;
- the complete product interface and responsive design system;
- the typed demonstration corpus and data model;
- the modular Mock/OpenAI AI service architecture;
- the multi-stage quality and publishing workflow;
- the teacher workspace;
- the student practice and feedback experience;
- deterministic validation, unit tests and browser-flow tests;
- production build configuration, documentation and demo materials.

See [docs/BUILD_WEEK_SCOPE.md](docs/BUILD_WEEK_SCOPE.md) for a concise submission statement.

## Known Limitations

- Demo persistence uses one browser’s `localStorage`; it is not multi-user or server-synchronized.
- The UI demonstrates file analysis from preloaded original passages; PDF upload and OCR are not included in this MVP.
- The Live AI adapter is implemented and type-checked but is not exercised in automated tests without a real API key.
- Authentication, institutional roles, audit exports and a production database are outside the Build Week MVP.
- Chinese-cooking content is intentionally small and illustrative rather than a full vocational textbook.

## Future Roadmap

1. Add authenticated school workspaces and role-based teacher/reviewer permissions.
2. Store sources, decisions and practice sessions in Postgres with immutable audit events.
3. Add PDF ingestion, layout-aware page extraction and teacher-confirmed OCR.
4. Build curriculum-coverage maps, item-analysis metrics and review assignment queues.
5. Add versioned source updates and question invalidation when evidence changes.
6. Create evaluation sets for extraction, grounding, ambiguity and distractor quality.
7. Extend content packs to tourism, hospitality, accounting, nursing, machinery and automotive maintenance.
8. Add privacy, retention and accessibility reviews for institutional deployment.

## License and Demonstration Content

The source passages and curriculum examples in this repository are original demonstration material. They may be replaced with institution-owned content through the same normalized data model. Confirm the desired software license before public distribution.
