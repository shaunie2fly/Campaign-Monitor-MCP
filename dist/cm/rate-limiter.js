/**
 * Rate limiting utilities for Campaign Monitor API
 * Provides request throttling based on Campaign Monitor API limits
 */
/**
 * Campaign Monitor API rate limits (from documentation)
 */
export const CAMPAIGN_MONITOR_LIMITS = {
    requestsPerHour: 120,
    requestsPerMinute: 10,
    burstAllowance: 12, // Allow small bursts above per-minute limit
};
/**
 * Enhanced rate limits for different endpoint types
 */
export const ENDPOINT_SPECIFIC_LIMITS = {
    // Reporting endpoints have higher limits
    '/campaigns/*/summary': { requestsPerHour: 360, requestsPerMinute: 30 },
    '/campaigns/*/opens': { requestsPerHour: 360, requestsPerMinute: 30 },
    '/campaigns/*/clicks': { requestsPerHour: 360, requestsPerMinute: 30 },
    '/campaigns/*/bounces': { requestsPerHour: 360, requestsPerMinute: 30 },
    // Standard endpoints have normal limits
    '/clients': { requestsPerHour: 120, requestsPerMinute: 10 },
    '/campaigns': { requestsPerHour: 120, requestsPerMinute: 10 },
    '/lists': { requestsPerHour: 120, requestsPerMinute: 10 },
    '/segments': { requestsPerHour: 120, requestsPerMinute: 10 },
    '/templates': { requestsPerHour: 120, requestsPerMinute: 10 },
};
/**
 * Rate limiter class with sliding window implementation
 */
