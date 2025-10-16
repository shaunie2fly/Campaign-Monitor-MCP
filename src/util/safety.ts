/**
 * Safety flags and validation utilities for Campaign Monitor MCP
 * Provides comprehensive safety checks and validation for operations
 */

import { z } from 'zod';
import { logger } from './logger.js';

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
export const DEFAULT_SAFETY_CONFIG: SafetyConfig = {
  maxSubscribersPerOperation: 10000,
  maxCampaignSendSize: 1000000,
  maxApiCallsPerMinute: 100,
  requireDestructiveConfirmation: true,
  maxDataAgeDays: 365,
  blockDuringMaintenance: true,
  requireMarketingConsent: true,
};

/**
 * Campaign Monitor specific safety rules
 */
export const CAMPAIGN_MONITOR_SAFETY_RULES = {
  /** Maximum number of recipients per campaign send */
  MAX_CAMPAIGN_RECIPIENTS: 1000000,
  /** Maximum number of subscribers per import */
  MAX_SUBSCRIBER_IMPORT: 50000,
  /** Minimum interval between campaign sends (minutes) */
  MIN_CAMPAIGN_SEND_INTERVAL: 5,
  /** Maximum number of segments per list */
  MAX_SEGMENTS_PER_LIST: 100,
  /** Maximum template size (KB) */
  MAX_TEMPLATE_SIZE_KB: 500,
  /** Maximum number of custom fields per list */
  MAX_CUSTOM_FIELDS: 30,
  /** Maximum export size (records) */
  MAX_EXPORT_SIZE: 100000,
} as const;

/**
 * Safety checker class
 */
export class SafetyChecker {
  private config: SafetyConfig;
  private maintenanceWindows: Array<{
    start: Date;
    end: Date;
    reason: string;
  }> = [];
  private logger = logger.createChild();

  constructor(config: SafetyConfig = DEFAULT_SAFETY_CONFIG) {
    this.config = config;
  }

  /**
   * Check operation safety
   */
  async checkOperationSafety(
    operation: string,
    params: Record<string, any>,
    context?: {
      clientId?: string;
      userId?: string;
      userRole?: string;
    }
  ): Promise<SafetyCheckResult> {
    const violations: SafetyViolation[] = [];
    const warnings: SafetyWarning[] = [];
    const recommendations: string[] = [];

    // Check maintenance windows
    this.checkMaintenanceWindows(operation, violations);

    // Check rate limits
    this.checkRateLimits(operation, violations);

    // Check size limits
    this.checkSizeLimits(operation, params, violations, warnings);

    // Check data age
    this.checkDataAge(operation, params, violations);

    // Check permissions
    if (context) {
      this.checkPermissions(operation, context, violations);
    }

    // Check consent requirements
    this.checkConsentRequirements(operation, params, violations);

    // Add operation-specific recommendations
    this.addRecommendations(operation, params, recommendations);

    const result: SafetyCheckResult = {
      safe: violations.filter(v => v.severity === 'error').length === 0,
      violations,
      warnings,
      recommendations,
    };

    this.logger.info('Safety check completed', {
      context: {
        operation,
        safe: result.safe,
        violationCount: violations.length,
        warningCount: warnings.length,
      },
    });

    return result;
  }

  /**
   * Check if operation is in maintenance window
   */
  private checkMaintenanceWindows(operation: string, violations: SafetyViolation[]): void {
    if (!this.config.blockDuringMaintenance) {
      return;
    }

    const now = new Date();
    for (const window of this.maintenanceWindows) {
      if (now >= window.start && now <= window.end) {
        violations.push({
          type: 'maintenance',
          severity: 'error',
          message: `Operation blocked during maintenance: ${window.reason}`,
        });
        break;
      }
    }
  }

  /**
   * Check rate limits
   */
  private checkRateLimits(operation: string, violations: SafetyViolation[]): void {
    // This would integrate with the rate limiting system
    // For now, we'll add a placeholder check
    if (operation.includes('send') || operation.includes('campaign')) {
      // Campaign sending operations have stricter rate limits
      violations.push({
        type: 'rate_limit',
        severity: 'warning',
        message: 'Campaign sending operations are rate limited',
        limit: 10,
        actual: 1, // This would be dynamic
      });
    }
  }

