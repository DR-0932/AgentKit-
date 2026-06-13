import { exec } from "child_process";
import { promisify } from "util";
import type { ToolDefinition, ToolRunner } from "../types.js";

const execAsync = promisify(exec);

export const runCommandTool: ToolDefinition = {
  name: "runCommand",
  description:
    "Runs a shell command and returns the output. Use this to run scripts, install packages, check git status, run tests, or any shell command.",
  parameters: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "The shell command to run. Example: 'npm install' or 'git status'",
      },
    },
    required: ["command"],
  },
};

export const runRunCommand: ToolRunner = async (input) => {
  const command = input.command as string;
  if (!command) return "Error: command is required.";

  try {
    const { stdout, stderr } = await execAsync(command, { timeout: 30_000 });

    let result = "";
    if (stdout) result += stdout;
    if (stderr) result += `\n[stderr]: ${stderr}`;

    return result.trim() || "(command ran but produced no output)";
  } catch (err) {
    return `Command failed: ${err instanceof Error ? err.message : String(err)}`;
  }
};