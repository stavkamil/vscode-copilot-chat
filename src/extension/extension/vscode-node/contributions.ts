/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

/**
 * WHAT THIS FILE DOES:
 * ===================
 * This is the MASTER LIST of all features (contributions) that should be loaded
 * when the extension runs in a Node.js environment (desktop VS Code).
 * 
 * Think of this as the "plugin registry" or "feature manifest" for the extension.
 * 
 * HOW IT WORKS:
 * 1. Extension starts → extension.ts reads this file
 * 2. Each contribution in the array is instantiated by the InstantiationService
 * 3. Contributions initialize themselves in their constructors
 * 4. The extension now has all these features active!
 * 
 * CONTRIBUTION TYPES:
 * - Chat features (ConversationFeature, ChatQuotaContribution)
 * - UI enhancements (InlineChatHintFeature, StatusBar items)
 * - Commands (DebugCommandsContribution, SearchPanelCommands)
 * - Tools for AI (ToolsContribution)
 * - Background services (TelemetryContribution, AuthenticationContrib)
 * 
 * IMPORTANT ARCHITECTURE NOTE:
 * There are THREE contribution files:
 * 1. vscode/contributions.ts - Features that work in ANY environment
 * 2. vscode-node/contributions.ts (THIS FILE) - Features that need Node.js
 * 3. vscode-worker/contributions.ts - Features for web browser environment
 */

import { AuthenticationContrib } from '../../authentication/vscode-node/authentication.contribution';
import { BYOKContrib } from '../../byok/vscode-node/byokContribution';
import { ChatQuotaContribution } from '../../chat/vscode-node/chatQuota.contribution';
import * as chatBlockLanguageContribution from '../../codeBlocks/vscode-node/chatBlockLanguageFeatures.contribution';
import { IExtensionContributionFactory, asContributionFactory } from '../../common/contributions';
import { ConfigurationMigrationContribution } from '../../configuration/vscode-node/configurationMigration';
import { ContextKeysContribution } from '../../contextKeys/vscode-node/contextKeys.contribution';
import { AiMappedEditsContrib } from '../../conversation/vscode-node/aiMappedEditsContrib';
import { ConversationFeature } from '../../conversation/vscode-node/conversationFeature';
import { FeedbackCommandContribution } from '../../conversation/vscode-node/feedbackContribution';
import { LanguageModelAccess } from '../../conversation/vscode-node/languageModelAccess';
import { LogWorkspaceStateContribution } from '../../conversation/vscode-node/logWorkspaceState';
import { RemoteAgentContribution } from '../../conversation/vscode-node/remoteAgents';
import { WalkthroughCommandContribution } from '../../getting-started/vscode-node/commands';
import * as newWorkspaceContribution from '../../getting-started/vscode-node/newWorkspace.contribution';
import { IgnoredFileProviderContribution } from '../../ignore/vscode-node/ignoreProvider';
import { InlineChatHintFeature } from '../../inlineChat/vscode-node/inlineChatHint';
import { InlineEditProviderFeature } from '../../inlineEdits/vscode-node/inlineEditProviderFeature';
import { FixTestFailureContribution } from '../../intents/vscode-node/fixTestFailureContributions';
import { TestGenLensContribution } from '../../intents/vscode-node/testGenLens';
import { LoggingActionsContrib } from '../../log/vscode-node/loggingActions';
import { RequestLogTree } from '../../log/vscode-node/requestLogTree';
import { McpSetupCommands } from '../../mcp/vscode-node/commands';
import { NotebookFollowCommands } from '../../notebook/vscode-node/followActions';
import { CopilotDebugCommandContribution } from '../../onboardDebug/vscode-node/copilotDebugCommandContribution';
import { OnboardTerminalTestsContribution } from '../../onboardDebug/vscode-node/onboardTerminalTestsContribution';
import { DebugCommandsContribution } from '../../prompt/vscode-node/debugCommands';
import { RenameSuggestionsContrib } from '../../prompt/vscode-node/renameSuggestions';
import { PromptFileContextContribution } from '../../promptFileContext/vscode-node/promptFileContextService';
import { RelatedFilesProviderContribution } from '../../relatedFiles/vscode-node/relatedFiles.contribution';
import { SearchPanelCommands } from '../../search/vscode-node/commands';
import { SettingsSchemaFeature } from '../../settingsSchema/vscode-node/settingsSchemaFeature';
import { SurveyCommandContribution } from '../../survey/vscode-node/surveyCommands';
import { SetupTestsContribution } from '../../testing/vscode/setupTestContributions';
import { ToolsContribution } from '../../tools/vscode-node/tools';
import { InlineCompletionContribution } from '../../typescriptContext/vscode-node/languageContextService';
import * as workspaceChunkSearchContribution from '../../workspaceChunkSearch/node/workspaceChunkSearch.contribution';
import * as workspaceIndexingContribution from '../../workspaceChunkSearch/vscode-node/workspaceChunkSearch.contribution';
import { WorkspaceRecorderFeature } from '../../workspaceRecorder/vscode-node/workspaceRecorderFeature';
import vscodeContributions from '../vscode/contributions';
import { HelloWorldContribution } from '../../learning/vscode-node/hello.contribution';

