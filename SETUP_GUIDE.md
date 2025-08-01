# VS Code Copilot Chat - Setup & Debug Guide

## Prerequisites
- Node.js 22.x
- VS Code Insiders (required for latest APIs)
- Git LFS

## Initial Setup
```bash
# 1. Install dependencies
npm install

# 2. Get GitHub token (run in terminal)
npm run get_token

# 3. Compile for development
npm run compile
```

## Running the Extension
1. Open VS Code Insiders in the project directory
2. Press F5 or go to Run > Start Debugging
3. Select "Launch Copilot Extension - Watch Mode"
4. A new VS Code window will open with the extension loaded

## Debugging
### Quick Debug Test
1. Set breakpoint at line 35 in `src/extension/extension/vscode-node/extension.ts`
2. Press F5 to launch
3. Breakpoint hits immediately on extension activation

### Key Breakpoint Locations
- **Extension Activation**: `src/extension/extension/vscode-node/extension.ts:35`
- **Chat Registration**: `src/extension/conversation/vscode-node/chatParticipants.ts:76`
- **Chat Handler**: `src/extension/conversation/vscode-node/chatParticipants.ts:94`

### Debug Controls
- F5: Continue
- F10: Step Over
- F11: Step Into
- Shift+F11: Step Out
- Hover over variables to inspect

## Common Commands
- `npm run compile` - Development build
- `npm run watch` - Watch mode
- `npm run lint` - Lint code
- `npm run typecheck` - Type checking
- `npm run test:unit` - Unit tests
- `npm run simulate` - AI scenario tests

## Troubleshooting
- If VS Code version error: Install VS Code Insiders
- If authentication fails: Run `npm run get_token` in terminal
- For debug logs: Use "Show Chat Debug View" command

## Architecture Notes
- Entry points in `src/extension/extension/`
- Chat features in `src/extension/conversation/`
- Tools in `src/extension/tools/`
- Platform services in `src/platform/`

Created: July 30, 2025