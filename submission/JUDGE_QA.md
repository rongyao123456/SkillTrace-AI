# Judge Q&A

## Why is this not just RAG plus question generation?

RAG retrieves context for a model call. SkillTrace defines an accountable assessment data model and publishing workflow. Evidence, page, knowledge unit, curriculum alignment, semantic reviews, deterministic rules and teacher decisions remain attached to each question after generation and during student feedback.

## How do you know a question is truly supported?

The system combines three layers: a required exact source quote, an independent semantic Source Evidence review, and deterministic publishing rules that reject missing or failed evidence. The teacher can inspect the passage beside the editable question before approval.

## Can the AI still make a mistake?

Yes. The product is designed around that reality. AI output is structured, independently reviewed and never becomes publishable solely because the model is confident. The teacher remains the final authority.

## Why use atomic knowledge points?

One-question-to-one-core-concept binding makes coverage, evidence, error diagnosis and regeneration more precise. It also prevents a single item from quietly testing several unrelated concepts.

## What happens when the textbook changes?

The MVP keeps stable source and knowledge identifiers. A production version would add source versions and invalidate dependent questions when a cited passage changes.

## Does the demo use copyrighted textbook content?

No. The Chinese-cooking passages and curriculum outcomes are original short-form examples written specifically for this project.

## What works without an API key?

The complete public demo: material analysis animation, knowledge units, 10-question generation, quality console, rejection, teacher editing and approval, publishing, student practice and learning feedback.

## What changes in Live AI mode?

The application selects the server-side OpenAI adapter and executes the same typed task interface with Responses API structured outputs. The UI and quality rules do not change.

## How will this scale beyond cooking?

The domain content changes; the evidence contract does not. The same entities and workflow apply to tourism, hospitality, accounting, nursing, machinery and automotive maintenance.

## What was built during Build Week?

The runnable app, UI system, data model, demo corpus, Mock/OpenAI adapters, nine AI tasks, quality console, deterministic rules, teacher and student flows, tests, documentation and presentation materials.

## What is the next production milestone?

An authenticated pilot with one vocational school: teacher-owned PDF ingestion, Postgres audit history, source versioning, reviewer roles and evaluation data from real question-review decisions.

