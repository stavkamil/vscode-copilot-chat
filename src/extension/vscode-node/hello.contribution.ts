/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

/**
 * WHAT THIS FILE DOES:
 * ===================
 * This is a "contribution" - a self-contained feature module in the VS Code Copilot Chat extension.
 * 
 * KEY CONCEPTS:
 * 1. A contribution is like a plugin within the extension
 * 2. It gets automatically loaded when the extension starts
 * 3. It can register commands, UI elements, event handlers, etc.
 * 4. It follows the dependency injection pattern
 * 
 * LIFECYCLE:
 * 1. Extension starts → reads contributions.ts → finds HelloWorldContribution
 * 2. InstantiationService creates an instance using the constructor
 * 3. Constructor runs immediately (this is where we set everything up)
 * 4. When extension shuts down, dispose() is called for cleanup
 * 
 * WHY CONSTRUCTOR INSTEAD OF ACTIVATE()?
 * The IExtensionContribution interface doesn't have an activate() method!
 * All initialization happens in the constructor. This was our key learning.
 */

import * as vscode from 'vscode';
import { ILogService } from '../../../platform/log/common/logService';
import { IVSCodeExtensionContext } from '../../../platform/extContext/common/extensionContext';
import { IExtensionContribution } from '../../common/contributions';

/**
 * A simple Hello World contribution to learn the extension architecture
 */
export class HelloWorldContribution implements IExtensionContribution {
	/**
	 * CONSTRUCTOR - This is where ALL the magic happens!
	 * 
	 * The @ILogService and @IVSCodeExtensionContext decorators are dependency injection markers.
	 * The InstantiationService automatically provides these services when creating our contribution.
	 * 
	 * @ILogService - Provides structured logging throughout the extension
	 * @IVSCodeExtensionContext - Provides access to the VS Code extension context (subscriptions, etc.)
	 */
	constructor(
		@ILogService private readonly logService: ILogService,
		@IVSCodeExtensionContext private readonly context: IVSCodeExtensionContext
	) {
		// Log to the extension's output channel (View > Output > "GitHub Copilot Chat")
		this.logService.info('[HelloWorld] Contribution is being constructed and activated!');
		// Also log to Debug Console when debugging
		console.log('[HelloWorld] Constructor called - activating features!');

		// STEP 1: Register a VS Code command
		// Commands are the primary way users interact with extensions
		// The command ID follows the pattern: github.copilot.{feature}.{action}
		this.context.subscriptions.push(
			vscode.commands.registerCommand('github.copilot.learning.helloWorld', () => {
				// This function runs when the command is executed
				this.logService.info('[HelloWorld] Command executed!');
				console.log('[HelloWorld] Command executed!');
				// Show a notification to the user
				vscode.window.showInformationMessage('Hello from Copilot Learning! 🎉');
			})
		);

		// STEP 2: Create a status bar item (appears at bottom of VS Code)
		// StatusBarAlignment.Right = right side of status bar
		// Priority 100 = ordering relative to other items (higher = more left)
		const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
		statusBarItem.text = '$(book) Learning'; // $(book) is an icon from VS Code's icon set
		statusBarItem.tooltip = 'Click to say hello!';
		statusBarItem.command = 'github.copilot.learning.helloWorld'; // Links to our command
		statusBarItem.show(); // Make it visible
		
		// IMPORTANT: Add to subscriptions for automatic cleanup
		// When the extension deactivates, all items in context.subscriptions are disposed
		this.context.subscriptions.push(statusBarItem);

		this.logService.info('[HelloWorld] Status bar item and command registered!');
	}

	dispose(): void {
		this.logService.info('[HelloWorld] Disposing Hello World contribution...');
		// Disposal is handled by context.subscriptions
	}
}