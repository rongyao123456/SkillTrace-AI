import { z } from "zod";

export const SourcePassageSchema = z.object({ sectionId: z.string(), chapter: z.string(), page: z.number().int().positive(), text: z.string() });
export const CurriculumItemSchema = z.object({ id: z.string(), code: z.string(), title: z.string(), description: z.string() });

export const ExtractKnowledgePointsInputSchema = z.object({ documentId: z.string(), passages: z.array(SourcePassageSchema) });
export const ExtractKnowledgePointsOutputSchema = z.object({ units: z.array(z.object({ name: z.string(), nameZh: z.string(), sourceSectionId: z.string(), sourcePage: z.number(), sourceQuote: z.string(), keywords: z.array(z.string()), confusionPoint: z.string() })) });

export const AlignCurriculumInputSchema = z.object({ units: ExtractKnowledgePointsOutputSchema.shape.units, standards: z.array(CurriculumItemSchema) });
export const AlignCurriculumOutputSchema = z.object({ alignments: z.array(z.object({ unitName: z.string(), curriculumStandardId: z.string(), rationale: z.string(), confidence: z.number().min(0).max(1) })) });

export const GenerateQuestionsInputSchema = z.object({ knowledgePointId: z.string(), knowledgePointName: z.string(), sourceDocumentId: z.string(), sourcePage: z.number(), sourceQuote: z.string(), curriculumStandardId: z.string(), blueprint: z.object({ single: z.literal(5), multiple: z.literal(3), trueFalse: z.literal(2) }) });
export const DraftQuestionSchema = z.object({ type: z.enum(["single", "multiple", "true_false"]), stem: z.string(), options: z.array(z.object({ label: z.string(), text: z.string(), isCorrect: z.boolean() })), explanation: z.string(), sourceQuote: z.string(), sourcePage: z.number(), knowledgePointId: z.string(), curriculumStandardId: z.string() });
export const GenerateQuestionsOutputSchema = z.object({ questions: z.array(DraftQuestionSchema).length(10) });

const ReviewInputSchema = z.object({ question: DraftQuestionSchema, sourceQuote: z.string() });
const ReviewOutputSchema = z.object({ status: z.enum(["passed", "needs_attention", "rejected"]), score: z.number().min(0).max(100), reason: z.string() });
export const ValidateSourceEvidenceInputSchema = ReviewInputSchema;
export const ValidateSourceEvidenceOutputSchema = ReviewOutputSchema.extend({ supportedClaims: z.array(z.string()), unsupportedClaims: z.array(z.string()) });
export const ReviewAnswerConsistencyInputSchema = ReviewInputSchema;
export const ReviewAnswerConsistencyOutputSchema = ReviewOutputSchema.extend({ answerMatchesExplanation: z.boolean() });
export const DetectAmbiguityInputSchema = ReviewInputSchema;
export const DetectAmbiguityOutputSchema = ReviewOutputSchema.extend({ ambiguousPhrases: z.array(z.string()) });
export const DetectDuplicateQuestionsInputSchema = z.object({ candidate: DraftQuestionSchema, existingQuestions: z.array(DraftQuestionSchema) });
export const DetectDuplicateQuestionsOutputSchema = ReviewOutputSchema.extend({ mostSimilarIndex: z.number().int().nullable(), similarity: z.number().min(0).max(1) });
export const ReviewDistractorsInputSchema = ReviewInputSchema;
export const ReviewDistractorsOutputSchema = ReviewOutputSchema.extend({ weakOptionLabels: z.array(z.string()) });

export const GenerateStudentFeedbackInputSchema = z.object({ score: z.number().min(0).max(100), errors: z.array(z.object({ stem: z.string(), knowledgePointId: z.string(), explanation: z.string(), sourceQuote: z.string(), sourcePage: z.number() })) });
export const GenerateStudentFeedbackOutputSchema = z.object({ summary: z.string(), incorrectKnowledgePointIds: z.array(z.string()), confusionConcepts: z.array(z.string()), recommendedKnowledgePointIds: z.array(z.string()), nextAction: z.string() });

export type ExtractKnowledgePointsInput = z.infer<typeof ExtractKnowledgePointsInputSchema>;
export type ExtractKnowledgePointsOutput = z.infer<typeof ExtractKnowledgePointsOutputSchema>;
export type AlignCurriculumInput = z.infer<typeof AlignCurriculumInputSchema>;
export type AlignCurriculumOutput = z.infer<typeof AlignCurriculumOutputSchema>;
export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;
export type GenerateQuestionsOutput = z.infer<typeof GenerateQuestionsOutputSchema>;
export type ValidateSourceEvidenceInput = z.infer<typeof ValidateSourceEvidenceInputSchema>;
export type ValidateSourceEvidenceOutput = z.infer<typeof ValidateSourceEvidenceOutputSchema>;
export type ReviewAnswerConsistencyInput = z.infer<typeof ReviewAnswerConsistencyInputSchema>;
export type ReviewAnswerConsistencyOutput = z.infer<typeof ReviewAnswerConsistencyOutputSchema>;
export type DetectAmbiguityInput = z.infer<typeof DetectAmbiguityInputSchema>;
export type DetectAmbiguityOutput = z.infer<typeof DetectAmbiguityOutputSchema>;
export type DetectDuplicateQuestionsInput = z.infer<typeof DetectDuplicateQuestionsInputSchema>;
export type DetectDuplicateQuestionsOutput = z.infer<typeof DetectDuplicateQuestionsOutputSchema>;
export type ReviewDistractorsInput = z.infer<typeof ReviewDistractorsInputSchema>;
export type ReviewDistractorsOutput = z.infer<typeof ReviewDistractorsOutputSchema>;
export type GenerateStudentFeedbackInput = z.infer<typeof GenerateStudentFeedbackInputSchema>;
export type GenerateStudentFeedbackOutput = z.infer<typeof GenerateStudentFeedbackOutputSchema>;
