import { writeFile, mkdir } from "fs/promises";
import { dirname } from "path";
import type { ToolDefinition, ToolRunner } from "../types.js";

export const writeFileTool: ToolDefinition = {
  name: "writeFile",
  description:
    "Writes content to a file, creating it if it doesn't exist. Creates parent directories if needed.",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "The path to the file to write. Example: ./src/index.ts",
      },
      content: {
        type: "string",
        description: "The content to write into the file.",
      },
    },
    required: ["filePath", "content"],
  },
};

export const runWriteFile: ToolRunner = async (input) => {
  const filePath = input.filePath as string;
  const content = input.content as string;

  if (!filePath) return "Error: filePath is required.";
  if (content === undefined) return "Error: content is required.";

  try {
    // create parent dirs if they don't exist
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, content, "utf-8");
    return `File written successfully: ${filePath}`;
  } catch (err) {
    return `Error writing file: ${err instanceof Error ? err.message : String(err)}`;
  }
};