/**
 * Idempotency utilities for Campaign Monitor MCP
 * Ensures safe retry of operations without duplicate side effects
 */

import { createHash, randomUUID } from 'crypto';
import { logger } from './logger.js';

export interface IdempotencyConfig {
  /** Default TTL for idempotency records (milliseconds) */
  defaultTtlMs: number;
  /** Maximum TTL allowed */
  maxTtlMs: number;
  /** Maximum number of records to store */
  maxRecords: number;
  /** Cleanup interval (milliseconds) */
  cleanupIntervalMs: number;
}

export interface IdempotencyRecord {
  /** Unique idempotency key */
  key: string;
  /** Operation being performed */
  operation: string;
  /** Parameters for the operation */
  params: Record<string, any>;
  /** Result of the operation (if completed) */
  result?: any;
  /** Error from the operation (if failed) */
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  /** Current status */
  status: 'pending' | 'processing' | 'completed' | 'failed';
  /** Timestamp when record was created */
  createdAt: number;
  /** Timestamp when record expires */
  expiresAt: number;
  /** Number of retries attempted */
  retryCount: number;
  /** Last updated timestamp */
  updatedAt: number;
}

export interface IdempotencyResult {
  /** Whether this is a duplicate request */
  isDuplicate: boolean;
  /** Whether the original request completed successfully */
  isCompleted: boolean;
  /** Original result if completed */
  result?: any;
  /** Original error if failed */
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  /** Idempotency record */
  record: IdempotencyRecord;
}

/**
 * Default idempotency configuration
 */
export const DEFAULT_IDEMPOTENCY_CONFIG: IdempotencyConfig = {
  defaultTtlMs: 24 * 60 * 60 * 1000, // 24 hours
  maxTtlMs: 7 * 24 * 60 * 60 * 1000, // 7 days
  maxRecords: 10000,
  cleanupIntervalMs: 60 * 60 * 1000, // 1 hour
};

/**
 * Idempotency manager class
 */
export class IdempotencyManager {
  private config: IdempotencyConfig;
  private records = new Map<string, IdempotencyRecord>();
  private cleanupTimer?: NodeJS.Timeout;
  private logger = logger.createChild();

  constructor(config: IdempotencyConfig = DEFAULT_IDEMPOTENCY_CONFIG) {
    this.config = config;
    this.startCleanupTimer();
  }

  /**
   * Generate idempotency key from request parameters
   */
  generateKey(operation: string, params: Record<string, any>): string {
    // Create a normalized representation of the operation and params
    const normalizedParams = this.normalizeParams(params);
    const keyData = JSON.stringify({ operation, params: normalizedParams });

    // Create hash for consistent key generation
    return createHash('sha256').update(keyData).digest('hex');
  }

  /**
   * Generate unique idempotency key (for user-provided keys)
   */
  generateUniqueKey(): string {
    return randomUUID();
  }

  /**
   * Check if request is idempotent and return existing result if available
   */
  async checkIdempotency(
    operation: string,
    params: Record<string, any>,
    userProvidedKey?: string,
    ttlMs?: number
  ): Promise<IdempotencyResult> {
    const key = userProvidedKey || this.generateKey(operation, params);
    const now = Date.now();
    const actualTtlMs = Math.min(ttlMs || this.config.defaultTtlMs, this.config.maxTtlMs);
    const expiresAt = now + actualTtlMs;

    // Clean up expired records first
    this.cleanupExpiredRecords();

    // Check if record exists
    const existingRecord = this.records.get(key);

    if (existingRecord) {
      // Update last accessed time
      existingRecord.updatedAt = now;

      // Return existing result
      const result: IdempotencyResult = {
        isDuplicate: true,
        isCompleted: existingRecord.status === 'completed',
        result: existingRecord.result,
        error: existingRecord.error,
        record: existingRecord,
      };

      this.logger.debug('Idempotency check - duplicate request', {
        context: {
          key,
          operation,
          status: existingRecord.status,
          isCompleted: result.isCompleted,
        },
      });

      return result;
    }

    // Create new record
    const newRecord: IdempotencyRecord = {
      key,
      operation,
      params: this.sanitizeParams(params),
      status: 'pending',
      createdAt: now,
      expiresAt,
      retryCount: 0,
      updatedAt: now,
    };

    this.records.set(key, newRecord);

    // Check if we need to evict old records
    this.evictOldRecords();

    const result: IdempotencyResult = {
      isDuplicate: false,
      isCompleted: false,
      record: newRecord,
    };

    this.logger.debug('Idempotency check - new request', {
      context: {
        key,
        operation,
        ttlMs: actualTtlMs,
      },
    });

    return result;
  }

  /**
   * Mark operation as processing
   */
  markAsProcessing(key: string): void {
    const record = this.records.get(key);
    if (record) {
      record.status = 'processing';
      record.updatedAt = Date.now();

      this.logger.debug('Marked operation as processing', {
        context: {
          key,
          operation: record.operation,
        },
      });
    }
  }

