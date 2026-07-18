import { describe, expect, it } from "vitest";
import { questionSets, questions } from "@/lib/demo-data";
import { validateQuestionSet } from "@/lib/quality-rules";

describe("deterministic quality rules", () => {
  it("accepts the complete 5/3/2 traceable demo set", () => {
    const result = validateQuestionSet(questionSets[0], questions);
    expect(result.valid).toBe(true);
    expect(result.issues.filter((issue) => issue.severity === "error")).toEqual([]);
  });

  it("rejects incomplete sets and missing evidence", () => {
    const set = { ...questionSets[0], questionIds: questionSets[0].questionIds.slice(0, 9) };
    const broken = questions.map((question) => question.id === set.questionIds[0] ? { ...question, sourceQuote: "", sourcePage: 0, explanation: "" } : question);
    const codes = validateQuestionSet(set, broken).issues.map((issue) => issue.code);
    expect(codes).toContain("SET_SIZE");
    expect(codes).toContain("TYPE_DISTRIBUTION");
    expect(codes).toContain("MISSING_EVIDENCE");
    expect(codes).toContain("MISSING_PAGE");
    expect(codes).toContain("MISSING_EXPLANATION");
  });

  it("requires at least two correct options for multiple choice", () => {
    const target = questions.find((question) => question.id === questionSets[0].questionIds.find((id) => questions.find((q) => q.id === id)?.type === "multiple"))!;
    const broken = questions.map((question) => question.id === target.id ? { ...question, correctOptionIds: [question.correctOptionIds[0]] } : question);
    expect(validateQuestionSet(questionSets[0], broken).issues.map((issue) => issue.code)).toContain("MULTIPLE_ANSWERS");
  });

  it("blocks a question whose source-evidence review is rejected", () => {
    const rejected = questions.find((question) => question.qualityReview.overallStatus === "rejected")!;
    const set = { ...questionSets[0], questionIds: [...questionSets[0].questionIds.slice(0, 9), rejected.id] };
    expect(validateQuestionSet(set, questions).issues.map((issue) => issue.code)).toContain("UNPUBLISHABLE_EVIDENCE");
  });
});
