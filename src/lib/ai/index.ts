import type { AIService } from "@/lib/ai/service";
import { MockAIService } from "@/lib/ai/mock-service";
import { OpenAIService } from "@/lib/ai/openai-service";

export function createAIService(): AIService {
  const apiKey = process.env.OPENAI_API_KEY;
  return apiKey ? new OpenAIService(apiKey) : new MockAIService();
}

export * from "@/lib/ai/service";
export * from "@/lib/ai/schemas";