  /**
   * Check size limits
   */
  private checkSizeLimits(
    operation: string,
    params: Record<string, any>,
    violations: SafetyViolation[],
    warnings: SafetyWarning[]
  ): void {
    // Check subscriber operations
    if (operation.includes('subscriber') || operation.includes('import')) {
      const subscriberCount = this.extractSubscriberCount(params);
      if (subscriberCount > this.config.maxSubscribersPerOperation) {
        violations.push({
          type: 'size_limit',
          severity: 'error',
          message: `Too many subscribers for single operation`,
          field: 'subscribers',
          limit: this.config.maxSubscribersPerOperation,
          actual: subscriberCount,
        });
      } else if (subscriberCount > this.config.maxSubscribersPerOperation * 0.8) {
        warnings.push({
          type: 'performance',
          message: `Large subscriber operation may take significant time`,
          recommendation: 'Consider processing in smaller batches',
        });
      }
    }

    // Check campaign send size
    if (operation.includes('send') && operation.includes('campaign')) {
      const recipientCount = this.extractRecipientCount(params);
      if (recipientCount > this.config.maxCampaignSendSize) {
        violations.push({
          type: 'size_limit',
          severity: 'error',
          message: `Campaign send size exceeds maximum limit`,
          field: 'recipients',
          limit: this.config.maxCampaignSendSize,
          actual: recipientCount,
        });
      }
    }

    // Check template size
    if (operation.includes('template')) {
      const templateSize = this.extractTemplateSize(params);
      if (templateSize > CAMPAIGN_MONITOR_SAFETY_RULES.MAX_TEMPLATE_SIZE_KB) {
        violations.push({
          type: 'size_limit',
          severity: 'error',
          message: `Template size exceeds maximum limit`,
          field: 'template',
          limit: CAMPAIGN_MONITOR_SAFETY_RULES.MAX_TEMPLATE_SIZE_KB,
          actual: templateSize,
        });
      }
    }
  }

  /**
   * Check data age
   */
  private checkDataAge(
    operation: string,
    params: Record<string, any>,
    violations: SafetyViolation[]
  ): void {
    const dateFields = ['date', 'createdDate', 'sentDate', 'addedDate'];
    const now = new Date();

    for (const field of dateFields) {
      if (params[field]) {
        const paramDate = new Date(params[field]);
        const ageInDays = (now.getTime() - paramDate.getTime()) / (1000 * 60 * 60 * 24);

        if (ageInDays > this.config.maxDataAgeDays) {
          violations.push({
            type: 'data_age',
            severity: 'warning',
            message: `Data is older than recommended maximum age`,
            field,
            limit: this.config.maxDataAgeDays,
            actual: Math.floor(ageInDays),
          });
        }
      }
    }
  }

  /**
   * Check permissions
   */
  private checkPermissions(
    operation: string,
    context: { clientId?: string; userId?: string; userRole?: string },
    violations: SafetyViolation[]
  ): void {
    // Destructive operations require elevated permissions
    const destructiveOperations = ['delete', 'remove', 'unsubscribe'];
    const isDestructive = destructiveOperations.some(op => operation.includes(op));

    if (isDestructive && this.config.requireDestructiveConfirmation) {
      violations.push({
        type: 'permission',
        severity: 'error',
        message: 'Destructive operations require explicit confirmation',
      });
    }

    // Marketing operations require marketing consent
    const marketingOperations = ['send', 'campaign', 'subscribe'];
    const isMarketing = marketingOperations.some(op => operation.includes(op));

    if (isMarketing && this.config.requireMarketingConsent) {
      violations.push({
        type: 'consent',
        severity: 'error',
        message: 'Marketing operations require explicit consent confirmation',
      });
    }
  }

  /**
   * Check consent requirements
   */
  private checkConsentRequirements(
    operation: string,
    params: Record<string, any>,
    violations: SafetyViolation[]
  ): void {
    if (operation.includes('subscribe') || operation.includes('add')) {
      // Check if consent parameters are provided
      const hasConsent = params.consent || params.marketingConsent || params.optIn;
      if (!hasConsent && this.config.requireMarketingConsent) {
        violations.push({
          type: 'consent',
          severity: 'error',
          message: 'Subscriber operations require explicit consent',
          field: 'consent',
        });
      }
    }
  }

  /**
   * Add operation-specific recommendations
   */
  private addRecommendations(
    operation: string,
    params: Record<string, any>,
    recommendations: string[]
  ): void {
    if (operation.includes('send') && operation.includes('campaign')) {
      recommendations.push('Consider sending a test campaign first');
      recommendations.push('Verify all links and content before sending');
    }

    if (operation.includes('import') || operation.includes('subscriber')) {
      recommendations.push('Validate email addresses before importing');
      recommendations.push('Consider segmenting new subscribers');
    }

    if (operation.includes('delete')) {
      recommendations.push('This action cannot be undone');
      recommendations.push('Consider archiving instead of deleting');
    }
  }