export class RateLimiter {
    status;
    config;
    requestHistory = [];
    constructor(config = CAMPAIGN_MONITOR_LIMITS) {
        this.config = config;
        this.status = {
            requestsInHour: 0,
            requestsInMinute: 0,
            hourWindowStart: Date.now(),
            minuteWindowStart: Date.now(),
            isRateLimited: false,
        };
    }
    /**
     * Check if a request can proceed and calculate wait time
     */
    checkRequest(endpoint) {
        const now = Date.now();
        const endpointConfig = endpoint ? ENDPOINT_SPECIFIC_LIMITS[this.getEndpointPattern(endpoint)] : {};
        const effectiveConfig = { ...this.config, ...endpointConfig };
        // Clean old entries from history
        this.cleanHistory(now, effectiveConfig);
        // Check rate limits
        const canProceed = this.canMakeRequest(effectiveConfig);
        const waitTimeMs = canProceed ? 0 : this.calculateWaitTime(effectiveConfig);
        return {
            canProceed,
            waitTimeMs,
            rateLimitStatus: { ...this.status, nextAvailableRequest: waitTimeMs > 0 ? now + waitTimeMs : undefined },
        };
    }
    /**
     * Record a successful request
     */
    recordRequest(endpoint) {
        const now = Date.now();
        const endpointConfig = endpoint ? ENDPOINT_SPECIFIC_LIMITS[this.getEndpointPattern(endpoint)] : {};
        const effectiveConfig = { ...this.config, ...endpointConfig };
        this.requestHistory.push({ timestamp: now, endpoint: endpoint || '' });
        this.status.requestsInHour++;
        this.status.requestsInMinute++;
    }
    /**
     * Record a rate limit response from the API
     */
    recordRateLimitResponse(retryAfter) {
        this.status.isRateLimited = true;
        if (retryAfter) {
            // Use the retry-after header if provided
            this.status.nextAvailableRequest = Date.now() + (retryAfter * 1000);
        }
        else {
            // Calculate our own next available time
            const now = Date.now();
            const effectiveConfig = { ...this.config };
            this.cleanHistory(now, effectiveConfig);
            this.status.nextAvailableRequest = this.calculateNextAvailableTime(effectiveConfig);
        }
    }
    /**
     * Get current rate limit status
     */
    getStatus() {
        const now = Date.now();
        this.cleanHistory(now, this.config);
        return { ...this.status };
    }
    /**
     * Reset rate limiter (useful for testing or error recovery)
     */
    reset() {
        this.status = {
            requestsInHour: 0,
            requestsInMinute: 0,
            hourWindowStart: Date.now(),
            minuteWindowStart: Date.now(),
            isRateLimited: false,
        };
        this.requestHistory = [];
    }
    /**
     * Wait until request can proceed
     */
    async waitForRequest(endpoint) {
        const check = this.checkRequest(endpoint);
        if (!check.canProceed && check.waitTimeMs > 0) {
            await this.wait(check.waitTimeMs);
        }
    }
    /**
     * Execute a function with rate limiting
     */
    async executeWithRateLimit(fn, endpoint) {
        await this.waitForRequest(endpoint);
        try {
            const result = await fn();
            this.recordRequest(endpoint);
            return result;
        }
        catch (error) {
            // Don't record request if it failed due to rate limiting
            if (this.isRateLimitError(error)) {
                this.recordRateLimitResponse(this.extractRetryAfter(error));
            }
            throw error;
        }
    }
    /**
     * Get endpoint pattern for rate limit lookup
     */
    getEndpointPattern(endpoint) {
        // Convert specific endpoints to patterns
        const patterns = [
            /^\/campaigns\/[^\/]+\/summary/,
            /^\/campaigns\/[^\/]+\/opens/,
            /^\/campaigns\/[^\/]+\/clicks/,
            /^\/campaigns\/[^\/]+\/bounces/,
            /^\/campaigns\/[^\/]+\/unsubscribes/,
            /^\/campaigns\/[^\/]+\/spam/,
            /^\/clients/,
            /^\/campaigns/,
            /^\/lists/,
            /^\/segments/,
            /^\/templates/,
        ];
        for (const pattern of patterns) {
            if (pattern.test(endpoint)) {
                return pattern.source.replace(/\/\^/, '/').replace(/\$\//, '/');
            }
        }
        return endpoint;
    }
    /**
     * Clean old entries from request history
     */
    cleanHistory(now, config) {
        const hourAgo = now - 60 * 60 * 1000;
        const minuteAgo = now - 60 * 1000;
        // Remove old entries
        this.requestHistory = this.requestHistory.filter(entry => entry.timestamp > hourAgo);
        // Count requests in time windows
        this.status.requestsInHour = this.requestHistory.filter(entry => entry.timestamp > hourAgo).length;
        this.status.requestsInMinute = this.requestHistory.filter(entry => entry.timestamp > minuteAgo).length;
        // Reset windows if needed
        if (now - this.status.hourWindowStart > 60 * 60 * 1000) {
            this.status.hourWindowStart = now;
            this.status.requestsInHour = 0;
        }
        if (now - this.status.minuteWindowStart > 60 * 1000) {
            this.status.minuteWindowStart = now;
            this.status.requestsInMinute = 0;
        }
        // Reset rate limited status if wait time has passed
        if (this.status.isRateLimited && this.status.nextAvailableRequest && now >= this.status.nextAvailableRequest) {
            this.status.isRateLimited = false;
            this.status.nextAvailableRequest = undefined;
        }
    }
    /**
     * Check if a request can be made
     */
    canMakeRequest(config) {
        if (this.status.isRateLimited) {
            return false;
        }
        const burstAllowance = config.burstAllowance || Math.ceil(config.requestsPerMinute * 0.2);
        return (this.status.requestsInHour < config.requestsPerHour &&
            this.status.requestsInMinute < config.requestsPerMinute + burstAllowance);
    }
    /**
     * Calculate wait time until next available request
     */
    calculateWaitTime(config) {
        const now = Date.now();
        // If we have a specific next available time, use that
        if (this.status.nextAvailableRequest && this.status.nextAvailableRequest > now) {
            return this.status.nextAvailableRequest - now;
        }
        // Calculate based on rate limits
        let waitTime = 0;
        if (this.status.requestsInHour >= config.requestsPerHour) {
            const hourEnd = this.status.hourWindowStart + 60 * 60 * 1000;
            waitTime = Math.max(waitTime, hourEnd - now);
        }
        if (this.status.requestsInMinute >= config.requestsPerMinute) {
            const minuteEnd = this.status.minuteWindowStart + 60 * 1000;
            waitTime = Math.max(waitTime, minuteEnd - now);
        }
        return waitTime;
    }
    /**
     * Calculate next available request time
     */
    calculateNextAvailableTime(config) {
        const now = Date.now();
        let nextAvailable = now;
        if (this.status.requestsInHour >= config.requestsPerHour) {
            nextAvailable = this.status.hourWindowStart + 60 * 60 * 1000;
        }
        if (this.status.requestsInMinute >= config.requestsPerMinute) {
            const minuteAvailable = this.status.minuteWindowStart + 60 * 1000;
            nextAvailable = Math.max(nextAvailable, minuteAvailable);
        }
        return nextAvailable;
    }
    /**
     * Check if error is a rate limit error
     */
    isRateLimitError(error) {
        if (error && typeof error === 'object' && 'status' in error) {
            return error.status === 429;
        }
        return false;
    }
    /**
     * Extract retry-after value from error
     */
    extractRetryAfter(error) {
        if (error && typeof error === 'object') {
            if ('headers' in error && error.headers && typeof error.headers === 'object') {
                const retryAfter = error.headers['retry-after'];
                if (typeof retryAfter === 'string' || typeof retryAfter === 'number') {
                    return parseInt(String(retryAfter), 10);
                }
            }
        }
        return undefined;
    }
    /**
     * Async wait helper
     */
    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
/**
 * Global rate limiter instance
 */
export const globalRateLimiter = new RateLimiter();
/**
 * Rate limiting middleware function
 */
export function withRateLimit(fn, endpoint, customLimiter) {
    const limiter = customLimiter || globalRateLimiter;
    return limiter.executeWithRateLimit(fn, endpoint);
}
//# sourceMappingURL=rate-limiter.js.map