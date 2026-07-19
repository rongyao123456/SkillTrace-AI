# SkillTrace AI — Competition Submission Copy

## Project name

**SkillTrace AI**  
**技能知源——职业教育可信题库智能体**

## Tagline

From curriculum to practice, every question has a source.

## One-sentence description

SkillTrace AI turns vocational teaching material into curriculum-aligned practice while keeping every question connected to an exact source page, quote, atomic knowledge unit and teacher decision.

## Short description (under 100 words)

Generic AI can generate plausible questions, but teachers cannot safely assume those questions are supported by the assigned material. SkillTrace AI builds an accountable workflow from original teaching passages to atomic knowledge units, fixed-format question sets, seven quality checks, teacher approval and student feedback. Unsupported claims are blocked before publishing. After practice, students see not only the correct answer, but why it is correct and the exact source passage they should revisit. The MVP runs fully in Demo Mode and includes a modular OpenAI Responses API adapter for structured Live AI tasks.

## Problem

Vocational teachers need large amounts of practice material, but conventional question-bank production is slow and generic AI generation is difficult to audit. A question may sound professional while introducing a fact that is absent from the textbook, weakly aligned to the curriculum or ambiguous in its answer. This creates hidden quality risk for teachers and unhelpful feedback for students.

## Solution

SkillTrace AI treats evidence as required product data. Every question binds to one source document, one page, one supporting quote, one atomic knowledge unit, one curriculum outcome and one quality review. Semantic AI checks and deterministic rules run before a teacher can approve and publish the set. Student mistakes route back to the exact source and the concept that caused the error.

## What makes it different

1. **Evidence is mandatory:** every question has a visible, structured source chain.
2. **Unsupported content is blocked:** source rejection is a hard publishing failure.
3. **Teachers remain accountable:** AI drafts and checks; teachers edit and publish.
4. **Feedback teaches from evidence:** wrong answers return students to the relevant passage and confusing concept.
5. **AI tasks are modular:** nine structured tasks replace one opaque mega-prompt.

## OpenAI usage

The Live AI adapter uses the OpenAI Responses API with Zod structured outputs. Separate tasks extract knowledge points, align curriculum, generate questions, validate source evidence, review answer consistency, detect ambiguity and duplicates, review distractors, and generate student feedback. Without an API key, the same product flow uses a deterministic Mock AI service.

## Technical highlights

- Next.js 16, React 19, TypeScript and Tailwind CSS 4
- normalized domain model for sources, curriculum, questions, evidence, reviews and practice
- nine independent AI task schemas and adapters
- eleven deterministic publishing rules
- teacher and student workflows persisted locally for demonstration
- ten unit/domain tests and two browser-level end-to-end tests
- responsive desktop and mobile experience
- zero known npm audit vulnerabilities at submission time

## Demonstration content

The cooking passages and curriculum outcomes are original short-form demonstration material created for SkillTrace AI. No long copyrighted textbook passages are included.

## Impact and expansion

The evidence model can extend to tourism, hospitality, accounting, nursing, machinery and automotive maintenance. A future institutional version can add PDF/OCR ingestion, Postgres audit history, reviewer roles, coverage analytics and versioned source invalidation.

## Build Week disclosure

Before Build Week, the project owner had the vocational question-bank methodology, professional domain knowledge, atomic knowledge-point standards and assessment-writing conventions. During Build Week, the runnable application, product interface, original demo corpus, AI service architecture, review workflow, teacher and student experiences, tests, documentation and demonstration materials were built.

## Repository / demo fields

- Demo URL: https://skilltrace-ai.vercel.app
- Repository URL: https://github.com/rongyao123456/SkillTrace-AI
- Demo video file: `outputs/skilltrace-ai-demo.mp4` (2:45, English narration)
- Public YouTube URL: add after upload
- Local demo: `http://localhost:3000`
- Demo Mode: no API key required
