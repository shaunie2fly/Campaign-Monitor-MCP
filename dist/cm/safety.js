/**
 * Safety flags and validation for destructive Campaign Monitor operations
 * Provides dry-run mode and safety checks before executing critical operations
 */
import { z } from 'zod';
import { logger } from '../util/logger.js';
/**
 * Safety configuration schema
 */
export const SafetyOptionsSchema = z.object({
    dryRun: z.boolean().optional().default(false),
    confirmDestructive: z.boolean().optional().default(true),
    requireConfirmation: z.boolean().optional().default(false),
    skipSafetyChecks: z.boolean().optional().default(false),
    safetyMode: z.enum(['strict', 'normal', 'unsafe']).optional().default('normal'),
});
/**
 * Campaign Monitor operation types
 */
export var OperationType;
(function (OperationType) {
    // Campaign operations
    OperationType["SEND_CAMPAIGN"] = "send_campaign";
    OperationType["SCHEDULE_CAMPAIGN"] = "schedule_campaign";
    OperationType["DELETE_CAMPAIGN"] = "delete_campaign";
    OperationType["UNSCHEDULE_CAMPAIGN"] = "unschedule_campaign";
    // List operations
    OperationType["DELETE_LIST"] = "delete_list";
    OperationType["CLEAR_LIST"] = "clear_list";
    OperationType["IMPORT_SUBSCRIBERS"] = "import_subscribers";
    // Segment operations
    OperationType["DELETE_SEGMENT"] = "delete_segment";
    OperationType["MODIFY_SEGMENT"] = "modify_segment";
    // Template operations
    OperationType["DELETE_TEMPLATE"] = "delete_template";
    OperationType["UPDATE_TEMPLATE"] = "update_template";
})(OperationType || (OperationType = {}));
/**
 * Safety validator for Campaign Monitor operations
 */
