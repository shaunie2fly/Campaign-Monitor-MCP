/**
 * Rate limiting utilities for Campaign Monitor MCP
 * Implements token bucket and sliding window rate limiting strategies
 */
import { logger } from './logger.js';
/**
 * Campaign Monitor API rate limits
 */
export const CAMPAIGN_MONITOR_RATE_LIMITS = {
    /** General API calls: 120 per hour */
    GENERAL_API: {
        requests: 120,
        windowMs: 60 * 60 * 1000, // 1 hour
    },
    /** Campaign sending: 10 per minute */
    CAMPAIGN_SEND: {
        requests: 10,
        windowMs: 60 * 1000, // 1 minute
    },
    /** Subscriber operations: 1000 per hour */
    SUBSCRIBER_OPS: {
        requests: 1000,
        windowMs: 60 * 60 * 1000, // 1 hour
    },
    /** Export operations: 5 per hour */
    EXPORT_OPS: {
        requests: 5,
        windowMs: 60 * 60 * 1000, // 1 hour
    },
};
/**
 * Token Bucket Rate Limiter
 * Allows bursts up to burstSize, then refills at a constant rate
 */
export class TokenBucketRateLimiter {
    tokens;
    lastRefill;
    config;
    logger = logger.createChild();
    constructor(config) {
        this.config = config;
        this.tokens = config.burstSize || config.requests;
        this.lastRefill = Date.now();
    }
    /**
     * Check if a request is allowed and consume a token if so
     */
    consume() {
        this.refill();
        const now = Date.now();
        const allowed = this.tokens >= 1;
        if (allowed) {
            this.tokens -= 1;
        }
        const refillRate = this.config.refillRatePerSecond ||
            (this.config.requests / (this.config.windowMs / 1000));
        const resetTimeMs = allowed
            ? now + Math.ceil((1 - this.tokens) * 1000 / refillRate)
            : now + Math.ceil((1 - this.tokens) * 1000 / refillRate);
        const result = {
            allowed,
            remaining: Math.floor(this.tokens),
            resetTimeMs,
            currentCount: (this.config.burstSize || this.config.requests) - Math.floor(this.tokens),
            maxRequests: this.config.burstSize || this.config.requests,
        };
        this.logger.debug('Rate limit check', {
            context: {
                allowed: result.allowed,
                remaining: result.remaining,
                resetTimeMs: result.resetTimeMs,
                tokens: this.tokens,
            },
        });
        return result;
    }
    /**
     * Refill tokens based on elapsed time
     */
    refill() {
        const now = Date.now();
        const elapsedMs = now - this.lastRefill;
        if (elapsedMs <= 0) {
            return;
        }
        const refillRate = this.config.refillRatePerSecond ||
            (this.config.requests / (this.config.windowMs / 1000));
        const tokensToAdd = (elapsedMs / 1000) * refillRate;
        const maxTokens = this.config.burstSize || this.config.requests;
        this.tokens = Math.min(maxTokens, this.tokens + tokensToAdd);
        this.lastRefill = now;
    }
    /**
     * Get current state
     */
    getState() {
        return {
            tokens: this.tokens,
            lastRefill: this.lastRefill,
            config: this.config,
        };
    }
    /**
     * Reset the rate limiter
     */
    reset() {
        this.tokens = this.config.burstSize || this.config.requests;
        this.lastRefill = Date.now();
    }
}
/**
 * Sliding Window Rate Limiter
 * Tracks requests in a sliding time window
 */
