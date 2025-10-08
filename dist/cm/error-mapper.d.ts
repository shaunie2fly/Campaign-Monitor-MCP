/**
 * Error mapper utilities for Campaign Monitor MCP
 * Converts various error types to standardized McpError format
 */
import { McpError } from '../types/errors.js';
/**
 * Map various error types to standardized McpError
 */
export declare function mapErrorToMcpError(error: unknown, endpoint: string, requestId?: string): McpError;
/**
 * Extract request ID from response headers
 */
export declare function extractRequestId(headers: Headers): string | undefined;
/**
 * Log error with appropriate level and PII redaction
 */
export declare function logError(error: McpError, logger: (message: string, level?: string) => void): void;
//# sourceMappingURL=error-mapper.d.ts.map