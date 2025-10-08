/**
 * Uniform error structure for Campaign Monitor MCP
 * Provides consistent error handling across all operations
 */
/**
 * Create standardized MCP error from HTTP response
 */
export function createMcpError(httpStatus, endpoint, message, code, requestId, retryable = false) {
    return {
        httpStatus,
        code,
        message,
        endpoint,
        requestId,
        retryable,
        timestamp: new Date().toISOString(),
    };
}
/**
 * Create MCP error from Campaign Monitor API error response
 */
export function createMcpErrorFromCmError(cmError, endpoint, requestId) {
    const retryable = isRetryableCmError(cmError.Code);
    return {
        httpStatus: mapCmCodeToHttpStatus(cmError.Code),
        code: cmError.Code,
        message: cmError.Message,
        endpoint,
        requestId,
        retryable,
        timestamp: new Date().toISOString(),
    };
}
/**
 * Determine if Campaign Monitor error is retryable
 */
function isRetryableCmError(code) {
    // Rate limiting and server errors are retryable
    return code === 1 || // Rate limit exceeded
        code === 200 || // Internal server error
        code === 201 || // Temporary failure
        code === 202; // Maintenance mode
}
/**
 * Map Campaign Monitor error codes to HTTP status codes
 */
function mapCmCodeToHttpStatus(cmCode) {
    // Client errors (4xx)
    if (cmCode === 1)
        return 429; // Rate limit exceeded
    if (cmCode === 100)
        return 400; // Invalid request
    if (cmCode === 101)
        return 400; // Invalid data
    if (cmCode === 102)
        return 401; // Not authenticated
    if (cmCode === 103)
        return 403; // Not authorized
    if (cmCode === 104)
        return 404; // Not found
    if (cmCode === 105)
        return 409; // Conflict
    if (cmCode === 106)
        return 422; // Unprocessable entity
    if (cmCode === 107)
        return 410; // Gone
    // Campaign Monitor specific error codes
    if (cmCode === 250)
        return 400; // General validation error
    if (cmCode === 251)
        return 400; // Invalid subscriber data
    if (cmCode === 252)
        return 409; // Subscriber already exists
    if (cmCode === 253)
        return 404; // Subscriber not found
    if (cmCode === 254)
        return 400; // Invalid email address
    if (cmCode === 255)
        return 400; // Invalid date format
    if (cmCode === 256)
        return 422; // Invalid list or segment
    if (cmCode === 257)
        return 403; // Account not active
    if (cmCode === 258)
        return 429; // Too many test campaigns
    if (cmCode === 259)
        return 400; // Campaign name already exists
    if (cmCode === 260)
        return 400; // Invalid campaign settings
    if (cmCode === 261)
        return 404; // Campaign not found
    if (cmCode === 262)
        return 409; // Campaign already sent
    if (cmCode === 263)
        return 400; // Cannot modify sent campaign
    if (cmCode === 264)
        return 422; // Template not found
    if (cmCode === 265)
        return 422; // List or segment required
    if (cmCode === 266)
        return 422; // Recipient lists empty
    if (cmCode === 267)
        return 400; // Delivery date in past
    if (cmCode === 268)
        return 409; // Campaign not scheduled
    if (cmCode === 269)
        return 422; // Template invalid
    // Server errors (5xx)
    if (cmCode === 200)
        return 500; // Internal server error
    if (cmCode === 201)
        return 503; // Temporary failure
    if (cmCode === 202)
        return 503; // Maintenance mode
    // Default to 500 for unknown errors
    return 500;
}
/**
 * Check if error is a Campaign Monitor specific error
 */
export function isCampaignMonitorError(error) {
    return typeof error === 'object' && error !== null && 'Code' in error && 'Message' in error;
}
/**
 * Get user-friendly error message with recovery guidance
 */
export function getUserFriendlyErrorMessage(error) {
    if (error.code) {
        switch (error.code) {
            case 1:
                return 'Rate limit exceeded. Please wait and try again.';
            case 102:
                return 'Authentication failed. Please check your API credentials.';
            case 103:
                return 'Access denied. Please check your account permissions.';
            case 104:
                return 'Resource not found. Please verify the ID and try again.';
            case 250:
                return 'Invalid request data. Please check your input and try again.';
            case 254:
                return 'Invalid email address format. Please check and correct.';
            case 256:
                return 'Invalid list or segment. Please specify valid targets.';
            case 258:
                return 'Test campaign quota exceeded. Please try again tomorrow.';
            case 265:
                return 'Lists or segments required. Please specify at least one target.';
            case 266:
                return 'No recipients in lists. Please check your list populations.';
            case 267:
                return 'Scheduled date cannot be in the past. Please use a future date.';
            case 268:
                return 'Campaign is not scheduled. Cannot unschedule.';
            case 269:
                return 'Template is invalid. Please check template content.';
            case 200:
            case 201:
            case 202:
                return 'Service temporarily unavailable. Please try again later.';
            default:
                return error.message || 'An unknown error occurred.';
        }
    }
    // HTTP status based messages for non-CM errors
    switch (error.httpStatus) {
        case 400:
            return 'Invalid request. Please check your input data.';
        case 401:
            return 'Authentication failed. Please check your credentials.';
        case 403:
            return 'Access denied. Please check your permissions.';
        case 404:
            return 'Resource not found. Please verify the resource exists.';
        case 429:
            return 'Too many requests. Please wait and try again.';
        case 500:
            return 'Server error. Please try again later.';
        case 503:
            return 'Service unavailable. Please try again later.';
        default:
            return error.message || 'An unknown error occurred.';
    }
}
//# sourceMappingURL=errors.js.map