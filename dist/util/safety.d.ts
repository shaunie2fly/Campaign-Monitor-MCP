/**
 * Safety flags and validation utilities for Campaign Monitor MCP
 * Provides comprehensive safety checks and validation for operations
 */
import { z } from 'zod';
export interface SafetyConfig {
    /** Maximum number of subscribers per operation */
    maxSubscribersPerOperation: number;
    /** Maximum campaign send size */
    maxCampaignSendSize: number;
    /** Maximum number of API calls per minute */
    maxApiCallsPerMinute: number;
    /** Require confirmation for destructive operations */
    requireDestructiveConfirmation: boolean;
    /** Maximum age for data (in days) */
    maxDataAgeDays: number;
    /** Block operations during maintenance windows */
    blockDuringMaintenance: boolean;
    /** Require explicit consent for marketing operations */
    requireMarketingConsent: boolean;
}
export interface SafetyCheckResult {
    /** Whether the operation passes safety checks */
    safe: boolean;
    /** Safety violations found */
    violations: SafetyViolation[];
    /** Warnings (non-blocking) */
    warnings: SafetyWarning[];
    /** Recommended actions */
    recommendations: string[];
}
export interface SafetyViolation {
    type: 'rate_limit' | 'size_limit' | 'data_age' | 'permission' | 'maintenance' | 'consent';
    severity: 'error' | 'warning';
    message: string;
    field?: string;
    limit?: number;
    actual?: number;
}
export interface SafetyWarning {
    type: 'performance' | 'best_practice' | 'deprecated' | 'cost';
    message: string;
    recommendation?: string;
}
/**
 * Default safety configuration
 */
export declare const DEFAULT_SAFETY_CONFIG: SafetyConfig;
/**
 * Campaign Monitor specific safety rules
 */
export declare const CAMPAIGN_MONITOR_SAFETY_RULES: {
    /** Maximum number of recipients per campaign send */
    readonly MAX_CAMPAIGN_RECIPIENTS: 1000000;
    /** Maximum number of subscribers per import */
    readonly MAX_SUBSCRIBER_IMPORT: 50000;
    /** Minimum interval between campaign sends (minutes) */
    readonly MIN_CAMPAIGN_SEND_INTERVAL: 5;
    /** Maximum number of segments per list */
    readonly MAX_SEGMENTS_PER_LIST: 100;
    /** Maximum template size (KB) */
    readonly MAX_TEMPLATE_SIZE_KB: 500;
    /** Maximum number of custom fields per list */
    readonly MAX_CUSTOM_FIELDS: 30;
    /** Maximum export size (records) */
    readonly MAX_EXPORT_SIZE: 100000;
};
/**
 * Safety checker class
 */
export declare class SafetyChecker {
    private config;
    private maintenanceWindows;
    private logger;
    constructor(config?: SafetyConfig);
    /**
     * Check operation safety
     */
    checkOperationSafety(operation: string, params: Record<string, any>, context?: {
        clientId?: string;
        userId?: string;
        userRole?: string;
    }): Promise<SafetyCheckResult>;
    /**
     * Check if operation is in maintenance window
     */
    private checkMaintenanceWindows;
    /**
     * Check rate limits
     */
    private checkRateLimits;
    /**
     * Check size limits
     */
    private checkSizeLimits;
    /**
     * Check data age
     */
    private checkDataAge;
    /**
     * Check permissions
     */
    private checkPermissions;
    /**
     * Check consent requirements
     */
    private checkConsentRequirements;
    /**
     * Add operation-specific recommendations
     */
    private addRecommendations;
    /**
     * Helper methods for extracting values from params
     */
    private extractSubscriberCount;
    private extractRecipientCount;
    private extractTemplateSize;
    /**
     * Add maintenance window
     */
    addMaintenanceWindow(start: Date, end: Date, reason: string): void;
    /**
     * Get current safety configuration
     */
    getConfig(): SafetyConfig;
    /**
     * Update safety configuration
     */
    updateConfig(newConfig: Partial<SafetyConfig>): void;
}
/**
 * Global safety checker instance
 */
export declare const safetyChecker: SafetyChecker;
/**
 * Safety middleware helper
 */
export declare class SafetyHelper {
    /**
     * Execute operation with safety checks
     */
    static executeWithSafety<T>(operation: string, params: Record<string, any>, execute: () => Promise<T>, context?: {
        clientId?: string;
        userId?: string;
        userRole?: string;
    }): Promise<T>;
    /**
     * Validate parameters against safety rules
     */
    static validateParams<T>(schema: z.ZodSchema<T>, params: unknown): {
        success: true;
        data: T;
    } | {
        success: false;
        error: string;
    };
    /**
     * Get safety summary for operation
     */
    static getSafetySummary(operation: string, params: Record<string, any>, context?: {
        clientId?: string;
        userId?: string;
        userRole?: string;
    }): Promise<SafetyCheckResult>;
}
//# sourceMappingURL=safety.d.ts.map