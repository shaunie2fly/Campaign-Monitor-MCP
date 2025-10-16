/**
 * Retry logic with exponential backoff for Campaign Monitor MCP
 * Implements intelligent retry strategy for network and API errors
 */
import { config } from '../config.js';
/**
 * Default retry configuration
 */
const DEFAULT_RETRY_OPTIONS = {
    maxRetries: config.retryMax,
    baseDelayMs: 1000,
    maxDelayMs: 30000,
    backoffMultiplier: 2,
    jitter: true,
    retryableErrors: [1, 200, 201, 202], // Campaign Monitor retryable error codes
    retryableStatuses: [408, 429, 500, 502, 503, 504],
};
/**
 * Execute HTTP request with retry logic
 */
export async function executeWithRetry(requestFn, options = {}) {
    const opts = { ...DEFAULT_RETRY_OPTIONS, ...options };
    let lastError;
    let totalDelay = 0;
    for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
        try {
            const response = await requestFn();
            // Check if response indicates a retryable error
            if (response.ok || !isRetryableResponse(response, opts)) {
                return {
                    success: true,
                    response,
                    data: response.data,
                    attempts: attempt + 1,
                    totalDelayMs: totalDelay,
                };
            }
            // Create error from non-ok response
            const error = createErrorFromResponse(response);
            lastError = error;
            // Don't retry on last attempt
            if (attempt === opts.maxRetries) {
                break;
            }
            // Calculate delay for next attempt
            const delay = calculateDelay(attempt, opts);
            totalDelay += delay;
            // Wait before retry
            await delayExecution(delay);
        }
        catch (error) {
            const mcpError = mapErrorToMcpError(error, 'unknown');
            lastError = mcpError;
            // Don't retry on non-retryable errors
            if (!isRetryableError(mcpError, opts) || attempt === opts.maxRetries) {
                break;
            }
            // Calculate delay for next attempt
            const delay = calculateDelay(attempt, opts);
            totalDelay += delay;
            // Wait before retry
            await delayExecution(delay);
        }
    }
    return {
        success: false,
        error: lastError,
        attempts: (opts.maxRetries + 1),
        totalDelayMs: totalDelay,
    };
}
/**
 * Calculate delay with exponential backoff and optional jitter
 */
function calculateDelay(attempt, options) {
    // Exponential backoff: baseDelay * (multiplier ^ attempt)
    let delay = options.baseDelayMs * Math.pow(options.backoffMultiplier, attempt);
    // Apply maximum delay limit
    delay = Math.min(delay, options.maxDelayMs);
    // Add jitter to prevent thundering herd
    if (options.jitter) {
        // Add random jitter of ±25% of the delay
        const jitterAmount = delay * 0.25;
        delay += (Math.random() - 0.5) * jitterAmount;
    }
    // Ensure minimum delay of 1ms
    return Math.max(1, Math.floor(delay));
}
/**
 * Delay execution for specified milliseconds
 */
function delayExecution(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
/**
 * Check if HTTP response indicates a retryable error
 */
function isRetryableResponse(response, options) {
    // Check status code
    if (options.retryableStatuses.includes(response.status)) {
        return true;
    }
    // Check for Retry-After header
    const retryAfter = response.headers.get('Retry-After');
    if (retryAfter) {
        return true;
    }
    // Check for Campaign Monitor specific error codes in response body
    if (response.data && typeof response.data === 'object' && 'Code' in response.data) {
        const code = response.data.Code;
        return options.retryableErrors.includes(code);
    }
    return false;
}
/**
 * Create MCP error from HTTP response
 */
function createErrorFromResponse(response) {
    let message = `HTTP ${response.status}`;
    let code;
    if (response.data && typeof response.data === 'object' && 'Message' in response.data) {
        message = response.data.Message;
        if ('Code' in response.data) {
            code = response.data.Code;
        }
    }
    const retryable = isRetryableResponse(response, DEFAULT_RETRY_OPTIONS);
    return {
        httpStatus: response.status,
        code,
        message,
        endpoint: response.url,
        retryable,
        timestamp: new Date().toISOString(),
    };
}
/**
 * Check if MCP error is retryable
 */
function isRetryableError(error, options) {
    // Check if error is marked as retryable
    if (error.retryable !== undefined) {
        return error.retryable;
    }
    // Check HTTP status
    if (options.retryableStatuses.includes(error.httpStatus)) {
        return true;
    }
    // Check Campaign Monitor error code
    if (error.code && options.retryableErrors.includes(error.code)) {
        return true;
    }
    return false;
}
/**
 * Map various error types to MCP error
 */
function mapErrorToMcpError(error, endpoint) {
    if (error instanceof Error) {
        if (error.name === 'AbortError') {
            return {
                httpStatus: 408,
                message: 'Request timeout',
                endpoint,
                retryable: true,
                timestamp: new Date().toISOString(),
            };
        }
        return {
            httpStatus: 500,
            message: error.message,
            endpoint,
            retryable: false,
            timestamp: new Date().toISOString(),
        };
    }
    return {
        httpStatus: 500,
        message: 'Unknown error occurred',
        endpoint,
        retryable: false,
        timestamp: new Date().toISOString(),
    };
}
/**
 * Circuit breaker pattern implementation for advanced retry scenarios
 */
export class CircuitBreaker {
    threshold;
    resetTimeoutMs;
    failures = 0;
    lastFailureTime = 0;
    state = 'closed';
    constructor(threshold = 5, resetTimeoutMs = 60000) {
        this.threshold = threshold;
        this.resetTimeoutMs = resetTimeoutMs;
    }
    async execute(fn) {
        if (this.state === 'open') {
            if (Date.now() - this.lastFailureTime > this.resetTimeoutMs) {
                this.state = 'half-open';
            }
            else {
                throw new Error('Circuit breaker is open');
            }
        }
        try {
            const result = await fn();
            this.onSuccess();
            return result;
        }
        catch (error) {
            this.onFailure();
            throw error;
        }
    }
    onSuccess() {
        this.failures = 0;
        this.state = 'closed';
    }
    onFailure() {
        this.failures++;
        this.lastFailureTime = Date.now();
        if (this.failures >= this.threshold) {
            this.state = 'open';
        }
    }
}
//# sourceMappingURL=retry.js.map