import { generateText, type ModelMessage } from "ai";
import { openai } from "@ai-sdk/openai";
import { SYSTEM_PROMPT } from "./system/prompt"; // پسوند حذف شد
import type { AgentCallbacks } from "../types"; // پسوند حذف شد

const MODEL_NAME = "gpt-4o-mini";

export async function runAgent(
  userMessage: string,
  conversationHistory: ModelMessage[],
  callbacks: AgentCallbacks,
): Promise<any> {
  const { text } = await generateText({
    model: openai(MODEL_NAME),
    prompt: userMessage,
    system: SYSTEM_PROMPT,
  });

  console.log("🤖 Agent Response:", text);
  return text;
}