  /**
   * Mark operation as completed with result
   */
  markAsCompleted(key: string, result: any): void {
    const record = this.records.get(key);
    if (record) {
      record.status = 'completed';
      record.result = this.sanitizeResult(result);
      record.error = undefined;
      record.updatedAt = Date.now();

      this.logger.info('Marked operation as completed', {
        context: {
          key,
          operation: record.operation,
        },
      });
    }
  }

  /**
   * Mark operation as failed with error
   */
  markAsFailed(key: string, error: Error | { message: string; code?: string; details?: any }): void {
    const record = this.records.get(key);
    if (record) {
      record.status = 'failed';
      record.error = {
        message: error instanceof Error ? error.message : error.message,
        code: 'code' in error ? error.code : undefined,
        details: 'details' in error ? error.details : undefined,
      };
      record.result = undefined;
      record.retryCount++;
      record.updatedAt = Date.now();

      this.logger.error('Marked operation as failed', {
        error: error instanceof Error ? error : new Error(error.message),
        context: {
          key,
          operation: record.operation,
          retryCount: record.retryCount,
        },
      });
    }
  }

  /**
   * Reset failed operation to pending for retry
   */
  resetForRetry(key: string): boolean {
    const record = this.records.get(key);
    if (record && record.status === 'failed') {
      record.status = 'pending';
      record.error = undefined;
      record.result = undefined;
      record.updatedAt = Date.now();

      this.logger.info('Reset operation for retry', {
        context: {
          key,
          operation: record.operation,
          retryCount: record.retryCount,
        },
      });

      return true;
    }
    return false;
  }

  /**
   * Delete idempotency record
   */
  deleteRecord(key: string): boolean {
    const deleted = this.records.delete(key);
    if (deleted) {
      this.logger.debug('Deleted idempotency record', {
        context: { key },
      });
    }
    return deleted;
  }

  /**
   * Get idempotency record
   */
  getRecord(key: string): IdempotencyRecord | undefined {
    const record = this.records.get(key);
    if (record) {
      record.updatedAt = Date.now(); // Update access time
    }
    return record;
  }

  /**
   * Get statistics
   */
  getStats(): {
    totalRecords: number;
    pendingRecords: number;
    processingRecords: number;
    completedRecords: number;
    failedRecords: number;
    expiredRecords: number;
  } {
    const now = Date.now();
    let pending = 0;
    let processing = 0;
    let completed = 0;
    let failed = 0;
    let expired = 0;

    for (const record of this.records.values()) {
      if (record.expiresAt < now) {
        expired++;
      } else {
        switch (record.status) {
          case 'pending':
            pending++;
            break;
          case 'processing':
            processing++;
            break;
          case 'completed':
            completed++;
            break;
          case 'failed':
            failed++;
            break;
        }
      }
    }

    return {
      totalRecords: this.records.size,
      pendingRecords: pending,
      processingRecords: processing,
      completedRecords: completed,
      failedRecords: failed,
      expiredRecords: expired,
    };
  }

  /**
   * Normalize parameters for consistent key generation
   */
  private normalizeParams(params: Record<string, any>): Record<string, any> {
    const normalized: Record<string, any> = {};

    for (const [key, value] of Object.entries(params).sort()) {
      if (value === null || value === undefined) {
        continue;
      }

      // Handle different types
      if (Array.isArray(value)) {
        normalized[key] = value.slice().sort();
      } else if (typeof value === 'object' && value.constructor === Object) {
        normalized[key] = this.normalizeParams(value);
      } else {
        normalized[key] = value;
      }
    }

    return normalized;
  }

