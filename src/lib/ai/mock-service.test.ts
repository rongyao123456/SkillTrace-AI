import { describe, expect, it } from "vitest";
import { MockAIService } from "@/lib/ai/mock-service";
import { knowledgePoints } from "@/lib/demo-data";

describe("MockAIService", () => {
  const service = new MockAIService();
  it("generates the fixed ten-question blueprint", async () => {
    const output = await service.generateQuestions({ knowledgePointId: "kp-01", knowledgePointName: "Definition", sourceDocumentId: "doc-textbook-01", sourcePage: 12, sourceQuote: knowledgePoints[0].sourceQuote, curriculumStandardId: "cs-01", blueprint: { single: 5, multiple: 3, trueFalse: 2 } });
    expect(output.questions).toHaveLength(10);
    expect(output.questions.filter((question) => question.type === "single")).toHaveLength(5);
    expect(output.questions.filter((question) => question.type === "multiple")).toHaveLength(3);
    expect(output.questions.filter((question) => question.type === "true_false")).toHaveLength(2);
  });
  it("rejects an unsupported temperature claim", async () => {
    const output = await service.validateSourceEvidence({ sourceQuote: knowledgePoints[0].sourceQuote, question: { type: "single", stem: "What temperature is required?", options: [{label:"A",text:"4°C",isCorrect:true}], explanation: "4°C", sourceQuote: knowledgePoints[0].sourceQuote, sourcePage: 12, knowledgePointId: "kp-01", curriculumStandardId: "cs-01" } });
    expect(output.status).toBe("rejected");
    expect(output.unsupportedClaims).toHaveLength(1);
  });
});
