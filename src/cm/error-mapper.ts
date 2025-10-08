/**
 * Error mapper utilities for Campaign Monitor MCP
 * Converts various error types to standardized McpError format
 */

import { McpError, createMcpError, isCampaignMonitorError, createMcpErrorFromCmError } from '../types/errors.js';

/**
 * Map various error types to standardized McpError
 */
export function mapErrorToMcpError(
  error: unknown,
  endpoint: string,
  requestId?: string
): McpError {
  // Campaign Monitor API error
  if (isCampaignMonitorError(error)) {
    return createMcpErrorFromCmError(error, endpoint, requestId);
  }

  // HTTP Error with status
  if (error instanceof Error && 'status' in error) {
    const httpError = error as Error & { status?: number; code?: string };
    const retryable = isRetryableHttpStatus(httpError.status);

    return createMcpError(
      httpError.status || 500,
      endpoint,
      httpError.message,
      httpError.code ? parseInt(httpError.code) : undefined,
      requestId,
      retryable
    );
  }

  // Network errors
  if (error instanceof Error) {
    if (error.name === 'AbortError') {
      return createMcpError(
        408,
        endpoint,
        'Request timeout',
        undefined,
        requestId,
        true
      );
    }

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return createMcpError(
        503,
        endpoint,
        'Network connectivity issue',
        undefined,
        requestId,
        true
      );
    }

    // Generic error
    return createMcpError(
      500,
      endpoint,
      error.message,
      undefined,
      requestId,
      false
    );
  }

  // Unknown error
  return createMcpError(
    500,
    endpoint,
    'An unknown error occurred',
    undefined,
    requestId,
    false
  );
}

/**
 * Determine if HTTP status code is retryable
 */
function isRetryableHttpStatus(status?: number): boolean {
  if (!status) return false;

  // Retryable status codes
  return status === 408 || // Request timeout
         status === 429 || // Rate limit exceeded
         (status >= 500 && status < 600); // Server errors
}

/**
 * Extract request ID from response headers
 */
export function extractRequestId(headers: Headers): string | undefined {
  return headers.get('X-Request-ID') ||
         headers.get('Request-ID') ||
         headers.get('x-request-id') ||
         undefined;
}

/**
 * Log error with appropriate level and PII redaction
 */
export function logError(error: McpError, logger: (message: string, level?: string) => void): void {
  const logMessage = `[${error.httpStatus}] ${error.endpoint} - ${error.message}`;

  if (error.httpStatus >= 500) {
    logger(logMessage, 'error');
  } else if (error.httpStatus >= 400) {
    logger(logMessage, 'warn');
  } else {
    logger(logMessage, 'info');
  }
}