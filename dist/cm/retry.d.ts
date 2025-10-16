/**
 * Retry logic with exponential backoff for Campaign Monitor MCP
 * Implements intelligent retry strategy for network and API errors
 */
import { McpError } from '../types/errors.js';
import { HttpResponse } from './http.js';
export interface RetryOptions {
    maxRetries?: number;
    baseDelayMs?: number;
    maxDelayMs?: number;
    backoffMultiplier?: number;
    jitter?: boolean;
    retryableErrors?: number[];
    retryableStatuses?: number[];
}
export interface RetryResult<T> {
    success: boolean;
    response?: HttpResponse<T>;
    data?: T;
    error?: McpError;
    attempts: number;
    totalDelayMs: number;
}
/**
 * Execute HTTP request with retry logic
 */
export declare function executeWithRetry<T>(requestFn: () => Promise<HttpResponse<T>>, options?: RetryOptions): Promise<RetryResult<T>>;
/**
 * Circuit breaker pattern implementation for advanced retry scenarios
 */
export declare class CircuitBreaker {
    private readonly threshold;
    private readonly resetTimeoutMs;
    private failures;
    private lastFailureTime;
    private state;
    constructor(threshold?: number, resetTimeoutMs?: number);
    execute<T>(fn: () => Promise<T>): Promise<T>;
    private onSuccess;
    private onFailure;
}
//# sourceMappingURL=retry.d.ts.map