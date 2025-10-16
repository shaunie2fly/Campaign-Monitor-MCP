/**
 * Idempotency utilities for Campaign Monitor MCP
 * Ensures safe retry of operations without duplicate side effects
 */
import { createHash, randomUUID } from 'crypto';
import { logger } from './logger.js';
/**
 * Default idempotency configuration
 */
export const DEFAULT_IDEMPOTENCY_CONFIG = {
    defaultTtlMs: 24 * 60 * 60 * 1000, // 24 hours
    maxTtlMs: 7 * 24 * 60 * 60 * 1000, // 7 days
    maxRecords: 10000,
    cleanupIntervalMs: 60 * 60 * 1000, // 1 hour
};
/**
 * Idempotency manager class
 */
export class IdempotencyManager {
    config;
    records = new Map();
    cleanupTimer;
    logger = logger.createChild();
    constructor(config = DEFAULT_IDEMPOTENCY_CONFIG) {
        this.config = config;
        this.startCleanupTimer();
    }
    /**
     * Generate idempotency key from request parameters
     */
    generateKey(operation, params) {
        // Create a normalized representation of the operation and params
        const normalizedParams = this.normalizeParams(params);
        const keyData = JSON.stringify({ operation, params: normalizedParams });
        // Create hash for consistent key generation
        return createHash('sha256').update(keyData).digest('hex');
    }
    /**
     * Generate unique idempotency key (for user-provided keys)
     */
    generateUniqueKey() {
        return randomUUID();
    }
    /**
     * Check if request is idempotent and return existing result if available
     */
    async checkIdempotency(operation, params, userProvidedKey, ttlMs) {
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
            const result = {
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
        const newRecord = {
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
        const result = {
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
    markAsProcessing(key) {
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
    markAsCompleted(key, result) {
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
    markAsFailed(key, error) {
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
    resetForRetry(key) {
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
    deleteRecord(key) {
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
    getRecord(key) {
        const record = this.records.get(key);
        if (record) {
            record.updatedAt = Date.now(); // Update access time
        }
        return record;
    }
    /**
     * Get statistics
     */
    getStats() {
        const now = Date.now();
        let pending = 0;
        let processing = 0;
        let completed = 0;
        let failed = 0;
        let expired = 0;
        for (const record of this.records.values()) {
            if (record.expiresAt < now) {
                expired++;
            }
            else {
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
    normalizeParams(params) {
        const normalized = {};
        for (const [key, value] of Object.entries(params).sort()) {
            if (value === null || value === undefined) {
                continue;
            }
            // Handle different types
            if (Array.isArray(value)) {
                normalized[key] = value.slice().sort();
            }
            else if (typeof value === 'object' && value.constructor === Object) {
                normalized[key] = this.normalizeParams(value);
            }
            else {
                normalized[key] = value;
            }
        }
        return normalized;
    }
    /**
     * Sanitize parameters for storage (remove sensitive data)
     */
    sanitizeParams(params) {
        const sensitiveKeys = ['password', 'token', 'key', 'secret', 'auth'];
        const sanitized = {};
        for (const [key, value] of Object.entries(params)) {
            const lowerKey = key.toLowerCase();
            if (sensitiveKeys.some(sensitive => lowerKey.includes(sensitive))) {
                sanitized[key] = '[REDACTED]';
            }
            else if (Array.isArray(value)) {
                sanitized[key] = value.slice(0, 10); // Limit array size
            }
            else if (typeof value === 'string' && value.length > 1000) {
                sanitized[key] = value.substring(0, 1000) + '...';
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
    /**
     * Sanitize result for storage
     */
    sanitizeResult(result) {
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
    cleanupExpiredRecords() {
        const now = Date.now();
        const expiredKeys = [];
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
    evictOldRecords() {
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
    startCleanupTimer() {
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
    stopCleanupTimer() {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
            this.cleanupTimer = undefined;
        }
    }
    /**
     * Destroy manager and clean up resources
     */
    destroy() {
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
    static async executeWithIdempotency(operation, params, execute, options) {
        const { idempotencyKey, ttlMs, maxRetries = 3, } = options || {};
        let attempts = 0;
        const maxAttempts = maxRetries + 1;
        while (attempts < maxAttempts) {
            attempts++;
            try {
                // Check idempotency
                const idempotencyResult = await idempotencyManager.checkIdempotency(operation, params, idempotencyKey, ttlMs);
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
            }
            catch (error) {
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
    static generateClientKey(clientId, operation, params) {
        return idempotencyManager.generateKey(`client:${clientId}:${operation}`, params);
    }
    /**
     * Generate idempotency key for campaign operations
     */
    static generateCampaignKey(campaignId, operation, params) {
        return idempotencyManager.generateKey(`campaign:${campaignId}:${operation}`, params);
    }
    /**
     * Get idempotency statistics
     */
    static getStats() {
        return idempotencyManager.getStats();
    }
    /**
     * Cleanup expired records
     */
    static cleanup() {
        idempotencyManager.cleanupExpiredRecords();
    }
}
//# sourceMappingURL=idempotency.js.map