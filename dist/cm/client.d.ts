/**
 * Campaign Monitor API client base implementation
 * Provides secure, authenticated access to Campaign Monitor API v3.3
 */
import { HttpResponse } from './http.js';
/**
 * Base API client for Campaign Monitor
 */
export declare class CampaignMonitorClient {
    private readonly baseUrl;
    constructor();
    /**
     * Make authenticated API request with retry logic
     */
    makeRequest<T>(method: string, path: string, data?: unknown, options?: RequestInit): Promise<HttpResponse<T>>;
    /**
     * GET request
     */
    get<T>(path: string, options?: Omit<RequestInit, 'method' | 'body'>): Promise<HttpResponse<T>>;
    /**
     * POST request
     */
    post<T>(path: string, data?: unknown, options?: Omit<RequestInit, 'method'>): Promise<HttpResponse<T>>;
    /**
     * PUT request
     */
    put<T>(path: string, data?: unknown, options?: Omit<RequestInit, 'method'>): Promise<HttpResponse<T>>;
    /**
     * DELETE request
     */
    delete<T>(path: string, data?: unknown, options?: Omit<RequestInit, 'method'>): Promise<HttpResponse<T>>;
    /**
     * Build query string from parameters
     */
    buildQueryString(params: Record<string, unknown>): string;
    /**
     * Sanitize data for logging (remove PII)
     */
    private sanitizeLogData;
    /**
     * Handle API response with proper error checking
     */
    handleResponse<T>(response: HttpResponse<T>): T;
    /**
     * Paginated request helper
     */
    paginate<T>(path: string, pageSize?: number, maxPages?: number): AsyncGenerator<T[], void, unknown>;
}
/**
 * Create singleton API client instance
 */
export declare const campaignMonitorClient: CampaignMonitorClient;
//# sourceMappingURL=client.d.ts.map