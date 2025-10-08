/**
 * Uniform error structure for Campaign Monitor MCP
 * Provides consistent error handling across all operations
 */
export interface McpError {
    httpStatus: number;
    code?: number;
    message: string;
    endpoint: string;
    requestId?: string;
    retryable: boolean;
    timestamp: string;
}
export interface CampaignMonitorError {
    Code: number;
    Message: string;
    ResultCode?: string;
}
/**
 * Create standardized MCP error from HTTP response
 */
export declare function createMcpError(httpStatus: number, endpoint: string, message: string, code?: number, requestId?: string, retryable?: boolean): McpError;
/**
 * Create MCP error from Campaign Monitor API error response
 */
export declare function createMcpErrorFromCmError(cmError: CampaignMonitorError, endpoint: string, requestId?: string): McpError;
/**
 * Check if error is a Campaign Monitor specific error
 */
export declare function isCampaignMonitorError(error: unknown): error is CampaignMonitorError;
/**
 * Get user-friendly error message with recovery guidance
 */
export declare function getUserFriendlyErrorMessage(error: McpError): string;
//# sourceMappingURL=errors.d.ts.map