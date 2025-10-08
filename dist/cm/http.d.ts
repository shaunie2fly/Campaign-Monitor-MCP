/**
 * Secure HTTP client for Campaign Monitor API
 * Enforces TLS 1.2+, proper headers, timeouts, and security defaults
 */
export interface HttpResponse<T = unknown> {
    data: T;
    status: number;
    headers: Headers;
    ok: boolean;
    url: string;
}
export interface HttpError extends Error {
    status?: number;
    code?: string;
    endpoint?: string;
    requestId?: string;
}
/**
 * Create secure HTTP client with hardened defaults
 */
export declare class HttpClient {
    private readonly baseUrl;
    private readonly defaultTimeout;
    private readonly userAgent;
    constructor();
    /**
     * Make secure HTTP request with proper defaults
     */
    request<T = unknown>(method: string, path: string, options?: RequestInit): Promise<HttpResponse<T>>;
    /**
     * GET request
     */
    get<T = unknown>(path: string, options?: Omit<RequestInit, 'method' | 'body'>): Promise<HttpResponse<T>>;
    /**
     * POST request
     */
    post<T = unknown>(path: string, data?: unknown, options?: Omit<RequestInit, 'method'>): Promise<HttpResponse<T>>;
    /**
     * DELETE request
     */
    delete<T = unknown>(path: string, options?: Omit<RequestInit, 'method' | 'body'>): Promise<HttpResponse<T>>;
    /**
     * Parse JSON response with error handling
     */
    private parseJsonResponse;
    /**
     * Check if URL is local development (allow HTTP for localhost)
     */
    private isLocalDevelopment;
}
/**
 * Create singleton HTTP client instance
 */
export declare const httpClient: HttpClient;
//# sourceMappingURL=http.d.ts.map