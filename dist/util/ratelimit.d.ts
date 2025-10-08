/**
 * Rate limiting utilities for Campaign Monitor MCP
 * Implements token bucket and sliding window rate limiting strategies
 */
export interface RateLimitConfig {
    /** Maximum requests allowed in the time window */
    requests: number;
    /** Time window in milliseconds */
    windowMs: number;
    /** Optional: Maximum burst size for token bucket */
    burstSize?: number;
    /** Optional: Refill rate for token bucket (requests per second) */
    refillRatePerSecond?: number;
}
export interface RateLimitResult {
    /** Whether the request is allowed */
    allowed: boolean;
    /** Remaining requests in current window */
    remaining: number;
    /** Time until next request is allowed (ms) */
    resetTimeMs: number;
    /** Current request count */
    currentCount: number;
    /** Maximum requests allowed */
    maxRequests: number;
}
export interface RateLimitInfo {
    config: RateLimitConfig;
    currentCount: number;
    windowStart: number;
    lastRequestTime: number;
    retryAfter?: number;
}
/**
 * Campaign Monitor API rate limits
 */
export declare const CAMPAIGN_MONITOR_RATE_LIMITS: {
    /** General API calls: 120 per hour */
    readonly GENERAL_API: {
        readonly requests: 120;
        readonly windowMs: number;
    };
    /** Campaign sending: 10 per minute */
    readonly CAMPAIGN_SEND: {
        readonly requests: 10;
        readonly windowMs: number;
    };
    /** Subscriber operations: 1000 per hour */
    readonly SUBSCRIBER_OPS: {
        readonly requests: 1000;
        readonly windowMs: number;
    };
    /** Export operations: 5 per hour */
    readonly EXPORT_OPS: {
        readonly requests: 5;
        readonly windowMs: number;
    };
};
/**
 * Token Bucket Rate Limiter
 * Allows bursts up to burstSize, then refills at a constant rate
 */
export declare class TokenBucketRateLimiter {
    private tokens;
    private lastRefill;
    private config;
    private logger;
    constructor(config: RateLimitConfig);
    /**
     * Check if a request is allowed and consume a token if so
     */
    consume(): RateLimitResult;
    /**
     * Refill tokens based on elapsed time
     */
    private refill;
    /**
     * Get current state
     */
    getState(): {
        tokens: number;
        lastRefill: number;
        config: RateLimitConfig;
    };
    /**
     * Reset the rate limiter
     */
    reset(): void;
}
/**
 * Sliding Window Rate Limiter
 * Tracks requests in a sliding time window
 */
export declare class SlidingWindowRateLimiter {
    private requests;
    private config;
    private logger;
    constructor(config: RateLimitConfig);
    /**
     * Check if a request is allowed and record the request
     */
    consume(): RateLimitResult;
    /**
     * Get current state
     */
    getState(): RateLimitInfo;
    /**
     * Reset the rate limiter
     */
    reset(): void;
}
/**
 * Multi-tenant Rate Limiter
 * Manages rate limits for different API endpoints or users
 */
export declare class MultiTenantRateLimiter {
    private limiters;
    private defaultConfig;
    private logger;
    constructor(defaultConfig: RateLimitConfig);
    /**
     * Get or create a rate limiter for a specific tenant
     */
    private getLimiter;
    /**
     * Check rate limit for a specific tenant
     */
    consume(tenantId: string, config?: RateLimitConfig): RateLimitResult;
    /**
     * Get rate limit status for a tenant without consuming
     */
    getStatus(tenantId: string, config?: RateLimitConfig): RateLimitResult;
    /**
     * Reset rate limiter for a tenant
     */
    reset(tenantId: string): void;
    /**
     * Clean up inactive limiters
     */
    cleanup(maxAgeMs?: number): void;
    /**
     * Get statistics for all limiters
     */
    getStats(): Array<{
        tenantId: string;
        state: ReturnType<TokenBucketRateLimiter['getState']>;
    }>;
}
/**
 * Rate Limit Middleware Helper
 * Provides helper functions for implementing rate limiting in API calls
 */
export declare class RateLimitHelper {
    private static globalLimiter;
    private static campaignLimiter;
    private static subscriberLimiter;
    private static exportLimiter;
    private static logger;
    /**
     * Check rate limit for general API operations
     */
    static checkGeneralRateLimit(clientId: string): RateLimitResult;
    /**
     * Check rate limit for campaign sending operations
     */
    static checkCampaignRateLimit(clientId: string): RateLimitResult;
    /**
     * Check rate limit for subscriber operations
     */
    static checkSubscriberRateLimit(clientId: string): RateLimitResult;
    /**
     * Check rate limit for export operations
     */
    static checkExportRateLimit(clientId: string): RateLimitResult;
    /**
     * Wait for rate limit reset if needed
     */
    static waitForRateLimit(result: RateLimitResult, maxWaitMs?: number): Promise<void>;
    /**
     * Execute function with automatic rate limit handling
     */
    static executeWithRateLimit<T>(clientId: string, operation: () => Promise<T>, operationType?: 'general' | 'campaign' | 'subscriber' | 'export', maxRetries?: number): Promise<T>;
    /**
     * Get rate limit status for all operation types
     */
    static getRateLimitStatus(clientId: string): {
        general: RateLimitResult;
        campaign: RateLimitResult;
        subscriber: RateLimitResult;
        export: RateLimitResult;
    };
    /**
     * Cleanup inactive rate limiters
     */
    static cleanup(): void;
}
//# sourceMappingURL=ratelimit.d.ts.map