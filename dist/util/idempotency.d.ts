/**
 * Idempotency utilities for Campaign Monitor MCP
 * Ensures safe retry of operations without duplicate side effects
 */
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
export declare const DEFAULT_IDEMPOTENCY_CONFIG: IdempotencyConfig;
/**
 * Idempotency manager class
 */
export declare class IdempotencyManager {
    private config;
    private records;
    private cleanupTimer?;
    private logger;
    constructor(config?: IdempotencyConfig);
    /**
     * Generate idempotency key from request parameters
     */
    generateKey(operation: string, params: Record<string, any>): string;
    /**
     * Generate unique idempotency key (for user-provided keys)
     */
    generateUniqueKey(): string;
    /**
     * Check if request is idempotent and return existing result if available
     */
    checkIdempotency(operation: string, params: Record<string, any>, userProvidedKey?: string, ttlMs?: number): Promise<IdempotencyResult>;
    /**
     * Mark operation as processing
     */
    markAsProcessing(key: string): void;
    /**
     * Mark operation as completed with result
     */
    markAsCompleted(key: string, result: any): void;
    /**
     * Mark operation as failed with error
     */
    markAsFailed(key: string, error: Error | {
        message: string;
        code?: string;
        details?: any;
    }): void;
    /**
     * Reset failed operation to pending for retry
     */
    resetForRetry(key: string): boolean;
    /**
     * Delete idempotency record
     */
    deleteRecord(key: string): boolean;
    /**
     * Get idempotency record
     */
    getRecord(key: string): IdempotencyRecord | undefined;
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
    };
    /**
     * Normalize parameters for consistent key generation
     */
    private normalizeParams;
    /**
     * Sanitize parameters for storage (remove sensitive data)
     */
    private sanitizeParams;
    /**
     * Sanitize result for storage
     */
    private sanitizeResult;
    /**
     * Clean up expired records
     */
    cleanupExpiredRecords(): void;
    /**
     * Evict old records if we exceed maximum
     */
    private evictOldRecords;
    /**
     * Start cleanup timer
     */
    private startCleanupTimer;
    /**
     * Stop cleanup timer
     */
    stopCleanupTimer(): void;
    /**
     * Destroy manager and clean up resources
     */
    destroy(): void;
}
/**
 * Global idempotency manager instance
 */
export declare const idempotencyManager: IdempotencyManager;
/**
 * Idempotency helper class
 */
export declare class IdempotencyHelper {
    /**
     * Execute operation with idempotency protection
     */
    static executeWithIdempotency<T>(operation: string, params: Record<string, any>, execute: () => Promise<T>, options?: {
        idempotencyKey?: string;
        ttlMs?: number;
        maxRetries?: number;
    }): Promise<T>;
    /**
     * Generate idempotency key for client operations
     */
    static generateClientKey(clientId: string, operation: string, params: Record<string, any>): string;
    /**
     * Generate idempotency key for campaign operations
     */
    static generateCampaignKey(campaignId: string, operation: string, params: Record<string, any>): string;
    /**
     * Get idempotency statistics
     */
    static getStats(): ReturnType<IdempotencyManager['getStats']>;
    /**
     * Cleanup expired records
     */
    static cleanup(): void;
}
//# sourceMappingURL=idempotency.d.ts.map