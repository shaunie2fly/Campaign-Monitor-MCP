/**
 * Authentication helpers for Campaign Monitor API
 * Supports both API key and OAuth Bearer token authentication
 */

import { Buffer } from 'buffer';
import { config, isApiKeyAuth, isBearerTokenAuth } from '../config.js';

export interface AuthHeaders {
  Authorization: string;
}

/**
 * Get authentication headers based on configured method
 */
export function getAuthHeaders(): AuthHeaders {
  if (isApiKeyAuth(config)) {
    return getApiKeyAuthHeaders(config.cmApiKey);
  }

  if (isBearerTokenAuth(config)) {
    return getBearerTokenAuthHeaders(config.cmBearerToken);
  }

  throw new Error('No authentication method configured');
}

/**
 * Generate API key authentication headers
 * Campaign Monitor uses Basic auth with API key as username and dummy password
 */
function getApiKeyAuthHeaders(apiKey: string): AuthHeaders {
  // Basic auth: base64(API_KEY:x)
  const credentials = Buffer.from(`${apiKey}:x`).toString('base64');
  return {
    Authorization: `Basic ${credentials}`,
  };
}

/**
 * Generate OAuth Bearer token authentication headers
 */
function getBearerTokenAuthHeaders(bearerToken: string): AuthHeaders {
  return {
    Authorization: `Bearer ${bearerToken}`,
  };
}

/**
 * Check if authentication is configured
 */
export function hasAuthentication(): boolean {
  return isApiKeyAuth(config) || isBearerTokenAuth(config);
}

/**
 * Get authentication method for logging purposes
 * Never logs actual credentials
 */
export function getAuthMethod(): 'api-key' | 'bearer-token' | 'none' {
  if (isApiKeyAuth(config)) {
    return 'api-key';
  }
  if (isBearerTokenAuth(config)) {
    return 'bearer-token';
  }
  return 'none';
}

/**
 * Validate API key format (basic validation)
 */
export function validateApiKey(apiKey: string): boolean {
  // Campaign Monitor API keys are typically 32-64 character alphanumeric strings
  const apiKeyPattern = /^[a-zA-Z0-9]{32,64}$/;
  return apiKeyPattern.test(apiKey);
}

/**
 * Validate Bearer token format (basic validation)
 */
export function validateBearerToken(token: string): boolean {
  // OAuth tokens are typically JWT format or similar (longer strings with dots or hyphens)
  return token.length >= 20 && /^[a-zA-Z0-9._-]+$/.test(token);
}

/**
 * Sanitize authentication information for logging
 * Never logs actual credentials
 */
export function sanitizeAuthForLogging(): string {
  const method = getAuthMethod();

  if (method === 'api-key') {
    return `API Key authentication configured (${config.cmApiKey?.length || 0} characters)`;
  }

  if (method === 'bearer-token') {
    return `Bearer token authentication configured (${config.cmBearerToken?.length || 0} characters)`;
  }

  return 'No authentication configured';
}