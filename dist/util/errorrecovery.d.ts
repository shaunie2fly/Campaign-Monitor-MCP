/**
 * Advanced error recovery utilities for Campaign Monitor MCP
 * Provides intelligent error handling, retry strategies, and circuit breaker patterns
 */
export interface ErrorRecoveryConfig {
    /** Maximum number of retry attempts */
    maxRetries: number;
    /** Base delay for exponential backoff (milliseconds) */
    baseDelayMs: number;
    /** Maximum delay for exponential backoff (milliseconds) */
    maxDelayMs: number;
    /** Jitter factor for backoff (0-1) */
    jitterFactor: number;
    /** Circuit breaker failure threshold */
    circuitBreakerThreshold: number;
    /** Circuit breaker timeout (milliseconds) */
    circuitBreakerTimeoutMs: number;
    /** Enable retry for specific error codes */
    retryableErrorCodes: Set<string>;
    /** Enable retry for specific HTTP status codes */
    retryableStatusCodes: Set<number>;
    /** Custom retry condition function */
    customRetryCondition?: (error: Error, attempt: number) => boolean;
}
export interface RetryOptions {
    /** Override max retries */
    maxRetries?: number;
    /** Override base delay */
    baseDelayMs?: number;
    /** Override max delay */
    maxDelayMs?: number;
    /** Override jitter factor */
    jitterFactor?: number;
    /** Custom retry condition */
    retryCondition?: (error: Error, attempt: number) => boolean;
    /** On retry callback */
    onRetry?: (error: Error, attempt: number, delayMs: number) => void;
    /** Operation context for logging */
    context?: Record<string, any>;
}
export interface CircuitBreakerState {
    /** Current state */
    state: 'closed' | 'open' | 'half_open';
    /** Number of consecutive failures */
    failureCount: number;
    /** Timestamp when circuit opened */
    openedAt?: number;
    /** Last failure timestamp */
    lastFailureAt?: number;
    /** Next retry timestamp */
    nextRetryAt?: number;
}
export interface ErrorRecoveryResult {
    /** Whether operation succeeded */
    success: boolean;
    /** Result if successful */
    result?: any;
    /** Error if failed */
    error?: Error;
    /** Number of attempts made */
    attempts: number;
    /** Total time spent (milliseconds) */
    totalTimeMs: number;
    /** Recovery strategy used */
    strategy: string;
    /** Circuit breaker state */
    circuitBreakerState: CircuitBreakerState;
}
/**
 * Campaign Monitor specific error codes that should be retried
 */
export declare const RETRYABLE_ERROR_CODES: Set<string>;
/**
 * HTTP status codes that should be retried
 */
export declare const RETRYABLE_STATUS_CODES: Set<number>;
/**
 * Default error recovery configuration
 */
export declare const DEFAULT_ERROR_RECOVERY_CONFIG: ErrorRecoveryConfig;
/**
 * Circuit breaker implementation
 */
export declare class CircuitBreaker {
    private config;
    private state;
    private logger;
    constructor(config: ErrorRecoveryConfig);
    /**
     * Execute operation with circuit breaker protection
     */
    execute<T>(fn: () => Promise<T>, context?: Record<string, any>): Promise<T>;
    /**
     * Handle successful operation
     */
    private onSuccess;
    /**
     * Handle failed operation
     */
    private onFailure;
    /**
     * Get current circuit breaker state
     */
    getState(): CircuitBreakerState;
    /**
     * Reset circuit breaker to closed state
     */
    reset(): void;
    /**
     * Check if circuit is closed (allowing operations)
     */
    isClosed(): boolean;
    /**
     * Check if circuit is open (blocking operations)
     */
    isOpen(): boolean;
    /**
     * Check if circuit is half-open (testing operations)
     */
    isHalfOpen(): boolean;
}
/**
 * Retry strategy implementation
 */
export declare class RetryStrategy {
    private config;
    private logger;
    constructor(config: ErrorRecoveryConfig);
    /**
     * Execute operation with retry logic
     */
    executeWithRetry<T>(fn: () => Promise<T>, options?: RetryOptions): Promise<T>;
    /**
     * Check if error should be retried
     */
    shouldRetry(error: Error, attempt: number, customCondition?: (error: Error, attempt: number) => boolean): boolean;
    /**
     * Calculate delay with exponential backoff and jitter
     */
    private calculateDelay;
    /**
     * Delay execution
     */
    private delay;
}
/**
 * Advanced error recovery manager
 */
export declare class ErrorRecoveryManager {
    private config;
    private circuitBreakers;
    private retryStrategy;
    private logger;
    constructor(config?: ErrorRecoveryConfig);
    /**
     * Execute operation with full error recovery
     */
    execute<T>(operationName: string, fn: () => Promise<T>, options?: RetryOptions & {
        enableCircuitBreaker?: boolean;
        circuitBreakerKey?: string;
    }): Promise<ErrorRecoveryResult>;
    /**
     * Get or create circuit breaker for key
     */
    private getCircuitBreaker;
    /**
     * Get circuit breaker state
     */
    getCircuitBreakerState(key: string): CircuitBreakerState | undefined;
    /**
     * Get all circuit breaker states
     */
    getAllCircuitBreakerStates(): Record<string, CircuitBreakerState>;
    /**
     * Reset specific circuit breaker
     */
    resetCircuitBreaker(key: string): boolean;
    /**
     * Reset all circuit breakers
     */
    resetAllCircuitBreakers(): void;
    /**
     * Get recovery statistics
     */
    getStats(): {
        circuitBreakers: Record<string, CircuitBreakerState>;
        config: ErrorRecoveryConfig;
    };
    /**
     * Update configuration
     */
    updateConfig(newConfig: Partial<ErrorRecoveryConfig>): void;
}
/**
 * Global error recovery manager instance
 */
export declare const errorRecoveryManager: ErrorRecoveryManager;
/**
 * Error recovery helper utilities
 */
export declare class ErrorRecoveryHelper {
    /**
     * Execute operation with default error recovery
     */
    static execute<T>(operationName: string, fn: () => Promise<T>, options?: RetryOptions & {
        enableCircuitBreaker?: boolean;
        circuitBreakerKey?: string;
    }): Promise<T>;
    /**
     * Execute with custom configuration
     */
    static executeWithConfig<T>(operationName: string, fn: () => Promise<T>, config: Partial<ErrorRecoveryConfig>, options?: RetryOptions & {
        enableCircuitBreaker?: boolean;
        circuitBreakerKey?: string;
    }): Promise<T>;
    /**
     * Check if error is retryable
     */
    static isRetryableError(error: Error): boolean;
    /**
     * Calculate retry delay
     */
    static calculateRetryDelay(attempt: number, baseDelayMs?: number, maxDelayMs?: number, jitterFactor?: number): number;
    /**
     * Get error recovery statistics
     */
    static getStats(): ReturnType<ErrorRecoveryManager['getStats']>;
    /**
     * Create circuit breaker key for API operations
     */
    static createCircuitBreakerKey(method: string, endpoint: string, clientId?: string): string;
    /**
     * Create circuit breaker key for client operations
     */
    static createClientCircuitBreakerKey(clientId: string, operation: string): string;
    /**
     * Create circuit breaker key for campaign operations
     */
    static createCampaignCircuitBreakerKey(campaignId: string, operation: string): string;
}
//# sourceMappingURL=errorrecovery.d.ts.map