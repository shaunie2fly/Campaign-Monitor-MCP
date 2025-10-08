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
 * Validate and load configuration from environment variables
 */
function loadConfig(): Config {
  // Required authentication
  const cmBaseUrl = process.env.CM_BASE_URL || 'https://api.createsend.com/api/v3.3';
  const cmApiKey = process.env.CM_API_KEY;
  const cmBearerToken = process.env.CM_BEARER_TOKEN;

  if (!cmApiKey && !cmBearerToken) {
    throw new Error(
      'Missing authentication: Either CM_API_KEY or CM_BEARER_TOKEN must be set in environment variables'
    );
  }

  if (cmApiKey && cmBearerToken) {
    throw new Error(
      'Conflicting authentication: Both CM_API_KEY and CM_BEARER_TOKEN are set. Use only one authentication method.'
    );
  }

  // Optional configuration with defaults
  const cmDefaultPagesize = parseInt(process.env.CM_DEFAULT_PAGESIZE || '1000', 10);
  if (isNaN(cmDefaultPagesize) || cmDefaultPagesize < 1 || cmDefaultPagesize > 1000) {
    throw new Error('CM_DEFAULT_PAGESIZE must be a number between 1 and 1000');
  }

  const logLevel = process.env.LOG_LEVEL?.toLowerCase();
  const validLogLevels = ['error', 'warn', 'info', 'debug'];
  if (logLevel && !validLogLevels.includes(logLevel)) {
    throw new Error(`LOG_LEVEL must be one of: ${validLogLevels.join(', ')}`);
  }

  const httpTimeoutMs = parseInt(process.env.HTTP_TIMEOUT_MS || '15000', 10);
  if (isNaN(httpTimeoutMs) || httpTimeoutMs < 1000 || httpTimeoutMs > 60000) {
    throw new Error('HTTP_TIMEOUT_MS must be a number between 1000 and 60000');
  }

  const retryMax = parseInt(process.env.RETRY_MAX || '3', 10);
  if (isNaN(retryMax) || retryMax < 0 || retryMax > 10) {
    throw new Error('RETRY_MAX must be a number between 0 and 10');
  }

  return {
    cmBaseUrl,
    cmApiKey,
    cmBearerToken,
    cmDefaultPagesize,
    logLevel: (logLevel as Config['logLevel']) || 'info',
    httpTimeoutMs,
    retryMax,
    mcpServerName: process.env.MCP_SERVER_NAME || 'campaign-monitor-mcp',
    mcpServerVersion: process.env.MCP_SERVER_VERSION || '1.0.0',
  };
}

/**
 * Get configuration with validation
 * Throws descriptive errors for missing or invalid configuration
 */
export function getConfig(): Config {
  try {
    return loadConfig();
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Configuration error: ${error.message}`);
    }
    throw new Error('Unknown configuration error');
  }
}

/**
 * Check if API key authentication is configured
 */
export function isApiKeyAuth(config: Config): config is Config & { cmApiKey: string } {
  return Boolean(config.cmApiKey);
}

/**
 * Check if OAuth Bearer token authentication is configured
 */
export function isBearerTokenAuth(config: Config): config is Config & { cmBearerToken: string } {
  return Boolean(config.cmBearerToken);
}

// Export singleton instance
export const config = getConfig();