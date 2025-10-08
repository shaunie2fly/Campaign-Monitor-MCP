/**
 * Authentication helpers for Campaign Monitor API
 * Supports both API key and OAuth Bearer token authentication
 */
export interface AuthHeaders {
    Authorization: string;
}
/**
 * Get authentication headers based on configured method
 */
export declare function getAuthHeaders(): AuthHeaders;
/**
 * Check if authentication is configured
 */
export declare function hasAuthentication(): boolean;
/**
 * Get authentication method for logging purposes
 * Never logs actual credentials
 */
export declare function getAuthMethod(): 'api-key' | 'bearer-token' | 'none';
/**
 * Validate API key format (basic validation)
 */
export declare function validateApiKey(apiKey: string): boolean;
/**
 * Validate Bearer token format (basic validation)
 */
export declare function validateBearerToken(token: string): boolean;
/**
 * Sanitize authentication information for logging
 * Never logs actual credentials
 */
export declare function sanitizeAuthForLogging(): string;
//# sourceMappingURL=auth.d.ts.map