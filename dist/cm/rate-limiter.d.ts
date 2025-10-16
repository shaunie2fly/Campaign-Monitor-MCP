/**
 * Rate limiting utilities for Campaign Monitor API
 * Provides request throttling based on Campaign Monitor API limits
 */
export interface RateLimitConfig {
    requestsPerHour: number;
    requestsPerMinute: number;
    burstAllowance?: number;
}
export interface RateLimitStatus {
    requestsInHour: number;
    requestsInMinute: number;
    hourWindowStart: number;
    minuteWindowStart: number;
    nextAvailableRequest?: number;
    isRateLimited: boolean;
}
export interface RateLimitResponse {
    canProceed: boolean;
    waitTimeMs: number;
    rateLimitStatus: RateLimitStatus;
}
/**
 * Campaign Monitor API rate limits (from documentation)
 */
export declare const CAMPAIGN_MONITOR_LIMITS: RateLimitConfig;
/**
 * Enhanced rate limits for different endpoint types
 */
export declare const ENDPOINT_SPECIFIC_LIMITS: Record<string, Partial<RateLimitConfig>>;
/**
 * Rate limiter class with sliding window implementation
 */
export declare class RateLimiter {
    private status;
    private config;
    private requestHistory;
    constructor(config?: RateLimitConfig);
    /**
     * Check if a request can proceed and calculate wait time
     */
    checkRequest(endpoint?: string): RateLimitResponse;
    /**
     * Record a successful request
     */
    recordRequest(endpoint?: string): void;
    /**
     * Record a rate limit response from the API
     */
    recordRateLimitResponse(retryAfter?: number): void;
    /**
     * Get current rate limit status
     */
    getStatus(): RateLimitStatus;
    /**
     * Reset rate limiter (useful for testing or error recovery)
     */
    reset(): void;
    /**
     * Wait until request can proceed
     */
    waitForRequest(endpoint?: string): Promise<void>;
    /**
     * Execute a function with rate limiting
     */
    executeWithRateLimit<T>(fn: () => Promise<T>, endpoint?: string): Promise<T>;
    /**
     * Get endpoint pattern for rate limit lookup
     */
    private getEndpointPattern;
    /**
     * Clean old entries from request history
     */
    private cleanHistory;
    /**
     * Check if a request can be made
     */
    private canMakeRequest;
    /**
     * Calculate wait time until next available request
     */
    private calculateWaitTime;
    /**
     * Calculate next available request time
     */
    private calculateNextAvailableTime;
    /**
     * Check if error is a rate limit error
     */
    private isRateLimitError;
    /**
     * Extract retry-after value from error
     */
    private extractRetryAfter;
    /**
     * Async wait helper
     */
    private wait;
}
/**
 * Global rate limiter instance
 */
export declare const globalRateLimiter: RateLimiter;
/**
 * Rate limiting middleware function
 */
export declare function withRateLimit<T>(fn: () => Promise<T>, endpoint?: string, customLimiter?: RateLimiter): Promise<T>;
//# sourceMappingURL=rate-limiter.d.ts.map