// ###################################################################################################
// ###                                                                                             ###
// ###                   Node contributions run ONLY in node.js extension host.                    ###
// ###                                                                                             ###
// ### !!! Prefer to list contributions in ../vscode/contributions.ts to support them anywhere !!! ###
// ###                                                                                             ###
// ###################################################################################################

/**
 * THE MAIN CONTRIBUTION ARRAY
 * 
 * This array lists ALL the features that will be loaded. Each entry is a "factory"
 * that knows how to create the contribution when needed.
 * 
 * HOW TO ADD A NEW CONTRIBUTION:
 * 1. Create your contribution class (implements IExtensionContribution)
 * 2. Import it at the top of this file
 * 3. Add it to this array using asContributionFactory(YourClass)
 * 
 * The asContributionFactory() wrapper tells the InstantiationService how to 
 * create your contribution with proper dependency injection.
 */
export const vscodeNodeContributions: IExtensionContributionFactory[] = [
	// First, include ALL contributions from the base vscode layer
	// These are features that work in any environment (browser or desktop)
	...vscodeContributions,
	
	// Then add Node.js-specific contributions below:
	
	asContributionFactory(HelloWorldContribution), // Our learning contribution - adds a command and status bar item
	asContributionFactory(ConversationFeature), // Main chat UI and conversation handling
	workspaceChunkSearchContribution,
	asContributionFactory(AuthenticationContrib),
	chatBlockLanguageContribution,
	asContributionFactory(LoggingActionsContrib),
	asContributionFactory(ContextKeysContribution),
	asContributionFactory(CopilotDebugCommandContribution),
	asContributionFactory(DebugCommandsContribution),
	asContributionFactory(LanguageModelAccess),
	asContributionFactory(WalkthroughCommandContribution),
	asContributionFactory(InlineEditProviderFeature),
	asContributionFactory(SettingsSchemaFeature),
	asContributionFactory(WorkspaceRecorderFeature),
	asContributionFactory(SurveyCommandContribution),
	asContributionFactory(FeedbackCommandContribution),
	asContributionFactory(InlineCompletionContribution),
	asContributionFactory(SearchPanelCommands),
	asContributionFactory(ChatQuotaContribution),
	asContributionFactory(NotebookFollowCommands),
	asContributionFactory(PromptFileContextContribution),
	workspaceIndexingContribution,
];

/**
 * These contributions are special in that they are only instantiated
 * when the user is logged in and chat is enabled.
 * Anything that contributes a copilot chat feature that doesn't need
 * to run when chat is not enabled should be added here.
*/
export const vscodeNodeChatContributions: IExtensionContributionFactory[] = [
	asContributionFactory(ConfigurationMigrationContribution),
	asContributionFactory(TestGenLensContribution),
	asContributionFactory(RequestLogTree),
	asContributionFactory(InlineChatHintFeature),
	asContributionFactory(OnboardTerminalTestsContribution),
	asContributionFactory(ToolsContribution),
	asContributionFactory(RemoteAgentContribution),
	asContributionFactory(AiMappedEditsContrib),
	asContributionFactory(RenameSuggestionsContrib),
	asContributionFactory(LogWorkspaceStateContribution),
	asContributionFactory(SetupTestsContribution),
	asContributionFactory(FixTestFailureContribution),
	asContributionFactory(IgnoredFileProviderContribution),
	asContributionFactory(RelatedFilesProviderContribution),
	asContributionFactory(BYOKContrib),
	asContributionFactory(McpSetupCommands),
	newWorkspaceContribution,
];
