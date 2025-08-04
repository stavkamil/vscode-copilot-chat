# VS Code Copilot Chat - Learning Plan & Context

## Project Overview
**Repository**: vscode-copilot-chat
**Purpose**: GitHub Copilot Chat extension for VS Code - provides AI-powered coding assistance, chat interface, and autonomous agent capabilities
**Technologies**: TypeScript, TSX (for prompts), Node.js, VS Code Extension API, WebAssembly
**Architecture**: Layered architecture supporting both Node.js and Web Worker runtimes

## Learning Objectives
1. Understand production-grade VS Code extension architecture
2. Master AI/LLM integration patterns in IDE extensions
3. Learn modern TypeScript patterns (DI, service architecture)
4. Study prompt engineering and context management
5. Build foundation for creating similar AI-powered developer tools

## Current Progress Tracker
- [x] Phase 1: Foundation ✅ COMPLETED
- [ ] Phase 2: Core Systems
- [ ] Phase 3: Feature Implementation
- [ ] Phase 4: Advanced Topics

## Phase 1: Foundation (Week 1)
### Goals
- Understand VS Code extension basics and project structure
- Set up development environment
- Learn the build and debug workflow

### Tasks
1. **VS Code Extension Fundamentals**
   - [x] Read [VS Code Extension API docs](https://code.visualstudio.com/api)
   - [x] Understand activation events in `package.json`
   - [x] Learn contribution points (commands, views, etc.)
   - [x] Study proposed APIs in `src/extension/vscode.proposed.*.d.ts`

2. **Project Architecture Overview**
   - [x] Study layered architecture:
     - `common` - Pure JS, no runtime APIs
     - `vscode` - VS Code APIs only
     - `node` - Node.js APIs
     - `vscode-node` - Both VS Code + Node.js
     - `worker` - Web Worker APIs
     - `vscode-worker` - VS Code + Web Worker
   - [x] Understand service/DI pattern in `src/util/common/services.ts`
   - [x] Explore contribution system in `src/extension/common/contributions.ts`

3. **Development Setup**
   - [x] Install VS Code Insiders
   - [x] Run `npm install` and `npm run get_token`
   - [x] Successfully debug with breakpoint at `src/extension/extension/vscode-node/extension.ts:35`
   - [x] Understand build system in `.esbuild.ts`

### Key Files
- Entry: `src/extension/extension/vscode-node/extension.ts`
- Services: `src/extension/extension/vscode-node/services.ts`
- Contributions: `src/extension/extension/vscode-node/contributions.ts`

### Phase 1 Completion Task
- [x] **Create Tutorial Blog Post**: Write comprehensive tutorial covering contribution system, dependency injection, and Hello World implementation ✅
  - **Blog Post**: `tutorials/phase-01-unlocking-copilot-mastering-github-copilot-chats.md` (3,453 words)
  - **Topics Covered**: Extension fundamentals, manifest structure, contribution system, dependency injection, Hello World implementation
  - **Hands-on Exercise**: Successfully created and tested HelloWorldContribution

## Phase 2: Core Systems (Week 2-3)
### Goals
- Deep dive into chat system architecture
- Understand prompt engineering framework
- Master tool calling system

### Tasks
1. **Chat System**
   - [ ] Trace flow: user input → intent → prompt → API → response
   - [ ] Study chat participants in `src/extension/conversation/vscode-node/chatParticipants.ts`
   - [ ] Understand these agents:
     - `@copilot` - Default agent
     - `@workspace` - Workspace-wide operations
     - `@agent` - Autonomous mode
     - `@terminal` - Terminal assistance
   - [ ] Learn intent routing in `src/extension/intents/node/intentService.ts`

2. **Prompt Engineering**
   - [ ] Study TSX framework in `src/extension/prompts/`
   - [ ] Understand `PromptElement` base class
   - [ ] Learn priority-based token management
   - [ ] Study context collection:
     - File context
     - Workspace symbols
     - Diagnostics
     - Git information

3. **Tool Calling System**
   - [ ] Explore tool definitions in `package.json`
   - [ ] Study implementations in `src/extension/tools/node/`
   - [ ] Understand `toolCallingLoop.ts`
   - [ ] Learn confirmation mechanisms

### Key Components
```typescript
// Example: Basic prompt structure
export class MyPrompt extends PromptElement<Props, State> {
  async prepare() { /* async work */ }
  render() { /* return TSX */ }
}
```

## Phase 3: Feature Implementation (Week 3-4)
### Goals
- Understand agent mode implementation
- Master inline chat/edits
- Learn context collection strategies

### Tasks
1. **Agent Mode**
   - [ ] Study `src/extension/intents/node/agentIntent.ts`
   - [ ] Understand autonomous execution in `toolCallingLoop.ts`
   - [ ] Learn state management and error recovery
   - [ ] Trace tool execution flow

2. **Inline Chat/Edits**
   - [ ] Explore Ctrl+I in `src/extension/inlineChat/`
   - [ ] Study streaming edits implementation
   - [ ] Understand intent detection
   - [ ] Learn UI integration patterns

3. **Context Collection**
   - [ ] Workspace indexing in `src/platform/workspace/`
   - [ ] Semantic search in `src/extension/workspaceSemanticSearch/`
   - [ ] Related files in `src/extension/relatedFiles/`
   - [ ] Symbol resolution

### Implementation Patterns
- Service registration with decorators
- Contribution lifecycle management
- Event handling with disposables
- Streaming response processing

### Phase 2 Completion Task
- [ ] **Update Tutorial Blog Post**: Add section on chat system architecture and agent patterns (200-300 words)

## Phase 3: Feature Implementation (Week 3-4)
### Goals
- Understand agent mode implementation
- Master inline chat/edits
- Learn context collection strategies

### Tasks
1. **Agent Mode**
   - [ ] Study `src/extension/intents/node/agentIntent.ts`
   - [ ] Understand autonomous execution in `toolCallingLoop.ts`
   - [ ] Learn state management and error recovery
   - [ ] Trace tool execution flow

2. **Inline Chat/Edits**
   - [ ] Explore Ctrl+I in `src/extension/inlineChat/`
   - [ ] Study streaming edits implementation
   - [ ] Understand intent detection
   - [ ] Learn UI integration patterns

3. **Context Collection**
   - [ ] Workspace indexing in `src/platform/workspace/`
   - [ ] Semantic search in `src/extension/workspaceSemanticSearch/`
   - [ ] Related files in `src/extension/relatedFiles/`
   - [ ] Symbol resolution

### Phase 3 Completion Task
- [ ] **Expand Tutorial Blog Post**: Add advanced patterns section covering agent mode, inline edits, and context collection (300-400 words)

## Phase 4: Advanced Topics (Week 5-6)
### Goals
- Master external integrations
- Understand performance optimizations
- Learn testing strategies

### Tasks
1. **External Integrations**
   - [ ] GitHub API in `src/platform/github/`
   - [ ] Language servers integration
   - [ ] BYOK providers in `src/extension/byok/`
   - [ ] MCP (Model Context Protocol)

2. **Performance Optimization**
   - [ ] Worker threads for parsing
   - [ ] Streaming architecture
   - [ ] Caching strategies (embeddings, responses)
   - [ ] Token optimization

3. **Testing Strategies**
   - [ ] Unit tests with Vitest
   - [ ] Integration tests setup
   - [ ] Simulation tests (`.stest.ts` files)
   - [ ] Baseline management

### Phase 4 Completion Task
- [ ] **Finalize Tutorial Blog Post**: Add performance insights and testing strategies, polish to final 3,000-word comprehensive guide

## Hands-On Exercises

### Exercise 1: Hello World Contribution ✅ COMPLETED
**Status**: Fully implemented and tested
**Location**: `src/extension/learning/vscode-node/hello.contribution.ts`
**Blog Post**: Documented in `tutorials/phase-01-unlocking-copilot-mastering-github-copilot-chats.md`
```typescript
// Create in src/extension/learning/vscode-node/hello.contribution.ts
export class HelloWorldContribution implements IExtensionContribution {
  constructor(
    @ILogService private readonly logService: ILogService,
    @IVSCodeExtensionContext private readonly context: IVSCodeExtensionContext
  ) {
    // IMPORTANT: Contributions do initialization in constructor, not activate()!
    this.context.subscriptions.push(
      vscode.commands.registerCommand('github.copilot.learning.helloWorld', () => {
        vscode.window.showInformationMessage('Hello from Copilot Learning! 🎉');
      })
    );
  }
}
```

### Exercise 2: Simple Tool
```typescript
// Implement a tool that counts files in workspace
export class FileCountTool implements ICopilotTool {
  async invoke(options: ToolInvocationOptions) {
    // Implementation
  }
}
```

### Exercise 3: Custom Intent
```typescript
// Create intent that handles specific user requests
export class MyCustomIntent implements IIntent {
  async handle(request: ChatRequest) {
    // Implementation
  }
}
```

## Key Concepts Reference

### Service Pattern
```typescript
// Define service
export interface IMyService {
  doSomething(): void;
}
export const IMyService = createServiceIdentifier<IMyService>('myService');

// Implement service
class MyService implements IMyService {
  constructor(@IOtherService private other: IOtherService) {}
  doSomething() { /* ... */ }
}

// Register in services.ts
builder.register(IMyService, MyService);
```

### Contribution Pattern
```typescript
// 1. Create contribution
class MyContribution implements IExtensionContribution {
  constructor(@IMyService private service: IMyService) {}
  activate() { /* ... */ }
}

// 2. Add to contributions.ts
export const myContributions = [MyContribution];
```

### Prompt Pattern
```typescript
// TSX-based prompt
<SystemMessage>
  <SafetyRules />
  You are a helpful assistant.
</SystemMessage>
<UserMessage>{query}</UserMessage>
```

## Important Commands
- `npm run compile` - Development build
- `npm run watch` - Watch mode
- `npm run lint` - Run linter
- `npm run typecheck` - Type checking
- `npm run test:unit` - Unit tests
- `npm run simulate` - AI scenario tests

## Architecture Insights

### Request Flow
1. User types in chat → `ChatParticipant.handle()`
2. Intent detection → `IntentService.detectIntent()`
3. Intent handler → `Intent.handle()`
4. Prompt building → `PromptRenderer.render()`
5. API call → `ChatMLFetcher.fetch()`
6. Tool execution → `ToolCallingLoop.run()`
7. Response streaming → `ChatResponseStream`

### Key Design Patterns
- **Dependency Injection**: Constructor-based with decorators
- **Service Locator**: Via instantiation service
- **Observer**: Events and disposables
- **Strategy**: Intent handlers
- **Builder**: Prompt construction
- **Chain of Responsibility**: Tool calling loop

## Building Your Own Tool - Architecture Checklist
- [ ] Layered architecture for multi-runtime support
- [ ] Service-based architecture with DI
- [ ] Contribution system for modularity
- [ ] TSX-based prompt engineering
- [ ] Tool calling infrastructure
- [ ] Streaming response handling
- [ ] Context collection system
- [ ] Testing infrastructure
- [ ] Performance optimizations

## Notes Section
<!-- Add your own notes and discoveries here -->

### Key Learnings from Phase 1 ✅

#### 1. Extension Activation
- Extension requires VS Code Insiders (latest APIs)
- Activation events in `package.json` control when extension loads
- Main entry point: `src/extension/extension/vscode-node/extension.ts`
- Multiple activation triggers: `onStartupFinished`, `onLanguageModelChat:copilot`, `onUri`, etc.

#### 2. Contribution System 
- **IMPORTANT**: Contributions do NOT have an `activate()` method!
- All initialization happens in the constructor
- Use `@IVSCodeExtensionContext` to access `context.subscriptions`
- Contributions are registered in `contributions.ts` files using `asContributionFactory()`

#### 3. Dependency Injection Pattern
- Services use decorators like `@ILogService`
- Services are registered in `services.ts` files
- Constructor injection is automatic via `IInstantiationService`
- InstantiationService analyzes constructor parameters and provides dependencies

#### 4. Command Registration
- Commands use pattern `github.copilot.*`
- Register in constructor using `vscode.commands.registerCommand`
- Add to `context.subscriptions` for proper cleanup
- Commands defined in manifest, registered in code, then implemented

#### 5. Project Structure
- Layered architecture: common, vscode, node, vscode-node, worker, vscode-worker
- Each layer has specific runtime capabilities
- Features organized as contributions in feature folders
- 35+ proposed APIs used for cutting-edge functionality

#### 6. Advanced Contribution Points
- **Language Model Tools**: AI can call tools during conversation
- Tools have structured input/output schemas
- Users can reference tools directly in prompts (`@codebase`)
- Significantly more advanced than traditional VS Code extensions

## Questions to Explore
1. How does token budget management work in practice?
2. What's the exact flow of agent mode execution?
3. How are workspace symbols indexed and searched?
4. What's the caching strategy for embeddings?
5. How does the extension handle multiple model providers?

---
*Last Updated: August 4, 2025*
*Phase 1 Completed: August 4, 2025*
*Learning Duration: 6 weeks*
*Prerequisites: TypeScript, VS Code usage, Basic understanding of LLMs*