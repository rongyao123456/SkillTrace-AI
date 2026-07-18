import type { Question, QuestionSet } from "@/lib/types";

export type QualityIssueCode =
  | "SET_SIZE" | "TYPE_DISTRIBUTION" | "MULTIPLE_ANSWERS" | "CORE_KNOWLEDGE"
  | "MISSING_EVIDENCE" | "MISSING_PAGE" | "MISSING_EXPLANATION" | "UNPUBLISHABLE_EVIDENCE"
  | "ANSWER_CONCENTRATION" | "HIGH_DUPLICATION" | "ANSWER_EXPLANATION_CONTRADICTION";

export interface DeterministicIssue { code: QualityIssueCode; severity: "warning" | "error"; questionId?: string; message: string }
export interface DeterministicReview { valid: boolean; publishable: boolean; issues: DeterministicIssue[] }

const words = (text: string) => new Set(text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((word) => word.length > 3));
function similarity(left: string, right: string) {
  const a = words(left); const b = words(right); const intersection = [...a].filter((word) => b.has(word)).length;
  const union = new Set([...a, ...b]).size;
  return union ? intersection / union : 0;
}

export function validateQuestionSet(set: QuestionSet, questions: Question[]): DeterministicReview {
  const items = questions.filter((question) => set.questionIds.includes(question.id));
  const issues: DeterministicIssue[] = [];
  if (items.length !== 10) issues.push({ code: "SET_SIZE", severity: "error", message: `Question set must contain exactly 10 questions; found ${items.length}.` });
  const distribution = { single: items.filter((q) => q.type === "single").length, multiple: items.filter((q) => q.type === "multiple").length, true_false: items.filter((q) => q.type === "true_false").length };
  if (distribution.single !== 5 || distribution.multiple !== 3 || distribution.true_false !== 2) issues.push({ code: "TYPE_DISTRIBUTION", severity: "error", message: `Required distribution is 5 single / 3 multiple / 2 true-false; found ${distribution.single}/${distribution.multiple}/${distribution.true_false}.` });

  for (const question of items) {
    if (question.type === "multiple" && question.correctOptionIds.length < 2) issues.push({ code: "MULTIPLE_ANSWERS", severity: "error", questionId: question.id, message: "Multiple-choice questions require at least two correct answers." });
    if (!question.knowledgePointId || Array.isArray(question.knowledgePointId)) issues.push({ code: "CORE_KNOWLEDGE", severity: "error", questionId: question.id, message: "Each question must bind to exactly one core knowledge point." });
    if (!question.sourceDocumentId || !question.sourceQuote.trim()) issues.push({ code: "MISSING_EVIDENCE", severity: "error", questionId: question.id, message: "Every question requires source-document evidence and an exact quote." });
    if (!Number.isInteger(question.sourcePage) || question.sourcePage < 1) issues.push({ code: "MISSING_PAGE", severity: "error", questionId: question.id, message: "Every question requires a valid positive source page." });
    if (!question.explanation.trim()) issues.push({ code: "MISSING_EXPLANATION", severity: "error", questionId: question.id, message: "Every question requires an answer explanation." });
    if (question.qualityReview.overallStatus === "rejected" || question.qualityReview.dimensions.find((result) => result.dimension === "Source Evidence")?.status === "rejected") issues.push({ code: "UNPUBLISHABLE_EVIDENCE", severity: "error", questionId: question.id, message: "A question with rejected source evidence cannot be published." });
    if (question.type === "true_false") {
      const correctText = question.options.find((option) => question.correctOptionIds.includes(option.id))?.text.toLowerCase();
      const saysFalse = /^false[.\s]/i.test(question.explanation);
      const saysTrue = /^true[.\s]/i.test(question.explanation);
      if ((correctText === "true" && saysFalse) || (correctText === "false" && saysTrue)) issues.push({ code: "ANSWER_EXPLANATION_CONTRADICTION", severity: "error", questionId: question.id, message: "The marked answer contradicts the explanation." });
    }
  }

  const singleItems = items.filter((question) => question.type === "single");
  const answerCounts = singleItems.reduce<Record<string, number>>((counts, question) => { const label = question.options.find((option) => question.correctOptionIds.includes(option.id))?.label ?? "?"; counts[label] = (counts[label] ?? 0) + 1; return counts; }, {});
  if (singleItems.length >= 4 && Math.max(...Object.values(answerCounts)) / singleItems.length > 0.6) issues.push({ code: "ANSWER_CONCENTRATION", severity: "warning", message: "Correct-answer positions are overly concentrated in the question set." });
  for (let left = 0; left < items.length; left++) for (let right = left + 1; right < items.length; right++) if (similarity(items[left].stem, items[right].stem) >= 0.82) issues.push({ code: "HIGH_DUPLICATION", severity: "warning", questionId: items[right].id, message: `Question is highly similar to ${items[left].id}.` });
  return { valid: !issues.some((issue) => issue.severity === "error"), publishable: !issues.some((issue) => issue.severity === "error"), issues };
}
