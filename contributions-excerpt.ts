/*---------------------------------------------------------------------------------------------
 * Excerpt from src/extension/extension/vscode-node/contributions.ts
 * Shows how contributions are registered in the extension
 *--------------------------------------------------------------------------------------------*/

import { IExtensionContributionFactory, asContributionFactory } from '../../common/contributions';
import { HelloWorldContribution } from '../../learning/vscode-node/hello.contribution';
import { ConversationFeature } from '../../conversation/vscode-node/conversationFeature';
import { AuthenticationContrib } from '../../authentication/vscode-node/authentication.contribution';
// ... other imports

/**
 * THE CONTRIBUTION REGISTRY
 * 
 * This array is the master list of all features that should be loaded
 * when the extension starts. Think of it as a "plugin manifest."
 * 
 * How it works:
 * 1. Extension starts → reads this array
 * 2. InstantiationService creates each contribution
 * 3. Each contribution's constructor runs → feature is active!
 */
export const vscodeNodeContributions: IExtensionContributionFactory[] = [
    // Include base contributions that work in any environment
    ...vscodeContributions,
    
    // Add Node.js-specific contributions:
    asContributionFactory(HelloWorldContribution),     // Our tutorial contribution
    asContributionFactory(ConversationFeature),        // Main chat functionality
    asContributionFactory(AuthenticationContrib),      // GitHub authentication
    // ... 50+ other contributions that make up the full extension
];

/**
 * The asContributionFactory() wrapper tells the dependency injection system:
 * "When you need to create this contribution, look at its constructor parameters
 * and automatically provide the required services (@ILogService, etc.)"
 */