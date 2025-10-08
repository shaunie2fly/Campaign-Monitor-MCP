/**
 * Input sanitization utilities for Campaign Monitor MCP
 * Validates and sanitizes user inputs to prevent security issues
 */
/**
 * Email address validation with detailed error messages
 */
export declare function validateEmailAddress(email: string): boolean;
/**
 * URL validation with security checks
 */
export declare function validateUrl(url: string): boolean;
/**
 * Sanitize string input by removing potentially dangerous characters
 */
export declare function sanitizeString(input: string, maxLength?: number): string;
/**
 * Validate and sanitize campaign name
 */
export declare function validateCampaignName(name: string): {
    valid: boolean;
    sanitized?: string;
    error?: string;
};
/**
 * Validate and sanitize subject line
 */
export declare function validateSubjectLine(subject: string): {
    valid: boolean;
    sanitized?: string;
    error?: string;
};
/**
 * Validate and sanitize from name
 */
export declare function validateFromName(name: string): {
    valid: boolean;
    sanitized?: string;
    error?: string;
};
/**
 * Validate array size constraints
 */
export declare function validateArraySize<T>(array: T[], minSize?: number, maxSize?: number): {
    valid: boolean;
    error?: string;
};
/**
 * Validate date format (YYYY-MM-DD)
 */
export declare function validateDateFormat(date: string): boolean;
/**
 * Validate send date format (YYYY-MM-DD HH:MM or "Immediately")
 */
export declare function validateSendDate(date: string): boolean;
/**
 * Sanitize and validate template content
 */
export declare function validateTemplateContent(content: Record<string, unknown>): {
    valid: boolean;
    sanitized?: Record<string, unknown>;
    error?: string;
};
/**
 * Validate pagination parameters
 */
export declare function validatePaginationParams(page?: number, pagesize?: number): {
    valid: boolean;
    error?: string;
};
/**
 * Redact PII from log messages
 */
export declare function redactPII(message: string): string;
//# sourceMappingURL=sanitize.d.ts.map