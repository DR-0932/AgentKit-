import * as readline from "readline";
import { runAgent } from "./agents.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

async function main() {
  console.log("🤖 Agent ready. Type your message. Type 'exit' to quit.\n");

  while (true) {
    const userInput = await ask("user: ");
      const cleanedInput = userInput.trim();

      if (!cleanedInput) continue;

    if (cleanedInput === "exit" || cleanedInput === "quit") {
      console.log("Goodbye.");
      rl.close();
      break;
    }

    try {
      console.log("\n[thinking...]\n");
      const reply = await runAgent(userInput);
      console.log(`Agent: ${reply}\n`);
    } catch (err) {
      console.error(`Error: ${err instanceof Error ? err.message : String(err)}\n`);
    }
  }
}

main();