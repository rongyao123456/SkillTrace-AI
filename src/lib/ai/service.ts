import type {
  AlignCurriculumInput, AlignCurriculumOutput, DetectAmbiguityInput, DetectAmbiguityOutput,
  DetectDuplicateQuestionsInput, DetectDuplicateQuestionsOutput, ExtractKnowledgePointsInput, ExtractKnowledgePointsOutput,
  GenerateQuestionsInput, GenerateQuestionsOutput, GenerateStudentFeedbackInput, GenerateStudentFeedbackOutput,
  ReviewAnswerConsistencyInput, ReviewAnswerConsistencyOutput, ReviewDistractorsInput, ReviewDistractorsOutput,
  ValidateSourceEvidenceInput, ValidateSourceEvidenceOutput,
} from "@/lib/ai/schemas";

export interface AIService {
  readonly mode: "mock" | "live";
  extractKnowledgePoints(input: ExtractKnowledgePointsInput): Promise<ExtractKnowledgePointsOutput>;
  alignCurriculum(input: AlignCurriculumInput): Promise<AlignCurriculumOutput>;
  generateQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsOutput>;
  validateSourceEvidence(input: ValidateSourceEvidenceInput): Promise<ValidateSourceEvidenceOutput>;
  reviewAnswerConsistency(input: ReviewAnswerConsistencyInput): Promise<ReviewAnswerConsistencyOutput>;
  detectAmbiguity(input: DetectAmbiguityInput): Promise<DetectAmbiguityOutput>;
  detectDuplicateQuestions(input: DetectDuplicateQuestionsInput): Promise<DetectDuplicateQuestionsOutput>;
  reviewDistractors(input: ReviewDistractorsInput): Promise<ReviewDistractorsOutput>;
  generateStudentFeedback(input: GenerateStudentFeedbackInput): Promise<GenerateStudentFeedbackOutput>;
}
