/**
 * Configuration management for Campaign Monitor MCP
 * Validates environment variables and provides typed configuration
 */
interface Config {
    cmBaseUrl: string;
    cmApiKey?: string;
    cmBearerToken?: string;
    cmDefaultPagesize: number;
    logLevel: 'error' | 'warn' | 'info' | 'debug';
    httpTimeoutMs: number;
    retryMax: number;
    mcpServerName: string;
    mcpServerVersion: string;
}
/**
 * Get configuration with validation
 * Throws descriptive errors for missing or invalid configuration
 */
export declare function getConfig(): Config;
/**
 * Check if API key authentication is configured
 */
export declare function isApiKeyAuth(config: Config): config is Config & {
    cmApiKey: string;
};
/**
 * Check if OAuth Bearer token authentication is configured
 */
export declare function isBearerTokenAuth(config: Config): config is Config & {
    cmBearerToken: string;
};
export declare const config: Config;
export {};
//# sourceMappingURL=config.d.ts.map