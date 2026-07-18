import { curriculumStandards, knowledgePoints, questions } from "@/lib/demo-data";
import type { AIService } from "@/lib/ai/service";

export class MockAIService implements AIService {
  readonly mode = "mock" as const;
  async extractKnowledgePoints(input: Parameters<AIService["extractKnowledgePoints"]>[0]) {
    return { units: knowledgePoints.filter((unit) => input.passages.some((passage) => passage.sectionId === unit.sourceSectionId)).map((unit) => ({ name: unit.name, nameZh: unit.nameZh, sourceSectionId: unit.sourceSectionId, sourcePage: unit.page, sourceQuote: unit.sourceQuote, keywords: unit.keywords, confusionPoint: unit.confusionPoint })) };
  }
  async alignCurriculum(input: Parameters<AIService["alignCurriculum"]>[0]) {
    return { alignments: input.units.map((unit, index) => ({ unitName: unit.name, curriculumStandardId: input.standards[index % input.standards.length]?.id ?? curriculumStandards[0].id, rationale: "The unit directly supports the stated observable learning outcome.", confidence: 0.94 })) };
  }
  async generateQuestions(_input: Parameters<AIService["generateQuestions"]>[0]) {
    void _input;
    const items = questions.filter((question) => question.setId === "set-01");
    return { questions: items.map((question) => ({ type: question.type, stem: question.stem, options: question.options.map(({ label, text, isCorrect }) => ({ label, text, isCorrect })), explanation: question.explanation, sourceQuote: question.sourceQuote, sourcePage: question.sourcePage, knowledgePointId: question.knowledgePointId, curriculumStandardId: question.curriculumStandardId })) };
  }
  async validateSourceEvidence(input: Parameters<AIService["validateSourceEvidence"]>[0]) {
    const unsupported = /temperature|4°C/i.test(input.question.stem);
    return { status: unsupported ? "rejected" as const : "passed" as const, score: unsupported ? 20 : 98, reason: unsupported ? "The answer introduces information that is not explicitly supported by the source material." : "All answer-bearing claims are supported by the linked quote.", supportedClaims: unsupported ? [] : [input.question.explanation], unsupportedClaims: unsupported ? [input.question.stem] : [] };
  }
  async reviewAnswerConsistency() { return { status: "passed" as const, score: 97, reason: "Correct options and explanation agree.", answerMatchesExplanation: true }; }
  async detectAmbiguity() { return { status: "passed" as const, score: 94, reason: "The stem has one clear interpretation.", ambiguousPhrases: [] }; }
  async detectDuplicateQuestions() { return { status: "passed" as const, score: 93, reason: "No high-similarity item found.", mostSimilarIndex: null, similarity: 0.18 }; }
  async reviewDistractors() { return { status: "passed" as const, score: 91, reason: "Distractors are plausible and source-consistent.", weakOptionLabels: [] }; }
  async generateStudentFeedback(input: Parameters<AIService["generateStudentFeedback"]>[0]) { return { summary: input.score >= 80 ? "Strong result. Revisit the few concepts linked below." : "Review the linked source passages before trying again.", incorrectKnowledgePointIds: [...new Set(input.errors.map((error) => error.knowledgePointId))], confusionConcepts: input.errors.map((error) => error.explanation), recommendedKnowledgePointIds: [...new Set(input.errors.map((error) => error.knowledgePointId))], nextAction: "Read each evidence quote, then repeat the practice set." }; }
}
