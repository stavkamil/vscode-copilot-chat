/*---------------------------------------------------------------------------------------------
 * Clean example for blog tutorial - HelloWorldContribution
 * This demonstrates the key patterns for VS Code extension contributions
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import { ILogService } from '../../../platform/log/common/logService';
import { IVSCodeExtensionContext } from '../../../platform/extContext/common/extensionContext';
import { IExtensionContribution } from '../../common/contributions';

/**
 * A simple Hello World contribution demonstrating VS Code extension architecture patterns
 * 
 * Key concepts demonstrated:
 * - Constructor-based initialization (no activate() method)
 * - Dependency injection with decorators
 * - Proper resource management via context.subscriptions
 * - Command and UI element registration
 */
export class HelloWorldContribution implements IExtensionContribution {
    constructor(
        @ILogService private readonly logService: ILogService,
        @IVSCodeExtensionContext private readonly context: IVSCodeExtensionContext
    ) {
        // All initialization happens in the constructor!
        this.logService.info('[HelloWorld] Initializing Hello World feature...');

        // Register a command that users can invoke from Command Palette
        this.context.subscriptions.push(
            vscode.commands.registerCommand('github.copilot.learning.helloWorld', () => {
                this.logService.info('[HelloWorld] Command executed!');
                vscode.window.showInformationMessage('Hello from Copilot Learning! 🎉');
            })
        );

        // Create a status bar item that users can click
        const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        statusBarItem.text = '$(book) Learning';
        statusBarItem.tooltip = 'Click to say hello!';
        statusBarItem.command = 'github.copilot.learning.helloWorld';
        statusBarItem.show();
        
        // CRITICAL: Add to subscriptions for automatic cleanup
        this.context.subscriptions.push(statusBarItem);

        this.logService.info('[HelloWorld] Hello World feature initialized successfully!');
    }

    dispose(): void {
        this.logService.info('[HelloWorld] Cleaning up Hello World feature...');
        // Cleanup is automatic via context.subscriptions - no manual cleanup needed!
    }
}