/**
 * Safety flags and validation for destructive Campaign Monitor operations
 * Provides dry-run mode and safety checks before executing critical operations
 */
import { z } from 'zod';
export type SafetyMode = 'strict' | 'normal' | 'unsafe';
export interface SafetyOptions {
    dryRun?: boolean;
    confirmDestructive?: boolean;
    requireConfirmation?: boolean;
    skipSafetyChecks?: boolean;
    safetyMode?: SafetyMode;
}
export interface SafetyCheck {
    type: 'warning' | 'error' | 'info';
    message: string;
    field?: string;
    recommendation?: string;
}
export interface SafetyValidation {
    canProceed: boolean;
    checks: SafetyCheck[];
    requiresConfirmation: boolean;
    dryRunMode: boolean;
}
export interface DestructiveOperation {
    operation: string;
    target: string;
    impact: 'low' | 'medium' | 'high' | 'critical';
    reversible: boolean;
    estimatedRecipients?: number;
}
/**
 * Safety configuration schema
 */
export declare const SafetyOptionsSchema: z.ZodObject<{
    dryRun: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    confirmDestructive: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    requireConfirmation: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    skipSafetyChecks: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    safetyMode: z.ZodDefault<z.ZodOptional<z.ZodEnum<["strict", "normal", "unsafe"]>>>;
}, "strip", z.ZodTypeAny, {
    dryRun: boolean;
    confirmDestructive: boolean;
    requireConfirmation: boolean;
    skipSafetyChecks: boolean;
    safetyMode: "strict" | "normal" | "unsafe";
}, {
    dryRun?: boolean | undefined;
    confirmDestructive?: boolean | undefined;
    requireConfirmation?: boolean | undefined;
    skipSafetyChecks?: boolean | undefined;
    safetyMode?: "strict" | "normal" | "unsafe" | undefined;
}>;
/**
 * Campaign Monitor operation types
 */
export declare enum OperationType {
    SEND_CAMPAIGN = "send_campaign",
    SCHEDULE_CAMPAIGN = "schedule_campaign",
    DELETE_CAMPAIGN = "delete_campaign",
    UNSCHEDULE_CAMPAIGN = "unschedule_campaign",
    DELETE_LIST = "delete_list",
    CLEAR_LIST = "clear_list",
    IMPORT_SUBSCRIBERS = "import_subscribers",
    DELETE_SEGMENT = "delete_segment",
    MODIFY_SEGMENT = "modify_segment",
    DELETE_TEMPLATE = "delete_template",
    UPDATE_TEMPLATE = "update_template"
}
/**
 * Safety validator for Campaign Monitor operations
 */
export declare class SafetyValidator {
    private safetyMode;
    private dryRunMode;
    private logger;
    constructor(safetyMode?: SafetyMode);
    /**
     * Validate destructive operation
     */
    validateOperation(operation: OperationType, target: string, context?: any, options?: SafetyOptions): SafetyValidation;
    /**
     * Execute destructive operation with safety checks
     */
    executeWithSafety<T>(operation: OperationType, target: string, executor: () => Promise<T>, context?: any, options?: SafetyOptions): Promise<T>;
    /**
     * Get operation-specific safety checks
     */
    private getOperationChecks;
    /**
     * Safety checks for campaign send operations
     */
    private getCampaignSendChecks;
    /**
     * Safety checks for campaign delete operations
     */
    private getCampaignDeleteChecks;
    /**
     * Safety checks for list delete operations
     */
    private getListDeleteChecks;
    /**
     * Safety checks for import operations
     */
    private getImportSubscribersChecks;
    /**
     * Check if date is recent (within last hour)
     */
    private isRecentlyCreated;
    /**
     * Check if list name indicates importance
     */
    private isImportantList;
    /**
     * Merge options with defaults
     */
    private mergeOptions;
    /**
     * Create mock result for dry run
     */
    private createDryRunResult;
}
/**
 * Global safety validator instance
 */
export declare const safetyValidator: SafetyValidator;
/**
 * Helper function to execute operations with safety
 */
export declare function executeSafely<T>(operation: OperationType, target: string, executor: () => Promise<T>, context?: any, options?: SafetyOptions): Promise<T>;
/**
 * Helper function to validate operations
 */
export declare function validateOperationSafety(operation: OperationType, target: string, context?: any, options?: SafetyOptions): SafetyValidation;
//# sourceMappingURL=safety.d.ts.map