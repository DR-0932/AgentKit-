import { callLLM } from "./llm.js";
import { SYSTEM_PROMPT } from "./prompt/systemPrompt.js";
import type { Message, ToolDefinition, ToolRunner } from "./types.js";

import { readFileTool,    runReadFile    } from "./tools/readFile.js";
import { listFilesTool,   runListFiles   } from "./tools/listFiles.js";
import { runCommandTool,  runRunCommand  } from "./tools/run-command.js";
import { writeFileTool,   runWriteFile   } from "./tools/writefile.js";


const TOOLS: ToolDefinition[] = [
  readFileTool,
  listFilesTool,
  runCommandTool,
  writeFileTool,
];

const TOOL_RUNNERS: Record<string, ToolRunner> = {
  readFile:   runReadFile,
  listFiles:  runListFiles,
  runCommand: runRunCommand,
  writeFile:  runWriteFile,
};

const MAX_ITERATIONS = 20; // prevent infinite loops


export async function runAgent(userMessage: string): Promise<string> {
  const messages: Message[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user",   content: userMessage   },
  ];

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const response = await callLLM(messages, TOOLS);

    if (response.type === "text") {
      return response.content;
    }

    messages.push(response.raw_message as Message);

    for (const toolCall of response.tool_calls) {
      console.log(`\n[Agent] Tool: ${toolCall.name}`);
      console.log(`[Agent] Input:`, toolCall.input);

      const runner = TOOL_RUNNERS[toolCall.name];

      const result = runner
        ? await runner(toolCall.input)
        : `Error: unknown tool "${toolCall.name}"`;

      console.log(`[Agent] Result: ${result.slice(0, 150)}${result.length > 150 ? "..." : ""}`);

      messages.push({
        role: "tool",
        content: result,
        tool_call_id: toolCall.id,
      });
    }
  }

  return "Error: agent exceeded maximum iterations without a final answer.";
}