export class SafetyValidator {
    safetyMode;
    dryRunMode;
    logger;
    constructor(safetyMode = 'normal') {
        this.safetyMode = safetyMode;
        this.dryRunMode = false;
        this.logger = logger.createChild();
    }
    /**
     * Validate destructive operation
     */
    validateOperation(operation, target, context = {}, options = {}) {
        const effectiveOptions = this.mergeOptions(options);
        const checks = [];
        let canProceed = true;
        // Set dry run mode if requested
        if (effectiveOptions.dryRun) {
            this.dryRunMode = true;
            checks.push({
                type: 'info',
                message: `DRY RUN MODE: ${operation} will not be executed`,
                recommendation: 'Remove dryRun option to execute the operation',
            });
        }
        // Skip safety checks if explicitly requested
        if (effectiveOptions.skipSafetyChecks || this.safetyMode === 'unsafe') {
            checks.push({
                type: 'warning',
                message: 'Safety checks disabled',
                recommendation: 'Enable safety checks for production environments',
            });
            return {
                canProceed: true,
                checks,
                requiresConfirmation: false,
                dryRunMode: effectiveOptions.dryRun || false,
            };
        }
        // Run operation-specific validations
        const operationChecks = this.getOperationChecks(operation, target, context);
        checks.push(...operationChecks);
        // Check for any errors
        const hasErrors = checks.some(check => check.type === 'error');
        const hasWarnings = checks.some(check => check.type === 'warning');
        // Determine if operation can proceed
        canProceed = !hasErrors;
        // Strict mode requires confirmation for any warnings
        const requiresConfirmation = effectiveOptions.requireConfirmation ||
            (this.safetyMode === 'strict' && hasWarnings) ||
            effectiveOptions.confirmDestructive;
        return {
            canProceed,
            checks,
            requiresConfirmation,
            dryRunMode: effectiveOptions.dryRun || false,
        };
    }
    /**
     * Execute destructive operation with safety checks
     */
    async executeWithSafety(operation, target, executor, context = {}, options = {}) {
        const validation = this.validateOperation(operation, target, context, options);
        // Log all safety checks
        for (const check of validation.checks) {
            this.logger.logOperationCheck(operation, target, check);
        }
        // Don't proceed if validation fails
        if (!validation.canProceed) {
            const errorMessages = validation.checks
                .filter(check => check.type === 'error')
                .map(check => check.message)
                .join('; ');
            throw new Error(`Operation blocked by safety checks: ${errorMessages}`);
        }
        // Log dry run
        if (validation.dryRunMode) {
            this.logger.info(`DRY RUN: Would execute ${operation} on ${target}`, {
                context: {
                    operation,
                    target,
                    ...context,
                },
            });
            // Return mock result for dry run
            return this.createDryRunResult(operation, target);
        }
        // Require confirmation if needed
        if (validation.requiresConfirmation) {
            this.logger.warn(`DESTRUCTIVE OPERATION REQUIRES CONFIRMATION: ${operation} on ${target}`, {
                context: {
                    operation,
                    target,
                    checks: validation.checks,
                },
            });
        }
        // Execute the operation
        try {
            this.logger.info(`Executing ${operation} on ${target}`, {
                context: {
                    operation,
                    target,
                    dryRun: validation.dryRunMode,
                },
            });
            const result = await executor();
            this.logger.info(`Successfully executed ${operation} on ${target}`, {
                context: {
                    operation,
                    target,
                },
            });
            return result;
        }
        catch (error) {
            this.logger.error(`Failed to execute ${operation} on ${target}`, {
                error: error instanceof Error ? error : new Error(String(error)),
                context: {
                    operation,
                    target,
                },
            });
            throw error;
        }
    }
    /**
     * Get operation-specific safety checks
     */
    getOperationChecks(operation, target, context) {
        const checks = [];
        switch (operation) {
            case OperationType.SEND_CAMPAIGN:
                checks.push(...this.getCampaignSendChecks(target, context));
                break;
            case OperationType.DELETE_CAMPAIGN:
                checks.push(...this.getCampaignDeleteChecks(target, context));
                break;
            case OperationType.DELETE_LIST:
                checks.push(...this.getListDeleteChecks(target, context));
                break;
            case OperationType.IMPORT_SUBSCRIBERS:
                checks.push(...this.getImportSubscribersChecks(target, context));
                break;
            default:
                checks.push({
                    type: 'info',
                    message: `Executing ${operation} operation`,
                });
        }
        return checks;
    }
    /**
     * Safety checks for campaign send operations
     */
    getCampaignSendChecks(campaignId, context) {
        const checks = [];
        const { sendDate = 'Immediately', recipients } = context;
        // Check for immediate sends
        if (sendDate === 'Immediately') {
            checks.push({
                type: 'warning',
                message: 'Campaign will be sent immediately to all recipients',
                recommendation: 'Consider scheduling for a specific time to review content',
            });
        }
        // Check recipient count
        if (recipients && recipients > 10000) {
            checks.push({
                type: 'warning',
                message: `Large campaign with ${recipients.toLocaleString()} recipients`,
                recommendation: 'Consider sending a test campaign first',
            });
        }
        // Check for test campaigns
        if (campaignId.toLowerCase().includes('test') || campaignId.toLowerCase().includes('draft')) {
            checks.push({
                type: 'error',
                message: 'Campaign appears to be a test campaign',
                recommendation: 'Verify this is not a test campaign before sending',
            });
        }
        return checks;
    }
    /**
     * Safety checks for campaign delete operations
     */
    getCampaignDeleteChecks(campaignId, context) {
        const checks = [];
        const { campaignStatus, sentDate } = context;
        // Check if campaign has been sent
        if (campaignStatus === 'sent' || sentDate) {
            checks.push({
                type: 'error',
                message: 'Cannot delete a campaign that has already been sent',
                recommendation: 'Archive the campaign instead of deleting',
            });
        }
        // Check for recently created campaigns
        if (context.createdDate && this.isRecentlyCreated(context.createdDate)) {
            checks.push({
                type: 'warning',
                message: 'Recently created campaign',
                recommendation: 'Verify this campaign should be deleted',
            });
        }
        return checks;
    }
    /**
     * Safety checks for list delete operations
     */
    getListDeleteChecks(listId, context) {
        const checks = [];
        const { subscriberCount, listName } = context;
        // Check subscriber count
        if (subscriberCount && subscriberCount > 0) {
            checks.push({
                type: 'error',
                message: `List contains ${subscriberCount.toLocaleString()} subscribers`,
                recommendation: 'Export subscribers before deleting the list',
            });
        }
        // Check for important list names
        if (listName && this.isImportantList(listName)) {
            checks.push({
                type: 'error',
                message: 'List appears to be important based on its name',
                recommendation: 'Verify this list can be safely deleted',
            });
        }
        return checks;
    }
    /**
     * Safety checks for import operations
     */
    getImportSubscribersChecks(listId, context) {
        const checks = [];
        const { subscriberCount, resubscribe = false } = context;
        // Check for large imports
        if (subscriberCount && subscriberCount > 50000) {
            checks.push({
                type: 'warning',
                message: `Large import of ${subscriberCount.toLocaleString()} subscribers`,
                recommendation: 'Consider processing in smaller batches',
            });
        }
        // Check resubscribe setting
        if (!resubscribe) {
            checks.push({
                type: 'info',
                message: 'Previously unsubscribed users will not be resubscribed',
                recommendation: 'Enable resubscribe if you want to re-engage unsubscribed users',
            });
        }
        return checks;
    }
    /**
     * Check if date is recent (within last hour)
     */
    isRecentlyCreated(dateString) {
        const created = new Date(dateString);
        const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
        return created > hourAgo;
    }
    /**
     * Check if list name indicates importance
     */
    isImportantList(listName) {
        const importantKeywords = [
            'master', 'main', 'primary', 'all', 'customers',
            'active', 'important', 'production', 'live'
        ];
        const lowerName = listName.toLowerCase();
        return importantKeywords.some(keyword => lowerName.includes(keyword));
    }
    /**
     * Merge options with defaults
     */
    mergeOptions(options) {
        return {
            dryRun: options.dryRun || false,
            confirmDestructive: options.confirmDestructive !== false,
            requireConfirmation: options.requireConfirmation || false,
            skipSafetyChecks: options.skipSafetyChecks || false,
            safetyMode: options.safetyMode || this.safetyMode,
        };
    }
    /**
     * Create mock result for dry run
     */
    createDryRunResult(operation, target) {
        return {
            dryRun: true,
            operation,
            target,
            message: `Dry run: ${operation} would have been executed on ${target}`,
            timestamp: new Date().toISOString(),
        };
    }
}
/**
 * Global safety validator instance
 */
export const safetyValidator = new SafetyValidator();
/**
 * Helper function to execute operations with safety
 */
export function executeSafely(operation, target, executor, context = {}, options = {}) {
    return safetyValidator.executeWithSafety(operation, target, executor, context, options);
}
/**
 * Helper function to validate operations
 */
export function validateOperationSafety(operation, target, context = {}, options = {}) {
    return safetyValidator.validateOperation(operation, target, context, options);
}
//# sourceMappingURL=safety.js.map