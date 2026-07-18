import { describe, expect, it } from "vitest";
import { knowledgePoints, questions, questionSets, sourceDocuments } from "@/lib/demo-data";

describe("demonstration data", () => {
  it("contains original source material and 8–12 atomic knowledge points", () => {
    expect(sourceDocuments[0].copyrightNote).toContain("Original");
    expect(knowledgePoints.length).toBeGreaterThanOrEqual(8);
    expect(knowledgePoints.length).toBeLessThanOrEqual(12);
  });

  it("contains 20–30 fully traceable questions", () => {
    expect(questions.length).toBeGreaterThanOrEqual(20);
    expect(questions.length).toBeLessThanOrEqual(30);
    for (const question of questions) {
      expect(question.knowledgePointId).toBeTruthy();
      expect(question.sourceDocumentId).toBeTruthy();
      expect(question.sourcePage).toBeGreaterThan(0);
      expect(question.sourceQuote.length).toBeGreaterThan(30);
      expect(question.curriculumStandardId).toBeTruthy();
      expect(question.explanation).toBeTruthy();
    }
  });

  it("has an exact 5/3/2 ten-question demonstration set", () => {
    const set = questionSets[0];
    const items = questions.filter((question) => set.questionIds.includes(question.id));
    expect(items).toHaveLength(10);
    expect(items.filter((q) => q.type === "single")).toHaveLength(5);
    expect(items.filter((q) => q.type === "multiple")).toHaveLength(3);
    expect(items.filter((q) => q.type === "true_false")).toHaveLength(2);
  });

  it("includes a source-evidence rejection", () => {
    const rejected = questions.find((question) => question.qualityReview.overallStatus === "rejected");
    expect(rejected?.qualityReview.blockingReason).toBe("The answer introduces information that is not explicitly supported by the source material.");
  });
});
