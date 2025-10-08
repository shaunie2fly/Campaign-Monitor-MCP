/**
 * Unit tests for HTTP client module
 */

import { CampaignMonitorHttpClient } from '../../src/cm/http.js';
import { testHelpers, testConstants } from '../utils/test-helpers.js';

// Mock fetch globally
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('CampaignMonitorHttpClient', () => {
  let client: CampaignMonitorHttpClient;

  beforeEach(() => {
    client = new CampaignMonitorHttpClient();
    mockFetch.mockClear();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('Client Initialization', () => {
    it('should initialize with default configuration', () => {
      expect(client).toBeDefined();
    });

    it('should accept custom configuration', () => {
      const customClient = new CampaignMonitorHttpClient({
        timeout: 60000,
        retries: 5,
      });

      expect(customClient).toBeDefined();
    });
  });

  describe('Request Building', () => {
    it('should build correct GET request', () => {
      const request = client['buildRequest']('GET', '/test', {
        headers: { 'Custom-Header': 'value' }
      });

      expect(request.method).toBe('GET');
      expect(request.url).toContain('/test');
      expect(request.headers.get('Content-Type')).toBe('application/json');
      expect(request.headers.get('Accept')).toBe('application/json');
      expect(request.headers.get('Custom-Header')).toBe('value');
    });

    it('should build correct POST request with body', () => {
      const body = { name: 'Test' };
      const request = client['buildRequest']('POST', '/test', { body });

      expect(request.method).toBe('POST');
      expect(request.headers.get('Content-Type')).toBe('application/json');
      expect(request.body).toBe(JSON.stringify(body));
    });

    it('should handle query parameters', () => {
      const request = client['buildRequest']('GET', '/test', {
        queryParams: { page: 1, limit: 10 }
      });

      expect(request.url).toContain('page=1');
      expect(request.url).toContain('limit=10');
    });

    it('should handle URL encoding in query parameters', () => {
      const request = client['buildRequest']('GET', '/test', {
        queryParams: { search: 'test query & special chars' }
      });

      expect(request.url).toContain(encodeURIComponent('test query & special chars'));
    });
  });

  describe('Authentication Headers', () => {
    it('should add API key authentication header', () => {
      client.setApiKey('test-api-key');
      const request = client['buildRequest']('GET', '/test');

      expect(request.headers.get('Authorization')).toBe('Basic test-api-key:');
    });

    it('should add bearer token authentication header', () => {
      client.setBearerToken('test-bearer-token');
      const request = client['buildRequest']('GET', '/test');

      expect(request.headers.get('Authorization')).toBe('Bearer test-bearer-token');
    });

    it('should prioritize API key over bearer token', () => {
      client.setApiKey('test-api-key');
      client.setBearerToken('test-bearer-token');
      const request = client['buildRequest']('GET', '/test');

      expect(request.headers.get('Authorization')).toBe('Basic test-api-key:');
    });

    it('should not add authentication header when no credentials set', () => {
      const request = client['buildRequest']('GET', '/test');

      expect(request.headers.get('Authorization')).toBeNull();
    });

    it('should handle authentication method switching', () => {
      client.setApiKey('test-api-key');
      let request = client['buildRequest']('GET', '/test');
      expect(request.headers.get('Authorization')).toBe('Basic test-api-key:');

      client.setBearerToken('test-bearer-token');
      request = client['buildRequest']('GET', '/test');
      expect(request.headers.get('Authorization')).toBe('Bearer test-bearer-token');
    });
  });

  describe('Security Headers', () => {
    it('should add security headers to all requests', () => {
      const request = client['buildRequest']('GET', '/test');

      expect(request.headers.get('User-Agent')).toContain('campaign-monitor-mcp');
      expect(request.headers.get('Accept')).toBe('application/json');
      expect(request.headers.get('Content-Type')).toBe('application/json');
    });

    it('should include version information in User-Agent', () => {
      const request = client['buildRequest']('GET', '/test');

      const userAgent = request.headers.get('User-Agent')!;
      expect(userAgent).toContain('campaign-monitor-mcp');
      expect(userAgent).toContain('1.0.0');
    });
  });

  describe('Response Handling', () => {
    it('should handle successful JSON response', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers({
          'content-type': 'application/json',
        }),
        json: () => Promise.resolve({ success: true }),
        text: () => Promise.resolve('{"success": true}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toEqual({ success: true });
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it('should handle successful text response', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers({
          'content-type': 'text/plain',
        }),
        json: () => Promise.reject(new Error('Not JSON')),
        text: () => Promise.resolve('Plain text response'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toBe('Plain text response');
    });

    it('should handle HTTP error responses', async () => {
      const mockResponse = {
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        headers: new Headers({
          'content-type': 'application/json',
        }),
        json: () => Promise.resolve({
          Code: '400',
          Message: 'Bad Request',
          ResultData: null,
        }),
        text: () => Promise.resolve('{"Code": "400", "Message": "Bad Request"}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await expect(client.get('/test')).rejects.toThrow('Bad Request');
    });

    it('should handle network errors', async () => {
      const networkError = new Error('Network error');
      mockFetch.mockRejectedValue(networkError);

      await expect(client.get('/test')).rejects.toThrow('Network error');
    });

    it('should handle timeout errors', async () => {
      const timeoutError = new Error('Request timeout');
      timeoutError.name = 'AbortError';
      mockFetch.mockRejectedValue(timeoutError);

      await expect(client.get('/test')).rejects.toThrow('Request timeout');
    });
  });

  describe('Error Response Processing', () => {
    it('should extract Campaign Monitor error details', async () => {
      const mockResponse = {
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        headers: new Headers({
          'content-type': 'application/json',
        }),
        json: () => Promise.resolve({
          Code: '1',
          Message: 'Invalid API Key',
          ResultData: null,
        }),
        text: () => Promise.resolve('{"Code": "1", "Message": "Invalid API Key"}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      try {
        await client.get('/test');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect((error as any).code).toBe('1');
        expect((error as any).message).toContain('Invalid API Key');
      }
    });

    it('should handle malformed error responses', async () => {
      const mockResponse = {
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        headers: new Headers({
          'content-type': 'application/json',
        }),
        json: () => Promise.reject(new Error('Invalid JSON')),
        text: () => Promise.resolve('Invalid response'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await expect(client.get('/test')).rejects.toThrow('Internal Server Error');
    });
  });

  describe('HTTP Methods', () => {
    const mockResponse = {
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers(),
      json: () => Promise.resolve({ success: true }),
      text: () => Promise.resolve('{"success": true}'),
    };

    beforeEach(() => {
      mockFetch.mockResolvedValue(mockResponse);
    });

    it('should make GET request', async () => {
      await client.get('/test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [request] = mockFetch.mock.calls[0];
      expect(request.method).toBe('GET');
      expect(request.url).toContain('/test');
    });

    it('should make POST request', async () => {
      const body = { name: 'Test' };
      await client.post('/test', body);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [request] = mockFetch.mock.calls[0];
      expect(request.method).toBe('POST');
      expect(JSON.parse(request.body)).toEqual(body);
    });

    it('should make PUT request', async () => {
      const body = { name: 'Updated' };
      await client.put('/test', body);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [request] = mockFetch.mock.calls[0];
      expect(request.method).toBe('PUT');
      expect(JSON.parse(request.body)).toEqual(body);
    });

    it('should make DELETE request', async () => {
      await client.delete('/test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [request] = mockFetch.mock.calls[0];
      expect(request.method).toBe('DELETE');
    });
  });

  describe('Query String Building', () => {
    it('should build empty query string', () => {
      const queryString = client.buildQueryString({});
      expect(queryString).toBe('');
    });

    it('should build simple query string', () => {
      const queryString = client.buildQueryString({ page: 1, limit: 10 });
      expect(queryString).toBe('?page=1&limit=10');
    });

    it('should handle array parameters', () => {
      const queryString = client.buildQueryString({ tags: ['tag1', 'tag2'] });
      expect(queryString).toBe('?tags=tag1&tags=tag2');
    });

    it('should handle null and undefined values', () => {
      const queryString = client.buildQueryString({
        page: 1,
        limit: undefined,
        filter: null,
      });
      expect(queryString).toBe('?page=1');
    });

    it('should handle special characters in values', () => {
      const queryString = client.buildQueryString({
        search: 'test query & special chars',
      });
      expect(queryString).toContain(encodeURIComponent('test query & special chars'));
    });
  });

  describe('URL Validation', () => {
    it('should validate HTTPS URLs in production', () => {
      const restoreEnv = testHelpers.mockEnv({ NODE_ENV: 'production' });

      expect(() => {
        client['validateUrl']('http://example.com/api');
      }).toThrow('HTTP URLs are not allowed in production');

      restoreEnv();
    });

    it('should allow HTTP URLs in development', () => {
      const restoreEnv = testHelpers.mockEnv({ NODE_ENV: 'development' });

      expect(() => {
        client['validateUrl']('http://localhost:3000/api');
      }).not.toThrow();

      restoreEnv();
    });

    it('should allow localhost HTTP URLs in any environment', () => {
      expect(() => {
        client['validateUrl']('http://localhost:3000/api');
      }).not.toThrow();
    });

    it('should validate URL format', () => {
      expect(() => {
        client['validateUrl']('not-a-url');
      }).toThrow('Invalid URL format');
    });
  });

  describe('Timeout Handling', () => {
    it('should use default timeout', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await client.get('/test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [request, options] = mockFetch.mock.calls[0];
      expect(options.signal).toBeDefined();
    });

    it('should use custom timeout', async () => {
      const customClient = new CampaignMonitorHttpClient({ timeout: 5000 });
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await customClient.get('/test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('Retry Logic', () => {
    it('should handle retry configuration', () => {
      const customClient = new CampaignMonitorHttpClient({ retries: 5 });
      expect(customClient).toBeDefined();
    });

    it('should not retry successful requests', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await client.get('/test');

      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it('should retry on network errors', async () => {
      const networkError = new Error('Network error');
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch
        .mockRejectedValueOnce(networkError)
        .mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toBeDefined();
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });
  });

  describe('Request and Response Interceptors', () => {
    it('should add default headers', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await client.get('/test');

      const [request] = mockFetch.mock.calls[0];
      expect(request.headers.get('User-Agent')).toContain('campaign-monitor-mcp');
    });

    it('should merge custom headers with default headers', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers(),
        json: () => Promise.resolve({}),
        text: () => Promise.resolve('{}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      await client.get('/test', {
        headers: { 'Custom-Header': 'value' }
      });

      const [request] = mockFetch.mock.calls[0];
      expect(request.headers.get('Custom-Header')).toBe('value');
      expect(request.headers.get('User-Agent')).toContain('campaign-monitor-mcp');
    });
  });

  describe('Response Data Transformation', () => {
    it('should handle JSON responses', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: () => Promise.resolve({ data: 'test' }),
        text: () => Promise.resolve('{"data": "test"}'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toEqual({ data: 'test' });
    });

    it('should handle text responses', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/plain' }),
        json: () => Promise.reject(new Error('Not JSON')),
        text: () => Promise.resolve('Plain text'),
      };

      mockFetch.mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toBe('Plain text');
    });

    it('should handle empty responses', async () => {
      const mockResponse = {
        ok: true,
        status: 204,
        headers: new Headers(),
        json: () => Promise.reject(new Error('No content')),
        text: () => Promise.resolve(''),
      };

      mockFetch.mockResolvedValue(mockResponse);

      const result = await client.get('/test');

      expect(result).toBe('');
    });
  });
});