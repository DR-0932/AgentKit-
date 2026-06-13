# 🤖 AI Agent v1.0

An autonomous AI coding assistant that operates directly in your terminal. It uses the **DeepSeek** LLM (via the OpenAI-compatible API) to understand natural language requests and can read, write, and execute commands in your file system — all through a conversational interface.

> Built with TypeScript and Bun.

## ✨ Features

- **🧠 LLM-Powered** — Uses DeepSeek's chat model to understand complex instructions.
- **📂 File Operations** — Read, write, and list files in your project.
- **💻 Shell Access** — Run shell commands (install packages, run tests, check git status, etc.).
- **🔧 Tool-Using Agent** — The LLM autonomously decides which tools to use to fulfill your request.
- **🔄 Iterative Reasoning** — The agent can chain multiple tool calls to complete complex tasks.
- **🛡️ Safety-First** — The system prompt instructs the agent to explore before modifying and warn before destructive actions.

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) (v1.0+) — JavaScript runtime & package manager
- A [DeepSeek API key](https://platform.deepseek.com/) — for LLM access

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-agent-v1.0.git
cd ai-agent-v1.0

# Install dependencies (bun, dotenv, openai for DeepSeek, ollama for local models)
bun install

# Set up your API key
echo "DEEPSEEK_API_KEY=your-api-key-here" > .env
```

### Run the Agent

```bash
bun ./src/index.ts
```

You'll be greeted by the agent. Type any request in natural language:

```
🤖 Agent ready. Type your message. Type 'exit' to quit.

user: list the files in the current project
```

The agent will think, invoke tools as needed, and respond with the result.

Type `exit` or `quit` to stop.

## 📁 Project Structure

```
.
├── src/
│   ├── index.ts            # Entry point — readline CLI loop
│   ├── types.ts            # Shared TypeScript types & interfaces
│   ├── llm.ts              # LLM integration (DeepSeek API)
│   ├── agents.ts           # Agent loop — tool calling & orchestration
│   ├── prompt/
│   │   └── systemPrompt.ts # System prompt defining agent behavior
│   ├── config/             # (Reserved for future config files)
│   └── tools/
│       ├── readFile.ts     # Tool: read file contents
│       ├── writefile.ts    # Tool: write content to a file
│       ├── listFiles.ts    # Tool: list directory contents
│       └── run-command.ts  # Tool: execute shell commands
├── .env                    # API keys (DO NOT COMMIT)
├── package.json            # Project metadata & dependencies
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🛠️ How It Works

1. **User sends a message** — The agent receives your request.
2. **LLM processes it** — The message (plus a system prompt) is sent to DeepSeek's API.
3. **Tool selection** — The LLM decides whether to reply directly or call one or more tools (read file, write file, list files, run command).
4. **Tool execution** — If tools are called, results are fed back to the LLM for further reasoning.
5. **Final answer** — The LLM continues iterating until it produces a final text response (up to 20 iterations maximum).

## 📦 Dependencies

| Package      | Purpose                                        |
|--------------|------------------------------------------------|
| `openai`     | OpenAI-compatible API client (used for DeepSeek) |
| `ollama`     | (Available for local LLM support)              |
| `dotenv`     | Load environment variables from `.env`         |
| `typescript` | TypeScript compiler & type checking            |
| `@types/bun` | TypeScript type definitions for Bun API        |

> **Note:** The project currently uses DeepSeek via the OpenAI SDK. Ollama is included as a peer dependency for potential local model support.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

[MIT](LICENSE)
