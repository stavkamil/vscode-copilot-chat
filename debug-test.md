# Debugging Quick Reference

## Recommended Breakpoints:

1. **Extension Activation** (Immediate trigger)
   - File: `src/extension/extension/vscode-node/extension.ts`
   - Line: 35 (activate function)

2. **Chat Registration** (When chat initializes)
   - File: `src/extension/conversation/vscode-node/chatParticipants.ts`
   - Line: 76 (register method)
   - Line: 93 (createAgent method)

3. **Chat Message Handler** (When you send a chat message)
   - File: `src/extension/conversation/vscode-node/chatParticipants.ts`
   - Line: 94 (getChatParticipantHandler call)

## How to Set Breakpoints:
1. Open the file in VS Code Insiders (main window)
2. Click in the gutter (left of line numbers) to set a red dot
3. Or press F9 on the line you want to break on

## Trigger Points:
- Activation: Happens immediately on launch
- Chat Registration: Open Chat view (Ctrl/Cmd+Alt+I)
- Message Handler: Type a message in chat

## Debug Tips:
- Hover over variables to see values
- Use Debug Console for expressions
- Check Variables panel for all locals
- Use Call Stack to see execution path