/**
 * Structured logging utilities with PII redaction
 * Provides comprehensive logging for Campaign Monitor MCP operations
 */
import { config } from '../config.js';
import { redactPII } from './sanitize.js';
export var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["ERROR"] = 0] = "ERROR";
    LogLevel[LogLevel["WARN"] = 1] = "WARN";
    LogLevel[LogLevel["INFO"] = 2] = "INFO";
    LogLevel[LogLevel["DEBUG"] = 3] = "DEBUG";
})(LogLevel || (LogLevel = {}));
/**
 * Logger class with structured logging and PII redaction
 */
export class Logger {
    logLevel;
    serviceName;
    constructor() {
        this.logLevel = this.parseLogLevel(config.logLevel);
        this.serviceName = config.mcpServerName;
    }
    /**
     * Parse log level string to LogLevel enum
     */
    parseLogLevel(level) {
        switch (level.toLowerCase()) {
            case 'error':
                return LogLevel.ERROR;
            case 'warn':
                return LogLevel.WARN;
            case 'info':
                return LogLevel.INFO;
            case 'debug':
                return LogLevel.DEBUG;
            default:
                return LogLevel.INFO;
        }
    }
    /**
     * Check if log level should be output
     */
    shouldLog(level) {
        return level <= this.logLevel;
    }
    /**
     * Format log entry as JSON
     */
    formatLogEntry(entry) {
        return JSON.stringify(entry);
    }
    /**
     * Generate correlation ID
     */
    generateCorrelationId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Sanitize context object by redacting PII
     */
    sanitizeContext(context) {
        if (!context) {
            return undefined;
        }
        const sanitized = {};
        for (const [key, value] of Object.entries(context)) {
            if (typeof value === 'string') {
                sanitized[key] = redactPII(value);
            }
            else if (typeof value === 'object' && value !== null) {
                sanitized[key] = this.sanitizeObject(value);
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
    /**
     * Recursively sanitize nested objects
     */
    sanitizeObject(obj) {
        if (obj === null || typeof obj !== 'object') {
            return obj;
        }
        if (Array.isArray(obj)) {
            return obj.map(item => this.sanitizeObject(item));
        }
        if (typeof obj === 'object') {
            const sanitized = {};
            for (const [key, value] of Object.entries(obj)) {
                if (typeof value === 'string') {
                    sanitized[key] = redactPII(value);
                }
                else {
                    sanitized[key] = this.sanitizeObject(value);
                }
            }
            return sanitized;
        }
        return obj;
    }
    /**
     * Create log entry
     */
    createLogEntry(level, message, options = {}) {
        const entry = {
            timestamp: new Date().toISOString(),
            level: LogLevel[level],
            message: redactPII(message),
            correlationId: options.correlationId,
        };
        if (options.context) {
            entry.context = this.sanitizeContext(options.context);
        }
        if (options.error) {
            entry.error = {
                message: redactPII(options.error.message),
                stack: options.error instanceof Error ? options.error.stack : undefined,
                code: 'code' in options.error ? options.error.code : undefined,
                endpoint: 'endpoint' in options.error ? options.error.endpoint : undefined,
            };
        }
        if (options.metrics) {
            entry.metrics = options.metrics;
        }
        return entry;
    }
    /**
     * Log error message
     */
    error(message, options = {}) {
        if (!this.shouldLog(LogLevel.ERROR)) {
            return;
        }
        const entry = this.createLogEntry(LogLevel.ERROR, message, options);
        console.error(this.formatLogEntry(entry));
    }
    /**
     * Log warning message
     */
    warn(message, options = {}) {
        if (!this.shouldLog(LogLevel.WARN)) {
            return;
        }
        const entry = this.createLogEntry(LogLevel.WARN, message, options);
        console.warn(this.formatLogEntry(entry));
    }
    /**
     * Log info message
     */
    info(message, options = {}) {
        if (!this.shouldLog(LogLevel.INFO)) {
            return;
        }
        const entry = this.createLogEntry(LogLevel.INFO, message, options);
        console.log(this.formatLogEntry(entry));
    }
    /**
     * Log debug message
     */
    debug(message, options = {}) {
        if (!this.shouldLog(LogLevel.DEBUG)) {
            return;
        }
        const entry = this.createLogEntry(LogLevel.DEBUG, message, options);
        console.debug(this.formatLogEntry(entry));
    }
    /**
     * Log API request
     */
    logApiRequest(method, endpoint, options = {}) {
        const context = {
            method,
            endpoint,
            headers: options.headers ? this.sanitizeContext(options.headers) : undefined,
        };
        if (options.body && typeof options.body === 'object') {
            context.bodySize = JSON.stringify(options.body).length;
        }
        else if (options.body) {
            context.bodyType = typeof options.body;
        }
        this.info(`${method} ${endpoint}`, {
            correlationId: options.correlationId,
            context,
        });
    }
    /**
     * Log API response
     */
    logApiResponse(method, endpoint, status, options = {}) {
        const level = status >= 400 ? LogLevel.WARN : LogLevel.INFO;
        if (!this.shouldLog(level)) {
            return;
        }
        const message = `${method} ${endpoint} - ${status}`;
        const metrics = {
            httpStatus: status,
            responseSize: options.responseSize || 0,
            duration: options.duration || 0,
            attempts: options.attempts || 1,
        };
        const entry = this.createLogEntry(level, message, {
            correlationId: options.correlationId,
            metrics,
        });
        if (level === LogLevel.ERROR) {
            console.error(this.formatLogEntry(entry));
        }
        else if (level === LogLevel.WARN) {
            console.warn(this.formatLogEntry(entry));
        }
        else {
            console.log(this.formatLogEntry(entry));
        }
    }
    /**
     * Log API error
     */
    logApiError(method, endpoint, error, options = {}) {
        const message = `${method} ${endpoint} - Error`;
        this.error(message, {
            correlationId: options.correlationId,
            error,
            metrics: {
                duration: options.duration,
                attempts: options.attempts,
            },
        });
    }
    /**
     * Log MCP tool execution
     */
    logToolExecution(toolName, input, output, options = {}) {
        const level = options.success === false ? LogLevel.ERROR : LogLevel.INFO;
        if (!this.shouldLog(level)) {
            return;
        }
        const message = `Tool: ${toolName} - ${options.success === false ? 'Failed' : 'Success'}`;
        const context = {
            toolName,
            inputType: typeof input,
            outputType: typeof output,
        };
        if (input && typeof input === 'object') {
            context.inputSize = JSON.stringify(input).length;
        }
        if (output && typeof output === 'object') {
            context.outputSize = JSON.stringify(output).length;
        }
        const metrics = {
            duration: options.duration || 0,
        };
        const entry = this.createLogEntry(level, message, {
            correlationId: options.correlationId,
            context,
            metrics,
        });
        if (level === LogLevel.ERROR) {
            console.error(this.formatLogEntry(entry));
        }
        else {
            console.log(this.formatLogEntry(entry));
        }
    }
    /**
     * Log server startup
     */
    logStartup() {
        this.info(`Campaign Monitor MCP server starting`, {
            context: {
                version: config.mcpServerVersion,
                logLevel: config.logLevel,
                baseUrl: config.cmBaseUrl.replace(/\/\/.*@/, '//***@'), // Redact credentials in URL
                defaultPagesize: config.cmDefaultPagesize,
                httpTimeout: config.httpTimeoutMs,
                maxRetries: config.retryMax,
                nodeVersion: process.version,
                platform: process.platform,
            },
        });
    }
    /**
     * Log server shutdown
     */
    logShutdown() {
        this.info(`Campaign Monitor MCP server shutting down`);
    }
    /**
     * Log authentication method
     */
    logAuthentication() {
        const authMethod = config.cmApiKey ? 'API Key' : config.cmBearerToken ? 'Bearer Token' : 'None';
        this.info(`Authentication method: ${authMethod}`);
    }
    /**
     * Create child logger with correlation ID
     */
    createChild(correlationId) {
        return new ChildLogger(this, correlationId || this.generateCorrelationId());
    }
}
/**
 * Child logger with predefined correlation ID
 */
export class ChildLogger {
    parent;
    correlationId;
    constructor(parent, correlationId) {
        this.parent = parent;
        this.correlationId = correlationId;
    }
    error(message, options = {}) {
        this.parent.error(message, { correlationId: this.correlationId, ...options });
    }
    warn(message, options = {}) {
        this.parent.warn(message, { correlationId: this.correlationId, ...options });
    }
    info(message, options = {}) {
        this.parent.info(message, { correlationId: this.correlationId, ...options });
    }
    debug(message, options = {}) {
        this.parent.debug(message, { correlationId: this.correlationId, ...options });
    }
    logApiRequest(method, endpoint, options = {}) {
        this.parent.logApiRequest(method, endpoint, {
            correlationId: this.correlationId,
            ...options,
        });
    }
    logApiResponse(method, endpoint, status, options = {}) {
        this.parent.logApiResponse(method, endpoint, status, {
            correlationId: this.correlationId,
            ...options,
        });
    }
    logApiError(method, endpoint, error, options = {}) {
        this.parent.logApiError(method, endpoint, error, {
            correlationId: this.correlationId,
            ...options,
        });
    }
    logToolExecution(toolName, input, output, options = {}) {
        this.parent.logToolExecution(toolName, input, output, {
            correlationId: this.correlationId,
            ...options,
        });
    }
    getId() {
        return this.correlationId;
    }
}
/**
 * Create singleton logger instance
 */
export const logger = new Logger();
//# sourceMappingURL=logger.js.map