  /**
   * Sanitize parameters for storage (remove sensitive data)
   */
  private sanitizeParams(params: Record<string, any>): Record<string, any> {
    const sensitiveKeys = ['password', 'token', 'key', 'secret', 'auth'];
    const sanitized: Record<string, any> = {};

    for (const [key, value] of Object.entries(params)) {
      const lowerKey = key.toLowerCase();
      if (sensitiveKeys.some(sensitive => lowerKey.includes(sensitive))) {
        sanitized[key] = '[REDACTED]';
      } else if (Array.isArray(value)) {
        sanitized[key] = value.slice(0, 10); // Limit array size
      } else if (typeof value === 'string' && value.length > 1000) {
        sanitized[key] = value.substring(0, 1000) + '...';
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  /**
   * Sanitize result for storage
   */
  private sanitizeResult(result: any): any {
    // Limit result size to prevent memory issues
    const resultString = JSON.stringify(result);
    if (resultString.length > 10000) {
      return { result: '[LARGE RESULT TRUNCATED]', size: resultString.length };
    }
    return result;
  }

  /**
   * Clean up expired records
   */
  public cleanupExpiredRecords(): void {
    const now = Date.now();
    const expiredKeys: string[] = [];

    for (const [key, record] of this.records.entries()) {
      if (record.expiresAt < now) {
        expiredKeys.push(key);
      }
    }

    for (const key of expiredKeys) {
      this.records.delete(key);
    }

    if (expiredKeys.length > 0) {
      this.logger.debug('Cleaned up expired idempotency records', {
        context: {
          expiredCount: expiredKeys.length,
          remainingCount: this.records.size,
        },
      });
    }
  }

  /**
   * Evict old records if we exceed maximum
   */
  private evictOldRecords(): void {
    if (this.records.size <= this.config.maxRecords) {
      return;
    }

    // Sort records by last updated time (oldest first)
    const sortedRecords = Array.from(this.records.entries())
      .sort(([, a], [, b]) => a.updatedAt - b.updatedAt);

    // Remove oldest records
    const toRemove = sortedRecords.slice(0, this.records.size - this.config.maxRecords);

    for (const [key] of toRemove) {
      this.records.delete(key);
    }

    this.logger.debug('Evicted old idempotency records', {
      context: {
        evictedCount: toRemove.length,
        remainingCount: this.records.size,
        maxRecords: this.config.maxRecords,
      },
    });
  }

  /**
   * Start cleanup timer
   */
  private startCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
    }

    this.cleanupTimer = setInterval(() => {
      this.cleanupExpiredRecords();
    }, this.config.cleanupIntervalMs);
  }

  /**
   * Stop cleanup timer
   */
  stopCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = undefined;
    }
  }

  /**
   * Destroy manager and clean up resources
   */
  destroy(): void {
    this.stopCleanupTimer();
    this.records.clear();
  }
}

/**
 * Global idempotency manager instance
 */
export const idempotencyManager = new IdempotencyManager();

/**
 * Idempotency helper class
 */
export class IdempotencyHelper {
  /**
   * Execute operation with idempotency protection
   */
  static async executeWithIdempotency<T>(
    operation: string,
    params: Record<string, any>,
    execute: () => Promise<T>,
    options?: {
      idempotencyKey?: string;
      ttlMs?: number;
      maxRetries?: number;
    }
  ): Promise<T> {
    const {
      idempotencyKey,
      ttlMs,
      maxRetries = 3,
    } = options || {};

    let attempts = 0;
    const maxAttempts = maxRetries + 1;

    while (attempts < maxAttempts) {
      attempts++;

      try {
        // Check idempotency
        const idempotencyResult = await idempotencyManager.checkIdempotency(
          operation,
          params,
          idempotencyKey,
          ttlMs
        );

        // Return existing result if available
        if (idempotencyResult.isDuplicate) {
          if (idempotencyResult.isCompleted && idempotencyResult.result) {
            logger.info('Returning cached result from idempotency', {
              context: {
                operation,
                key: idempotencyResult.record.key,
              },
            });
            return idempotencyResult.result;
          }

          if (idempotencyResult.error) {
            throw new Error(idempotencyResult.error.message);
          }

          // If still processing, wait and retry
          if (idempotencyResult.record.status === 'processing') {
            await new Promise(resolve => setTimeout(resolve, 1000));
            continue;
          }
        }

        // Mark as processing
        idempotencyManager.markAsProcessing(idempotencyResult.record.key);

        // Execute operation
        const result = await execute();

        // Mark as completed
        idempotencyManager.markAsCompleted(idempotencyResult.record.key, result);

        return result;

      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';

        // Mark as failed
        const idempotencyResult = await idempotencyManager.checkIdempotency(operation, params, idempotencyKey, ttlMs);
        idempotencyManager.markAsFailed(idempotencyResult.record.key, error instanceof Error ? error : new Error(String(error)));

        logger.error('Operation failed with idempotency', {
          error: error instanceof Error ? error : new Error(errorMessage),
          context: {
            operation,
            attempt: attempts,
            maxAttempts,
            key: idempotencyResult.record.key,
          },
        });

        if (attempts >= maxAttempts) {
          throw error;
        }

        // Exponential backoff
        const backoffMs = Math.min(1000 * Math.pow(2, attempts - 1), 10000);
        await new Promise(resolve => setTimeout(resolve, backoffMs));
      }
    }

    throw new Error('Operation failed after maximum retries');
  }

  /**
   * Generate idempotency key for client operations
   */
  static generateClientKey(
    clientId: string,
    operation: string,
    params: Record<string, any>
  ): string {
    return idempotencyManager.generateKey(`client:${clientId}:${operation}`, params);
  }

  /**
   * Generate idempotency key for campaign operations
   */
  static generateCampaignKey(
    campaignId: string,
    operation: string,
    params: Record<string, any>
  ): string {
    return idempotencyManager.generateKey(`campaign:${campaignId}:${operation}`, params);
  }

  /**
   * Get idempotency statistics
   */
  static getStats(): ReturnType<IdempotencyManager['getStats']> {
    return idempotencyManager.getStats();
  }

  /**
   * Cleanup expired records
   */
  static cleanup(): void {
    idempotencyManager.cleanupExpiredRecords();
  }
}