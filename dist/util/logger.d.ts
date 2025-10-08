/**
 * Structured logging utilities with PII redaction
 * Provides comprehensive logging for Campaign Monitor MCP operations
 */
export declare enum LogLevel {
    ERROR = 0,
    WARN = 1,
    INFO = 2,
    DEBUG = 3
}
export interface LogEntry {
    timestamp: string;
    level: string;
    correlationId?: string;
    message: string;
    context?: Record<string, unknown>;
    error?: {
        message: string;
        stack?: string;
        code?: number;
        endpoint?: string;
    };
    metrics?: {
        duration?: number;
        attempts?: number;
        httpStatus?: number;
        responseSize?: number;
    };
}
/**
 * Logger class with structured logging and PII redaction
 */
export declare class Logger {
    private readonly logLevel;
    private readonly serviceName;
    constructor();
    /**
     * Parse log level string to LogLevel enum
     */
    private parseLogLevel;
    /**
     * Check if log level should be output
     */
    private shouldLog;
    /**
     * Format log entry as JSON
     */
    private formatLogEntry;
    /**
     * Generate correlation ID
     */
    private generateCorrelationId;
    /**
     * Sanitize context object by redacting PII
     */
    private sanitizeContext;
    /**
     * Recursively sanitize nested objects
     */
    private sanitizeObject;
    /**
     * Create log entry
     */
    private createLogEntry;
    /**
     * Log error message
     */
    error(message: string, options?: {
        correlationId?: string;
        context?: Record<string, unknown>;
        error?: Error | {
            message: string;
            code?: number;
            endpoint?: string;
        };
        metrics?: Record<string, number>;
    }): void;
    /**
     * Log warning message
     */
    warn(message: string, options?: {
        correlationId?: string;
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    /**
     * Log info message
     */
    info(message: string, options?: {
        correlationId?: string;
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    /**
     * Log debug message
     */
    debug(message: string, options?: {
        correlationId?: string;
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    /**
     * Log API request
     */
    logApiRequest(method: string, endpoint: string, options?: {
        correlationId?: string;
        headers?: Record<string, string>;
        body?: unknown;
    }): void;
    /**
     * Log API response
     */
    logApiResponse(method: string, endpoint: string, status: number, options?: {
        correlationId?: string;
        responseSize?: number;
        duration?: number;
        attempts?: number;
    }): void;
    /**
     * Log API error
     */
    logApiError(method: string, endpoint: string, error: Error | {
        message: string;
        code?: number;
        endpoint?: string;
    }, options?: {
        correlationId?: string;
        duration?: number;
        attempts?: number;
    }): void;
    /**
     * Log MCP tool execution
     */
    logToolExecution(toolName: string, input: unknown, output: unknown, options?: {
        correlationId?: string;
        duration?: number;
        success?: boolean;
    }): void;
    /**
     * Log server startup
     */
    logStartup(): void;
    /**
     * Log server shutdown
     */
    logShutdown(): void;
    /**
     * Log authentication method
     */
    logAuthentication(): void;
    /**
     * Create child logger with correlation ID
     */
    createChild(correlationId?: string): ChildLogger;
}
/**
 * Child logger with predefined correlation ID
 */
export declare class ChildLogger {
    private readonly parent;
    private readonly correlationId;
    constructor(parent: Logger, correlationId: string);
    error(message: string, options?: {
        context?: Record<string, unknown>;
        error?: Error | {
            message: string;
            code?: number;
            endpoint?: string;
        };
        metrics?: Record<string, number>;
    }): void;
    warn(message: string, options?: {
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    info(message: string, options?: {
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    debug(message: string, options?: {
        context?: Record<string, unknown>;
        metrics?: Record<string, number>;
    }): void;
    logApiRequest(method: string, endpoint: string, options?: {
        headers?: Record<string, string>;
        body?: unknown;
    }): void;
    logApiResponse(method: string, endpoint: string, status: number, options?: {
        responseSize?: number;
        duration?: number;
        attempts?: number;
    }): void;
    logApiError(method: string, endpoint: string, error: Error | {
        message: string;
        code?: number;
        endpoint?: string;
    }, options?: {
        duration?: number;
        attempts?: number;
    }): void;
    logToolExecution(toolName: string, input: unknown, output: unknown, options?: {
        duration?: number;
        success?: boolean;
    }): void;
    get correlationId(): string;
}
/**
 * Create singleton logger instance
 */
export declare const logger: Logger;
//# sourceMappingURL=logger.d.ts.map