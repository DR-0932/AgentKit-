# Project Structure

## Root Files

```
.
├── .env                    # Environment variables (API keys, secrets, etc.)
├── .gitignore              # Git ignore rules
├── bun.lock                # Bun lockfile (dependency lock)
├── package-lock.json       # npm lockfile (dependency lock)
├── package.json            # Project metadata, scripts, and dependencies
├── tsconfig.json           # TypeScript configuration
├── README.md               # Project overview and instructions
├── project-structure.md    # This file — folder structure and descriptions
├── node_modules/           # Installed dependencies
└── src/
    ├── index.ts            # Main entry point / application bootstrap
    ├── types.ts            # Shared TypeScript types and interfaces
    ├── llm.ts              # LLM (Large Language Model) integration logic
    ├── agents.ts           # Agent definitions and orchestration logic
    ├── config/             # Configuration files (currently empty)
    ├── prompt/
    │   └── systemPrompt.ts # System prompt definitions for the LLM
    └── tools/
        ├── writefile.ts    # Tool: write content to a file
        ├── readFile.ts     # Tool: read content from a file
        ├── listFiles.ts    # Tool: list directory contents
        └── run-command.ts  # Tool: execute shell commands
```

---

## File Descriptions

### Root Level

| File | Purpose |
|------|---------|
| `.env` | Stores environment variables such as API keys for LLM providers, database URLs, etc. Should be added to `.gitignore` and never committed. |
| `.gitignore` | Specifies intentionally untracked files Git should ignore (e.g., `node_modules/`, `.env`, build output). |
| `bun.lock` | Auto-generated lockfile for Bun package manager — ensures reproducible installs. |
| `package-lock.json` | Auto-generated lockfile for npm — ensures reproducible installs. |
| `package.json` | Defines project name, version, scripts, and dependencies (both `dependencies` and `devDependencies`). |
| `tsconfig.json` | TypeScript compiler configuration — sets target, module system, strictness, and path aliases. |
| `README.md` | Documentation describing the project: what it does, how to set it up, how to use it. |

### Source Code (`src/`)

| File | Purpose |
|------|---------|
| `src/index.ts` | The **entry point** of the application. Bootstraps the system, initializes agents and LLM, and starts the main loop. |
| `src/types.ts` | Defines **shared TypeScript types and interfaces** used across the project (e.g., tool definitions, message types, agent configurations). |
| `src/llm.ts` | Handles **LLM integration** — sends prompts to the language model, parses responses, and manages conversation history / context. |
| `src/agents.ts` | Implements **agent logic** — defines how agents work, what tools they can use, and how they coordinate to complete tasks. |

### Config (`src/config/`)

| File | Purpose |
|------|---------|
| *(currently empty)* | Intended for configuration files (e.g., default settings, agent profiles, environment-specific configs). |

### Prompts (`src/prompt/`)

| File | Purpose |
|------|---------|
| `src/prompt/systemPrompt.ts` | Contains the **system prompt** sent to the LLM — instructions that define the AI's behavior, constraints, and capabilities. |

### Tools (`src/tools/`)

| File | Purpose |
|------|---------|
| `src/tools/writefile.ts` | **Tool**: Writes content to a file (creating it if it doesn't exist). Used by agents to create or update files. |
| `src/tools/readFile.ts` | **Tool**: Reads and returns the full content of a file. Used by agents to inspect code or data. |
| `src/tools/listFiles.ts` | **Tool**: Lists all files and folders inside a given directory. Used by agents to explore the project structure. |
| `src/tools/run-command.ts` | **Tool**: Executes a shell command and returns its output. Used by agents to run scripts, install packages, or check status. |
