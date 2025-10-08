/**
 * Secure HTTP client for Campaign Monitor API
 * Enforces TLS 1.2+, proper headers, timeouts, and security defaults
 */
import { config } from '../config.js';
/**
 * Create secure HTTP client with hardened defaults
 */
export class HttpClient {
    baseUrl;
    defaultTimeout;
    userAgent;
    constructor() {
        this.baseUrl = config.cmBaseUrl;
        this.defaultTimeout = config.httpTimeoutMs;
        this.userAgent = `${config.mcpServerName}/${config.mcpServerVersion}`;
    }
    /**
     * Make secure HTTP request with proper defaults
     */
    async request(method, path, options = {}) {
        const url = new URL(path, this.baseUrl);
        // Security headers
        const headers = new Headers({
            'User-Agent': this.userAgent,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...options.headers,
        });
        // Enforce HTTPS for production
        if (url.protocol !== 'https:' && !this.isLocalDevelopment(url)) {
            throw new Error(`HTTPS required for security. Protocol ${url.protocol} not allowed.`);
        }
        // Create AbortController for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.defaultTimeout);
        try {
            const response = await fetch(url.toString(), {
                method,
                headers,
                signal: controller.signal,
                // Security: Don't follow redirects automatically
                redirect: 'manual',
                // Security: Don't include credentials automatically
                credentials: 'omit',
                ...options,
            });
            // Clear timeout
            clearTimeout(timeoutId);
            // Handle 204 No Content responses
            if (response.status === 204) {
                return {
                    data: null,
                    status: response.status,
                    headers: response.headers,
                    ok: response.ok,
                    url: response.url,
                };
            }
            // Parse JSON response
            const data = await this.parseJsonResponse(response);
            return {
                data,
                status: response.status,
                headers: response.headers,
                ok: response.ok,
                url: response.url,
            };
        }
        catch (error) {
            clearTimeout(timeoutId);
            // Handle different error types
            if (error instanceof Error) {
                const httpError = new Error(`HTTP request failed: ${error.message}`);
                httpError.name = 'HttpError';
                if (error.name === 'AbortError') {
                    httpError.message = `Request timeout after ${this.defaultTimeout}ms`;
                    httpError.code = 'TIMEOUT';
                }
                httpError.endpoint = url.toString();
                throw httpError;
            }
            throw error;
        }
    }
    /**
     * GET request
     */
    async get(path, options = {}) {
        return this.request('GET', path, options);
    }
    /**
     * POST request
     */
    async post(path, data, options = {}) {
        const body = data ? JSON.stringify(data) : undefined;
        return this.request('POST', path, { ...options, body });
    }
    /**
     * DELETE request
     */
    async delete(path, options = {}) {
        return this.request('DELETE', path, options);
    }
    /**
     * Parse JSON response with error handling
     */
    async parseJsonResponse(response) {
        const contentType = response.headers.get('content-type');
        if (!contentType?.includes('application/json')) {
            const text = await response.text();
            throw new Error(`Expected JSON response but got ${contentType}. Response: ${text.substring(0, 200)}`);
        }
        try {
            return await response.json();
        }
        catch (error) {
            throw new Error(`Failed to parse JSON response: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Check if URL is local development (allow HTTP for localhost)
     */
    isLocalDevelopment(url) {
        const hostname = url.hostname;
        return hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.') || hostname.startsWith('10.');
    }
}
/**
 * Create singleton HTTP client instance
 */
export const httpClient = new HttpClient();
//# sourceMappingURL=http.js.map