export class SlidingWindowRateLimiter {
    requests = [];
    config;
    logger = logger.createChild();
    constructor(config) {
        this.config = config;
    }
    /**
     * Check if a request is allowed and record the request
     */
    consume() {
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        // Remove requests outside the current window
        this.requests = this.requests.filter(timestamp => timestamp > windowStart);
        const allowed = this.requests.length < this.config.requests;
        if (allowed) {
            this.requests.push(now);
        }
        const oldestRequest = this.requests.length > 0 ? this.requests[0] : now;
        const resetTimeMs = oldestRequest + this.config.windowMs;
        const result = {
            allowed,
            remaining: Math.max(0, this.config.requests - this.requests.length),
            resetTimeMs,
            currentCount: this.requests.length,
            maxRequests: this.config.requests,
        };
        this.logger.debug('Sliding window rate limit check', {
            context: {
                allowed: result.allowed,
                remaining: result.remaining,
                currentCount: result.currentCount,
                windowSize: this.requests.length,
            },
        });
        return result;
    }
    /**
     * Get current state
     */
    getState() {
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        const validRequests = this.requests.filter(timestamp => timestamp > windowStart);
        return {
            config: this.config,
            currentCount: validRequests.length,
            windowStart,
            lastRequestTime: validRequests.length > 0 ? Math.max(...validRequests) : 0,
        };
    }
    /**
     * Reset the rate limiter
     */
    reset() {
        this.requests = [];
    }
}
/**
 * Multi-tenant Rate Limiter
 * Manages rate limits for different API endpoints or users
 */
export class MultiTenantRateLimiter {
    limiters = new Map();
    defaultConfig;
    logger = logger.createChild();
    constructor(defaultConfig) {
        this.defaultConfig = defaultConfig;
    }
    /**
     * Get or create a rate limiter for a specific tenant
     */
    getLimiter(tenantId, config) {
        if (!this.limiters.has(tenantId)) {
            const limiterConfig = config || this.defaultConfig;
            this.limiters.set(tenantId, new TokenBucketRateLimiter(limiterConfig));
        }
        return this.limiters.get(tenantId);
    }
    /**
     * Check rate limit for a specific tenant
     */
    consume(tenantId, config) {
        const limiter = this.getLimiter(tenantId, config);
        return limiter.consume();
    }
    /**
     * Get rate limit status for a tenant without consuming
     */
    getStatus(tenantId, config) {
        const limiter = this.getLimiter(tenantId, config);
        const state = limiter.getState();
        return {
            allowed: state.tokens >= 1,
            remaining: Math.floor(state.tokens),
            resetTimeMs: Date.now() + 1000, // Rough estimate
            currentCount: (state.config.burstSize || state.config.requests) - Math.floor(state.tokens),
            maxRequests: state.config.burstSize || state.config.requests,
        };
    }
    /**
     * Reset rate limiter for a tenant
     */
    reset(tenantId) {
        const limiter = this.limiters.get(tenantId);
        if (limiter) {
            limiter.reset();
        }
    }
    /**
     * Clean up inactive limiters
     */
    cleanup(maxAgeMs = 60 * 60 * 1000) {
        const now = Date.now();
        const toDelete = [];
        for (const [tenantId, limiter] of this.limiters.entries()) {
            const state = limiter.getState();
            if (now - state.lastRefill > maxAgeMs) {
                toDelete.push(tenantId);
            }
        }
        for (const tenantId of toDelete) {
            this.limiters.delete(tenantId);
        }
        if (toDelete.length > 0) {
            this.logger.debug('Cleaned up inactive rate limiters', {
                context: {
                    cleanedUpCount: toDelete.length,
                    remainingCount: this.limiters.size,
                },
            });
        }
    }
    /**
     * Get statistics for all limiters
     */
    getStats() {
        return Array.from(this.limiters.entries()).map(([tenantId, limiter]) => ({
            tenantId,
            state: limiter.getState(),
        }));
    }
}
/**
 * Rate Limit Middleware Helper
 * Provides helper functions for implementing rate limiting in API calls
 */
