import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";
import type { AIService } from "@/lib/ai/service";
import {
  AlignCurriculumOutputSchema, DetectAmbiguityOutputSchema, DetectDuplicateQuestionsOutputSchema,
  ExtractKnowledgePointsOutputSchema, GenerateQuestionsOutputSchema, GenerateStudentFeedbackOutputSchema,
  ReviewAnswerConsistencyOutputSchema, ReviewDistractorsOutputSchema, ValidateSourceEvidenceOutputSchema,
} from "@/lib/ai/schemas";

export class OpenAIService implements AIService {
  readonly mode = "live" as const;
  private readonly client: OpenAI;
  private readonly model: string;
  constructor(apiKey: string, model = process.env.OPENAI_MODEL ?? "gpt-5.6-luna") { this.client = new OpenAI({ apiKey }); this.model = model; }
  private async run<T extends z.ZodType>(schema: T, name: string, instruction: string, input: unknown): Promise<z.infer<T>> {
    const response = await this.client.responses.parse({ model: this.model, input: [{ role: "system", content: instruction }, { role: "user", content: JSON.stringify(input) }], text: { format: zodTextFormat(schema, name) } });
    if (!response.output_parsed) throw new Error(`OpenAI returned no structured output for ${name}`);
    return response.output_parsed as unknown as z.infer<T>;
  }
  extractKnowledgePoints(input: Parameters<AIService["extractKnowledgePoints"]>[0]) { return this.run(ExtractKnowledgePointsOutputSchema, "knowledge_points", "Extract minimal, independently assessable knowledge units. Copy only exact supporting quotes and page numbers from the input.", input); }
  alignCurriculum(input: Parameters<AIService["alignCurriculum"]>[0]) { return this.run(AlignCurriculumOutputSchema, "curriculum_alignment", "Map each knowledge unit to the single best supported curriculum item. Do not invent outcomes.", input); }
  generateQuestions(input: Parameters<AIService["generateQuestions"]>[0]) { return this.run(GenerateQuestionsOutputSchema, "question_set", "Create exactly the requested 5/3/2 assessment blueprint. Every answer and explanation must be entailed by the supplied quote.", input); }
  validateSourceEvidence(input: Parameters<AIService["validateSourceEvidence"]>[0]) { return this.run(ValidateSourceEvidenceOutputSchema, "source_evidence_review", "Act as a strict evidence auditor. Reject any answer-bearing claim not explicitly supported by the source quote.", input); }
  reviewAnswerConsistency(input: Parameters<AIService["reviewAnswerConsistency"]>[0]) { return this.run(ReviewAnswerConsistencyOutputSchema, "answer_consistency", "Check whether marked correct options, stem and explanation logically agree.", input); }
  detectAmbiguity(input: Parameters<AIService["detectAmbiguity"]>[0]) { return this.run(DetectAmbiguityOutputSchema, "ambiguity_review", "Identify wording that permits multiple reasonable interpretations or answer sets.", input); }
  detectDuplicateQuestions(input: Parameters<AIService["detectDuplicateQuestions"]>[0]) { return this.run(DetectDuplicateQuestionsOutputSchema, "duplicate_review", "Compare assessment intent and wording. Flag near-duplicates, not merely shared topics.", input); }
  reviewDistractors(input: Parameters<AIService["reviewDistractors"]>[0]) { return this.run(ReviewDistractorsOutputSchema, "distractor_review", "Check that incorrect options are plausible, unambiguously wrong, parallel in form and do not introduce unsupported teaching claims.", input); }
  generateStudentFeedback(input: Parameters<AIService["generateStudentFeedback"]>[0]) { return this.run(GenerateStudentFeedbackOutputSchema, "student_feedback", "Create concise, supportive feedback grounded only in the supplied errors and evidence. Recommend knowledge units, not generic study advice.", input); }
}
