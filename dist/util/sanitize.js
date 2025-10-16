/**
 * Input sanitization utilities for Campaign Monitor MCP
 * Validates and sanitizes user inputs to prevent security issues
 */
/**
 * Email address validation with detailed error messages
 */
export function validateEmailAddress(email) {
    if (!email || typeof email !== 'string') {
        return false;
    }
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return false;
    }
    // Length constraints
    if (email.length > 254) {
        return false;
    }
    // Local part length constraint
    const [localPart] = email.split('@');
    if (!localPart || localPart.length > 64) {
        return false;
    }
    // Prevent obviously dangerous email patterns
    const dangerousPatterns = [
        /javascript:/i,
        /data:/i,
        /vbscript:/i,
        /<script/i,
        /on\w+\s*=/i,
    ];
    return !dangerousPatterns.some(pattern => pattern.test(email));
}
/**
 * URL validation with security checks
 */
export function validateUrl(url) {
    if (!url || typeof url !== 'string') {
        return false;
    }
    try {
        const parsedUrl = new URL(url);
        // Only allow HTTP/HTTPS protocols
        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
            return false;
        }
        // Prevent localhost in production
        const hostname = parsedUrl.hostname.toLowerCase();
        const localHostnames = ['localhost', '127.0.0.1', '0.0.0.0'];
        if (localHostnames.includes(hostname)) {
            return false;
        }
        // Check for potentially dangerous URL patterns
        const dangerousPatterns = [
            /javascript:/i,
            /data:/i,
            /vbscript:/i,
            /<script/i,
        ];
        return !dangerousPatterns.some(pattern => pattern.test(url));
    }
    catch {
        return false;
    }
}
/**
 * Sanitize string input by removing potentially dangerous characters
 */
export function sanitizeString(input, maxLength = 1000) {
    if (!input || typeof input !== 'string') {
        return '';
    }
    // Remove potentially dangerous HTML/JavaScript patterns
    let sanitized = input
        .replace(/<script[^>]*>.*?<\/script>/gi, '')
        .replace(/<[^>]*>/g, '')
        .replace(/javascript:/gi, '')
        .replace(/data:/gi, '')
        .replace(/vbscript:/gi, '')
        .replace(/on\w+\s*=/gi, '');
    // Apply length limit
    if (sanitized.length > maxLength) {
        sanitized = sanitized.substring(0, maxLength);
    }
    // Trim whitespace
    return sanitized.trim();
}
/**
 * Validate and sanitize campaign name
 */
export function validateCampaignName(name) {
    if (!name || typeof name !== 'string') {
        return { valid: false, error: 'Campaign name is required' };
    }
    const sanitized = sanitizeString(name, 100);
    if (!sanitized) {
        return { valid: false, error: 'Campaign name cannot be empty after sanitization' };
    }
    if (sanitized.length < 1) {
        return { valid: false, error: 'Campaign name must be at least 1 character' };
    }
    if (sanitized.length > 100) {
        return { valid: false, error: 'Campaign name must be 100 characters or less' };
    }
    return { valid: true, sanitized };
}
/**
 * Validate and sanitize subject line
 */
export function validateSubjectLine(subject) {
    if (!subject || typeof subject !== 'string') {
        return { valid: false, error: 'Subject line is required' };
    }
    const sanitized = sanitizeString(subject, 150);
    if (!sanitized) {
        return { valid: false, error: 'Subject line cannot be empty after sanitization' };
    }
    if (sanitized.length < 1) {
        return { valid: false, error: 'Subject line must be at least 1 character' };
    }
    if (sanitized.length > 150) {
        return { valid: false, error: 'Subject line must be 150 characters or less' };
    }
    return { valid: true, sanitized };
}
/**
 * Validate and sanitize from name
 */
export function validateFromName(name) {
    if (!name || typeof name !== 'string') {
        return { valid: false, error: 'From name is required' };
    }
    const sanitized = sanitizeString(name, 100);
    if (!sanitized) {
        return { valid: false, error: 'From name cannot be empty after sanitization' };
    }
    if (sanitized.length < 1) {
        return { valid: false, error: 'From name must be at least 1 character' };
    }
    if (sanitized.length > 100) {
        return { valid: false, error: 'From name must be 100 characters or less' };
    }
    return { valid: true, sanitized };
}
/**
 * Validate array size constraints
 */
export function validateArraySize(array, minSize = 0, maxSize = 100) {
    if (!Array.isArray(array)) {
        return { valid: false, error: 'Input must be an array' };
    }
    if (array.length < minSize) {
        return { valid: false, error: `Array must contain at least ${minSize} items` };
    }
    if (array.length > maxSize) {
        return { valid: false, error: `Array must contain no more than ${maxSize} items` };
    }
    return { valid: true };
}
/**
 * Validate date format (YYYY-MM-DD)
 */
export function validateDateFormat(date) {
    if (!date || typeof date !== 'string') {
        return false;
    }
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
        return false;
    }
    const parsedDate = new Date(date);
    return !isNaN(parsedDate.getTime()) && date === parsedDate.toISOString().split('T')[0];
}
/**
 * Validate send date format (YYYY-MM-DD HH:MM or "Immediately")
 */
export function validateSendDate(date) {
    if (!date || typeof date !== 'string') {
        return false;
    }
    if (date === 'Immediately') {
        return true;
    }
    const dateTimeRegex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;
    if (!dateTimeRegex.test(date)) {
        return false;
    }
    const parsedDate = new Date(date);
    return !isNaN(parsedDate.getTime());
}
/**
 * Sanitize and validate template content
 */
export function validateTemplateContent(content) {
    if (!content || typeof content !== 'object') {
        return { valid: false, error: 'Template content must be an object' };
    }
    const sanitized = {};
    for (const [key, value] of Object.entries(content)) {
        // Sanitize key
        const sanitizedKey = sanitizeString(key, 100);
        if (!sanitizedKey) {
            continue; // Skip empty keys
        }
        // Sanitize string values
        if (typeof value === 'string') {
            const sanitizedValue = sanitizeString(value, 10000);
            if (sanitizedValue) {
                sanitized[sanitizedKey] = sanitizedValue;
            }
        }
        else {
            // Keep non-string values as-is (numbers, booleans, etc.)
            sanitized[sanitizedKey] = value;
        }
    }
    return { valid: true, sanitized };
}
/**
 * Validate pagination parameters
 */
export function validatePaginationParams(page, pagesize) {
    if (page !== undefined) {
        if (!Number.isInteger(page) || page < 1) {
            return { valid: false, error: 'Page must be a positive integer' };
        }
    }
    if (pagesize !== undefined) {
        if (!Number.isInteger(pagesize) || pagesize < 1 || pagesize > 1000) {
            return { valid: false, error: 'Pagesize must be between 1 and 1000' };
        }
    }
    return { valid: true };
}
/**
 * Redact PII from log messages
 */
export function redactPII(message) {
    if (!message || typeof message !== 'string') {
        return message;
    }
    return message
        // Redact email addresses
        .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, '[REDACTED_EMAIL]')
        // Redact API keys (32+ character alphanumeric strings)
        .replace(/\b[A-Za-z0-9]{32,}\b/g, '[REDACTED_KEY]')
        // Redact potential URLs
        .replace(/https?:\/\/[^\s<>"{}|\\^`[\]]+/gi, '[REDACTED_URL]')
        // Redact potential tokens with dots or hyphens
        .replace(/\b[A-Za-z0-9._-]{20,}\b/g, '[REDACTED_TOKEN]');
}
//# sourceMappingURL=sanitize.js.map