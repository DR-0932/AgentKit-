import OpenAI from "openai";
import type { Message, ToolDefinition, LLMResponse } from "./types.js";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

export async function callLLM( messages: Message[],tools: ToolDefinition[]): Promise<LLMResponse> {
  const response = await client.chat.completions.create({
    model: "deepseek-chat",
    messages: messages as OpenAI.Chat.ChatCompletionMessageParam[],
    tools: tools.map((t) => ({
      type: "function" as const,
      function: {
        name: t.name,
        description: t.description,
        parameters: t.parameters,
      },
    })),
    tool_choice: "auto",
  });

  const message = response.choices[0]?.message;
  if (!message) throw new Error("No response from LLM");

  // LLM wants to call one or more tools
  if (message.tool_calls?.length) {
    return {
      type: "tool_use",
      raw_message: message, // we push this back to history as-is
      tool_calls: message.tool_calls
        .filter((tc) => tc.type === "function")
        .map((tc) => ({
          id: tc.id,
          name: tc.function.name,
          input: JSON.parse(tc.function.arguments),
          raw: tc,
        })),
    };
  }

  // LLM returned a final text answer
  return {
    type: "text",
    content: message.content ?? "",
  };
}