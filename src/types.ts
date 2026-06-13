import type OpenAI from "openai";

export type Role = "user" | "assistant" | "tool" | "system";


export type Message =
  | { role: "system";    content: string }
  | { role: "user";      content: string }
  | { role: "assistant"; content: string | null; tool_calls?: OpenAI.Chat.ChatCompletionMessageToolCall[] }
  | { role: "tool";      content: string; tool_call_id: string };


export interface ToolDefinition {
  name: string;
  description: string;
  parameters: {
    type: "object";
    properties: Record<string, { type: string; description: string }>;
    required: string[];
  };
}


export interface ToolCall {
  id: string;
  name: string;
  input: Record<string, unknown>;
  raw: OpenAI.Chat.ChatCompletionMessageToolCall; 
}

export type LLMResponse =
  | { type: "text";     content: string }
  | { type: "tool_use"; tool_calls: ToolCall[]; raw_message: OpenAI.Chat.ChatCompletionMessage };

export type ToolRunner = (input: Record<string, unknown>) => Promise<string>;