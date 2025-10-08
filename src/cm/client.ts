/**
 * Campaign Monitor API client base implementation
 * Provides secure, authenticated access to Campaign Monitor API v3.3
 */

import { httpClient, HttpResponse } from './http.js';
import { getAuthHeaders } from './auth.js';
import { mapErrorToMcpError, extractRequestId } from './error-mapper.js';
import { executeWithRetry } from './retry.js';
import { redactPII } from '../util/sanitize.js';

/**
 * Base API client for Campaign Monitor
 */
export class CampaignMonitorClient {
  private readonly baseUrl: string;

  constructor() {
    // Use the configured base URL
    this.baseUrl = process.env.CM_BASE_URL || 'https://api.createsend.com/api/v3.3';
  }

  /**
   * Make authenticated API request with retry logic
   */
  async makeRequest<T>(
    method: string,
    path: string,
    data?: unknown,
    options: RequestInit = {}
  ): Promise<HttpResponse<T>> {
    // Get authentication headers
    const authHeaders = getAuthHeaders();

    // Merge headers
    const headers = {
      ...authHeaders,
      ...options.headers,
    };

    // Log request (without sensitive data)
    const logData = this.sanitizeLogData(data);
    console.log(`[API] ${method} ${path}`, logData ? { data: logData } : {});

    try {
      // Execute with retry logic
      const result = await executeWithRetry(async () => {
        return httpClient.request<T>(method, path, {
          ...options,
          headers,
          body: data ? JSON.stringify(data) : undefined,
        });
      });

      if (result.success) {
        // Log successful response
        console.log(`[API] ${method} ${path} - Success (${result.data?.attempts || 1} attempts)`);
        return result.data!;
      } else {
        // Log error response
        console.error(`[API] ${method} ${path} - Failed after ${result.attempts} attempts:`, result.error?.message);
        throw result.error;
      }
    } catch (error) {
      // Map error to MCP error format
      const mcpError = mapErrorToMcpError(error, path);

      // Log error with PII redaction
      const errorMessage = redactPII(mcpError.message);
      console.error(`[API] ${method} ${path} - Error:`, errorMessage);

      throw mcpError;
    }
  }

  /**
   * GET request
   */
  async get<T>(path: string, options: Omit<RequestInit, 'method' | 'body'> = {}): Promise<HttpResponse<T>> {
    return this.makeRequest<T>('GET', path, undefined, options);
  }

  /**
   * POST request
   */
  async post<T>(path: string, data?: unknown, options: Omit<RequestInit, 'method'> = {}): Promise<HttpResponse<T>> {
    return this.makeRequest<T>('POST', path, data, options);
  }

  /**
   * PUT request
   */
  async put<T>(path: string, data?: unknown, options: Omit<RequestInit, 'method'> = {}): Promise<HttpResponse<T>> {
    return this.makeRequest<T>('PUT', path, data, options);
  }

  /**
   * DELETE request
   */
  async delete<T>(path: string, options: Omit<RequestInit, 'method' | 'body'> = {}): Promise<HttpResponse<T>> {
    return this.makeRequest<T>('DELETE', path, undefined, options);
  }

  /**
   * Build query string from parameters
   */
  buildQueryString(params: Record<string, unknown>): string {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          // Handle array parameters
          value.forEach(item => searchParams.append(key, String(item)));
        } else {
          searchParams.append(key, String(value));
        }
      }
    }

    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
  }

  /**
   * Sanitize data for logging (remove PII)
   */
  private sanitizeLogData(data: unknown): unknown {
    if (!data || typeof data !== 'object') {
      return data;
    }

    if (Array.isArray(data)) {
      return 'Array[' + data.length + ' items]';
    }

    const sanitized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      // Redact sensitive fields
      if (key.toLowerCase().includes('password') ||
          key.toLowerCase().includes('token') ||
          key.toLowerCase().includes('key') ||
          key.toLowerCase().includes('secret')) {
        sanitized[key] = '[REDACTED]';
      } else if (typeof value === 'string' && value.length > 100) {
        // Truncate long strings
        sanitized[key] = value.substring(0, 100) + '...';
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  /**
   * Handle API response with proper error checking
   */
  handleResponse<T>(response: HttpResponse<T>): T {
    if (!response.ok) {
      // Create error from non-2xx response
      throw new Error(`HTTP ${response.status}: ${JSON.stringify(response.data)}`);
    }

    return response.data;
  }

  /**
   * Paginated request helper
   */
  async *paginate<T>(
    path: string,
    pageSize: number = 1000,
    maxPages: number = 100
  ): AsyncGenerator<T[], void, unknown> {
    let page = 1;

    while (page <= maxPages) {
      const queryParams = {
        page,
        pagesize: pageSize,
      };

      const queryString = this.buildQueryString(queryParams);
      const response = await this.get<{ Results: T[]; NumberOfPages: number }>(`${path}${queryString}`);

      const data = this.handleResponse(response);

      if (!data.Results || data.Results.length === 0) {
        break;
      }

      yield data.Results;

      if (page >= data.NumberOfPages) {
        break;
      }

      page++;
    }
  }
}

/**
 * Create singleton API client instance
 */
export const campaignMonitorClient = new CampaignMonitorClient();