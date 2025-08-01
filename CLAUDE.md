# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Build and Development
- `npm run compile` - Development build
- `npm run watch` - Watch mode with multiple watchers for development
- `npm run build` - Production build
- `npm run typecheck` - Type checking for all TypeScript files

### Testing
- `npm run test:unit` - Run unit tests with Vitest
- `npm run test:extension` - Run VS Code integration tests
- `npm run simulate` - Run simulation tests (AI scenario testing)
- `npm run test` - Run all tests

### Code Quality
- `npm run lint` - ESLint with zero warnings allowed
- `npm run prettier` - Format code with Prettier
- `npm run tsfmt` - TypeScript formatting verification

### Setup
- `npm install` - Install dependencies
- `npm run get_token` - Get authentication token for development

## Architecture

### Extension Entry Points
- **Node.js host**: `src/extension/extension/vscode-node/extension.ts`
- **Web Worker host**: `src/extension/extension/vscode-worker/extension.ts`
- **Shared initialization**: `src/extension/extension/vscode/extension.ts`

### Layer Architecture
Code is organized in layers based on runtime APIs:
- **common** - Pure JavaScript, no runtime APIs
- **vscode** - VS Code API access
- **node** - Node.js APIs and modules
- **vscode-node** - VS Code + Node.js APIs
- **worker** - Web Worker APIs
- **vscode-worker** - VS Code + Web Worker APIs

### Key Directories
- `src/extension/` - Feature implementations
  - `conversation/` - Chat participants and agents
  - `inlineChat/` - Inline editing (Ctrl+I)
  - `tools/` - Language model tools
  - `prompts/` - TSX-based prompt engineering
- `src/platform/` - Shared platform services
- `src/util/` - Common utilities and abstractions

### Testing Strategy
1. **Unit Tests** - Vitest for isolated testing
2. **Integration Tests** - VS Code extension host tests
3. **Simulation Tests** - AI scenario testing with `.stest.ts` files

### Development Standards
- **Indentation**: Tabs (not spaces)
- **Naming**: PascalCase for types/enums, camelCase for functions/variables
- **Architecture**: Service-oriented with dependency injection
- **Contributions**: Features register via contribution system

## Key Features

### Agent Mode
Multi-step autonomous coding tasks with tool calling loop.
Key files: `agentPrompt.tsx`, `toolCallingLoop.ts`, `chatAgents.ts`

### Tools System
Language model tools registered via VS Code's API.
Tool definitions in `package.json`, implementations in `src/extension/tools/`

### Prompt Engineering
TSX-based framework for dynamic prompt composition.
Components extend `PromptElement` with priority-based token management.

## Important Notes
- Always run lint and typecheck before committing: `npm run lint && npm run typecheck`
- Simulation tests require cache population by VS Code team members
- Extension supports both Node.js and Web Worker runtimes
- Follow VS Code coding standards (see CONTRIBUTING.md)