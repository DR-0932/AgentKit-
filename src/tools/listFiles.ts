import { readdir, stat } from "fs/promises";
import { join } from "path";
import type { ToolDefinition, ToolRunner } from "../types.js";

export const listFilesTool: ToolDefinition = {
  name: "listFiles",
  description:
    "Lists all files and folders inside a directory. Use this to understand the structure of a project before reading specific files.",
  parameters: {
    type: "object",
    properties: {
      dirPath: {
        type: "string",
        description: "The path to the folder you want to list. Use '.' for the current folder.",
      },
    },
    required: ["dirPath"],
  },
};

export const runListFiles: ToolRunner = async (input) => {
  const dirPath = input.dirPath as string;
  if (!dirPath) return "Error: dirPath is required.";

  try {
    const entries = await readdir(dirPath);

    // annotate each entry with whether it's a file or directory
    const annotated = await Promise.all(
      entries.map(async (entry) => {
        const info = await stat(join(dirPath, entry));
        return info.isDirectory() ? `📁 ${entry}/` : `📄 ${entry}`;
      })
    );

    return annotated.join("\n") || "(empty directory)";
  } catch (err) {
    return `Error listing directory: ${err instanceof Error ? err.message : String(err)}`;
  }
};