export class RateLimitHelper {
    static globalLimiter = new MultiTenantRateLimiter(CAMPAIGN_MONITOR_RATE_LIMITS.GENERAL_API);
    static campaignLimiter = new MultiTenantRateLimiter(CAMPAIGN_MONITOR_RATE_LIMITS.CAMPAIGN_SEND);
    static subscriberLimiter = new MultiTenantRateLimiter(CAMPAIGN_MONITOR_RATE_LIMITS.SUBSCRIBER_OPS);
    static exportLimiter = new MultiTenantRateLimiter(CAMPAIGN_MONITOR_RATE_LIMITS.EXPORT_OPS);
    static logger = logger.createChild();
    /**
     * Check rate limit for general API operations
     */
    static checkGeneralRateLimit(clientId) {
        return this.globalLimiter.consume(clientId);
    }
    /**
     * Check rate limit for campaign sending operations
     */
    static checkCampaignRateLimit(clientId) {
        return this.campaignLimiter.consume(clientId);
    }
    /**
     * Check rate limit for subscriber operations
     */
    static checkSubscriberRateLimit(clientId) {
        return this.subscriberLimiter.consume(clientId);
    }
    /**
     * Check rate limit for export operations
     */
    static checkExportRateLimit(clientId) {
        return this.exportLimiter.consume(clientId);
    }
    /**
     * Wait for rate limit reset if needed
     */
    static async waitForRateLimit(result, maxWaitMs = 60000) {
        if (result.allowed) {
            return;
        }
        const waitTimeMs = Math.min(result.resetTimeMs - Date.now(), maxWaitMs);
        if (waitTimeMs > 0) {
            this.logger.info('Rate limit exceeded, waiting for reset', {
                context: {
                    waitTimeMs,
                    resetTimeMs: result.resetTimeMs,
                    remaining: result.remaining,
                },
            });
            await new Promise(resolve => setTimeout(resolve, waitTimeMs));
        }
        else {
            throw new Error(`Rate limit exceeded and max wait time exceeded`);
        }
    }
    /**
     * Execute function with automatic rate limit handling
     */
    static async executeWithRateLimit(clientId, operation, operationType = 'general', maxRetries = 3) {
        let attempts = 0;
        while (attempts <= maxRetries) {
            attempts++;
            // Check rate limit based on operation type
            let rateLimitResult;
            switch (operationType) {
                case 'campaign':
                    rateLimitResult = this.checkCampaignRateLimit(clientId);
                    break;
                case 'subscriber':
                    rateLimitResult = this.checkSubscriberRateLimit(clientId);
                    break;
                case 'export':
                    rateLimitResult = this.checkExportRateLimit(clientId);
                    break;
                default:
                    rateLimitResult = this.checkGeneralRateLimit(clientId);
            }
            // Wait for rate limit if needed
            if (!rateLimitResult.allowed) {
                await this.waitForRateLimit(rateLimitResult);
                continue;
            }
            try {
                const result = await operation();
                return result;
            }
            catch (error) {
                this.logger.error('Operation failed with rate limit', {
                    error: error instanceof Error ? error : new Error(String(error)),
                    context: {
                        clientId,
                        operationType,
                        attempt: attempts,
                        maxRetries,
                        rateLimitRemaining: rateLimitResult.remaining,
                    },
                });
                if (attempts >= maxRetries) {
                    throw error;
                }
                // Exponential backoff
                const backoffMs = Math.min(1000 * Math.pow(2, attempts - 1), 10000);
                await new Promise(resolve => setTimeout(resolve, backoffMs));
            }
        }
        throw new Error(`Operation failed after ${maxRetries} attempts`);
    }
    /**
     * Get rate limit status for all operation types
     */
    static getRateLimitStatus(clientId) {
        return {
            general: this.globalLimiter.getStatus(clientId),
            campaign: this.campaignLimiter.getStatus(clientId),
            subscriber: this.subscriberLimiter.getStatus(clientId),
            export: this.exportLimiter.getStatus(clientId),
        };
    }
    /**
     * Cleanup inactive rate limiters
     */
    static cleanup() {
        this.globalLimiter.cleanup();
        this.campaignLimiter.cleanup();
        this.subscriberLimiter.cleanup();
        this.exportLimiter.cleanup();
    }
}
//# sourceMappingURL=ratelimit.js.map