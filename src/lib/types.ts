export type ReviewStatus = "draft" | "passed" | "needs_attention" | "rejected";
export type QuestionType = "single" | "multiple" | "true_false";
export type Difficulty = "easy" | "medium" | "hard";
export type TeacherDecisionType = "pending" | "approved" | "regenerate" | "rejected";

export interface Project {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  sourceDocumentIds: string[];
  curriculumStandardIds: string[];
  updatedAt: string;
  status: "ready" | "analyzing" | "published";
}

export interface SourceSection {
  id: string;
  chapter: string;
  page: number;
  text: string;
  keywords: string[];
  curriculumStandardIds: string[];
}

export interface SourceDocument {
  id: string;
  projectId: string;
  title: string;
  type: "textbook" | "curriculum";
  author: string;
  copyrightNote: string;
  sections: SourceSection[];
}

export interface CurriculumStandard {
  id: string;
  projectId: string;
  code: string;
  title: string;
  description: string;
  level: "remember" | "understand" | "apply";
}

export interface KnowledgePoint {
  id: string;
  code: string;
  name: string;
  nameZh: string;
  sourceDocumentId: string;
  sourceSectionId: string;
  chapter: string;
  page: number;
  sourceQuote: string;
  curriculumStandardId: string;
  keywords: string[];
  confusionPoint: string;
  reviewStatus: ReviewStatus;
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
  isCorrect: boolean;
}

export interface EvidenceSource {
  sourceDocumentId: string;
  sourceTitle: string;
  page: number;
  quote: string;
  sectionId: string;
}

export interface QualityDimensionResult {
  dimension:
    | "Source Evidence"
    | "Answer Consistency"
    | "Ambiguity"
    | "Duplicate Detection"
    | "Distractor Quality"
    | "Curriculum Alignment"
    | "Format Validation";
  status: "passed" | "needs_attention" | "rejected";
  note: string;
}

export interface QualityReview {
  overallStatus: "passed" | "needs_attention" | "rejected";
  score: number;
  dimensions: QualityDimensionResult[];
  reviewedAt: string;
  blockingReason?: string;
}

export interface TeacherDecision {
  questionId: string;
  decision: TeacherDecisionType;
  note?: string;
  decidedAt?: string;
}

export interface Question {
  id: string;
  setId: string;
  type: QuestionType;
  stem: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  explanation: string;
  knowledgePointId: string;
  sourceDocumentId: string;
  sourcePage: number;
  sourceQuote: string;
  evidence: EvidenceSource;
  curriculumStandardId: string;
  difficulty: Difficulty;
  qualityReview: QualityReview;
  teacherDecision: TeacherDecision;
}

export interface QuestionSet {
  id: string;
  projectId: string;
  title: string;
  knowledgePointId: string;
  questionIds: string[];
  status: "draft" | "review" | "published";
}

export interface StudentAnswer {
  questionId: string;
  selectedOptionIds: string[];
  isCorrect: boolean;
  answeredAt: string;
}

export interface PracticeSession {
  id: string;
  questionSetId: string;
  studentName: string;
  startedAt: string;
  completedAt?: string;
  answers: StudentAnswer[];
  score?: number;
}

export interface LearningFeedback {
  sessionId: string;
  accuracy: number;
  incorrectKnowledgePointIds: string[];
  sourceReviews: EvidenceSource[];
  confusionConcepts: string[];
  recommendedKnowledgePointIds: string[];
  summary: string;
}
