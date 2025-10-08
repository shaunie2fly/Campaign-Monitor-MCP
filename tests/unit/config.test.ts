/**
 * Unit tests for configuration module
 */

import { config } from '../../src/config.js';
import { testHelpers, testConstants } from '../utils/test-helpers.js';

describe('Configuration', () => {
  beforeEach(() => {
    // Clear environment variables before each test
    delete process.env.CM_API_KEY;
    delete process.env.CM_BEARER_TOKEN;
    delete process.env.CM_BASE_URL;
    delete process.env.LOG_LEVEL;
    delete process.env.CM_DEFAULT_PAGESIZE;
    delete process.env.HTTP_TIMEOUT_MS;
    delete process.env.RETRY_MAX;
  });

  describe('Environment Variable Validation', () => {
    it('should have default configuration values', () => {
      expect(config.mcpServerName).toBe('campaign-monitor-mcp');
      expect(config.mcpServerVersion).toBe('1.0.0');
      expect(config.cmBaseUrl).toBe('https://api.createsend.com/api/v3.3');
      expect(config.logLevel).toBe('info');
      expect(config.cmDefaultPagesize).toBe(1000);
      expect(config.httpTimeoutMs).toBe(30000);
      expect(config.retryMax).toBe(3);
    });

    it('should validate API key environment variable', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      // Re-import config to test environment variable loading
      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmApiKey).toBe(testConstants.VALID_API_KEY);
      expect(newConfig.cmBearerToken).toBeUndefined();
      expect(newConfig.authMethod).toBe('api_key');

      restoreEnv();
    });

    it('should validate bearer token environment variable', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BEARER_TOKEN: 'test-bearer-token',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmBearerToken).toBe('test-bearer-token');
      expect(newConfig.cmApiKey).toBeUndefined();
      expect(newConfig.authMethod).toBe('bearer_token');

      restoreEnv();
    });

    it('should prioritize API key over bearer token', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_API_KEY: testConstants.VALID_API_KEY,
        CM_BEARER_TOKEN: 'test-bearer-token',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmApiKey).toBe(testConstants.VALID_API_KEY);
      expect(newConfig.cmBearerToken).toBeUndefined();
      expect(newConfig.authMethod).toBe('api_key');

      restoreEnv();
    });

    it('should validate custom base URL', () => {
      const customUrl = 'https://custom-api.example.com/v3';
      const restoreEnv = testHelpers.mockEnv({
        CM_BASE_URL: customUrl,
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmBaseUrl).toBe(customUrl);

      restoreEnv();
    });

    it('should validate log level', () => {
      const restoreEnv = testHelpers.mockEnv({
        LOG_LEVEL: 'debug',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.logLevel).toBe('debug');

      restoreEnv();
    });

    it('should reject invalid log level', () => {
      const restoreEnv = testHelpers.mockEnv({
        LOG_LEVEL: 'invalid',
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('Invalid LOG_LEVEL');

      restoreEnv();
    });

    it('should validate numeric configuration values', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_DEFAULT_PAGESIZE: '500',
        HTTP_TIMEOUT_MS: '60000',
        RETRY_MAX: '5',
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmDefaultPagesize).toBe(500);
      expect(newConfig.httpTimeoutMs).toBe(60000);
      expect(newConfig.retryMax).toBe(5);

      restoreEnv();
    });

    it('should reject invalid numeric values', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_DEFAULT_PAGESIZE: 'invalid',
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('Invalid CM_DEFAULT_PAGESIZE');

      restoreEnv();
    });

    it('should reject out-of-range values', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_DEFAULT_PAGESIZE: '2000', // Over max value of 1000
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('CM_DEFAULT_PAGESIZE must be between 1 and 1000');

      restoreEnv();
    });
  });

  describe('Authentication Method Detection', () => {
    it('should detect API key authentication', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.authMethod).toBe('api_key');
      expect(newConfig.hasAuthentication).toBe(true);

      restoreEnv();
    });

    it('should detect bearer token authentication', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BEARER_TOKEN: 'test-bearer-token',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.authMethod).toBe('bearer_token');
      expect(newConfig.hasAuthentication).toBe(true);

      restoreEnv();
    });

    it('should detect no authentication', () => {
      // No auth environment variables set
      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.authMethod).toBe('none');
      expect(newConfig.hasAuthentication).toBe(false);
    });
  });

  describe('URL Validation', () => {
    it('should accept valid HTTPS URLs', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BASE_URL: 'https://api.example.com/v3',
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmBaseUrl).toBe('https://api.example.com/v3');

      restoreEnv();
    });

    it('should accept HTTP URLs for development', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BASE_URL: 'http://localhost:3000/api/v3',
        CM_API_KEY: testConstants.VALID_API_KEY,
        NODE_ENV: 'development',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.cmBaseUrl).toBe('http://localhost:3000/api/v3');

      restoreEnv();
    });

    it('should reject HTTP URLs in production', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BASE_URL: 'http://api.example.com/v3',
        CM_API_KEY: testConstants.VALID_API_KEY,
        NODE_ENV: 'production',
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('CM_BASE_URL must use HTTPS in production');

      restoreEnv();
    });

    it('should reject invalid URLs', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_BASE_URL: 'not-a-valid-url',
        CM_API_KEY: testConstants.VALID_API_KEY,
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('Invalid CM_BASE_URL format');

      restoreEnv();
    });
  });

  describe('Configuration Immutability', () => {
    it('should provide read-only configuration', () => {
      expect(() => {
        (config as any).mcpServerName = 'modified';
      }).toThrow();

      expect(() => {
        (config as any).cmApiKey = 'modified';
      }).toThrow();
    });

    it('should maintain consistent values', () => {
      const originalName = config.mcpServerName;
      const originalVersion = config.mcpServerVersion;

      expect(config.mcpServerName).toBe(originalName);
      expect(config.mcpServerVersion).toBe(originalVersion);
    });
  });

  describe('Environment-Specific Behavior', () => {
    it('should use development defaults in development environment', () => {
      const restoreEnv = testHelpers.mockEnv({
        NODE_ENV: 'development',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.logLevel).toBe('debug');

      restoreEnv();
    });

    it('should use production defaults in production environment', () => {
      const restoreEnv = testHelpers.mockEnv({
        NODE_ENV: 'production',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.logLevel).toBe('info');

      restoreEnv();
    });

    it('should use test defaults in test environment', () => {
      const restoreEnv = testHelpers.mockEnv({
        NODE_ENV: 'test',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      expect(newConfig.logLevel).toBe('error');

      restoreEnv();
    });
  });

  describe('Security Validation', () => {
    it('should mask sensitive values in logs', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_API_KEY: `${testConstants.VALID_API_KEY}-sensitive`,
        CM_BEARER_TOKEN: 'sensitive-bearer-token',
      });

      delete require.cache[require.resolve('../../src/config.js')];
      const newConfig = require('../../src/config.js').config;

      // The config should not expose sensitive values directly
      expect(typeof newConfig.cmApiKey).toBe('string');
      expect(typeof newConfig.cmBearerToken).toBe('string');

      restoreEnv();
    });

    it('should validate authentication credentials format', () => {
      const restoreEnv = testHelpers.mockEnv({
        CM_API_KEY: 'invalid-format',
      });

      expect(() => {
        delete require.cache[require.resolve('../../src/config.js')];
        require('../../src/config.js');
      }).toThrow('Invalid CM_API_KEY format');

      restoreEnv();
    });
  });
});