  /**
   * Helper methods for extracting values from params
   */
  private extractSubscriberCount(params: Record<string, any>): number {
    if (Array.isArray(params.subscribers)) {
      return params.subscribers.length;
    }
    if (Array.isArray(params.emailAddresses)) {
      return params.emailAddresses.length;
    }
    if (typeof params.subscriberCount === 'number') {
      return params.subscriberCount;
    }
    return 0;
  }

  private extractRecipientCount(params: Record<string, any>): number {
    if (typeof params.recipientCount === 'number') {
      return params.recipientCount;
    }
    if (Array.isArray(params?.listIds)) {
      // This would require API call to get actual counts
      return 0;
    }
    return 0;
  }

  private extractTemplateSize(params: Record<string, any>): number {
    if (params.htmlContent) {
      return new Blob([params.htmlContent]).size / 1024; // Size in KB
    }
    if (params.htmlUrl) {
      // This would require fetching the URL to get size
      return 0;
    }
    return 0;
  }

  /**
   * Add maintenance window
   */
  addMaintenanceWindow(start: Date, end: Date, reason: string): void {
    this.maintenanceWindows.push({ start, end, reason });

    // Clean up past maintenance windows
    const now = new Date();
    this.maintenanceWindows = this.maintenanceWindows.filter(
      window => window.end > now
    );

    this.logger.info('Maintenance window added', {
      context: {
        start: start.toISOString(),
        end: end.toISOString(),
        reason,
        totalWindows: this.maintenanceWindows.length,
      },
    });
  }

  /**
   * Get current safety configuration
   */
  getConfig(): SafetyConfig {
    return { ...this.config };
  }

  /**
   * Update safety configuration
   */
  updateConfig(newConfig: Partial<SafetyConfig>): void {
    this.config = { ...this.config, ...newConfig };

    this.logger.info('Safety configuration updated', {
      context: {
        updatedFields: Object.keys(newConfig),
        newConfig: this.config,
      },
    });
  }
}

/**
 * Global safety checker instance
 */
export const safetyChecker = new SafetyChecker();

/**
 * Safety middleware helper
 */
export class SafetyHelper {
  /**
   * Execute operation with safety checks
   */
  static async executeWithSafety<T>(
    operation: string,
    params: Record<string, any>,
    execute: () => Promise<T>,
    context?: {
      clientId?: string;
      userId?: string;
      userRole?: string;
    }
  ): Promise<T> {
    const safetyResult = await safetyChecker.checkOperationSafety(operation, params, context);

    if (!safetyResult.safe) {
      const errorMessages = safetyResult.violations
        .filter(v => v.severity === 'error')
        .map(v => v.message)
        .join('; ');

      throw new Error(`Safety check failed: ${errorMessages}`);
    }

    // Log warnings
    if (safetyResult.warnings.length > 0) {
      logger.warn('Safety warnings for operation', {
        context: {
          operation,
          warnings: safetyResult.warnings,
        },
      });
    }

    // Log recommendations
    if (safetyResult.recommendations.length > 0) {
      logger.info('Safety recommendations for operation', {
        context: {
          operation,
          recommendations: safetyResult.recommendations,
        },
      });
    }

    try {
      const result = await execute();
      return result;
    } catch (error) {
      logger.error('Operation failed after safety checks', {
        error: error instanceof Error ? error : new Error(String(error)),
        context: {
          operation,
          params,
        },
      });
      throw error;
    }
  }

  /**
   * Validate parameters against safety rules
   */
  static validateParams<T>(
    schema: z.ZodSchema<T>,
    params: unknown
  ): { success: true; data: T } | { success: false; error: string } {
    try {
      const data = schema.parse(params);
      return { success: true, data };
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join('; ');
        return { success: false, error: `Validation failed: ${errorMessage}` };
      }
      return { success: false, error: 'Validation failed: Unknown error' };
    }
  }

  /**
   * Get safety summary for operation
   */
  static async getSafetySummary(
    operation: string,
    params: Record<string, any>,
    context?: {
      clientId?: string;
      userId?: string;
      userRole?: string;
    }
  ): Promise<SafetyCheckResult> {
    return await safetyChecker.checkOperationSafety(operation, params, context);
  }
}