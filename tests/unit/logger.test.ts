/**
 * Unit tests for logger module
 */

import { Logger, ChildLogger, LogLevel } from '../../src/util/logger.js';
import { testHelpers } from '../utils/test-helpers.js';

describe('Logger', () => {
  let mockConsole: jest.SpyInstance;
  let logger: Logger;

  beforeEach(() => {
    // Mock console methods
    mockConsole = testHelpers.spyOnConsole('log');
    logger = new Logger();
  });

  afterEach(() => {
    testHelpers.restoreConsoleSpies();
  });

  describe('Log Level Parsing', () => {
    it('should parse error log level', () => {
      const errorLogger = new Logger();
      expect((errorLogger as any).logLevel).toBe(LogLevel.ERROR);
    });

    it('should parse warn log level', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'warn' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: WarnLogger } = require('../../src/util/logger.js');
      const warnLogger = new WarnLogger();

      expect((warnLogger as any).logLevel).toBe(LogLevel.WARN);
      restoreEnv();
    });

    it('should parse info log level', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'info' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: InfoLogger } = require('../../src/util/logger.js');
      const infoLogger = new InfoLogger();

      expect((infoLogger as any).logLevel).toBe(LogLevel.INFO);
      restoreEnv();
    });

    it('should parse debug log level', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'debug' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: DebugLogger } = require('../../src/util/logger.js');
      const debugLogger = new DebugLogger();

      expect((debugLogger as any).logLevel).toBe(LogLevel.DEBUG);
      restoreEnv();
    });

    it('should default to info level for invalid log level', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'invalid' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: DefaultLogger } = require('../../src/util/logger.js');
      const defaultLogger = new DefaultLogger();

      expect((defaultLogger as any).logLevel).toBe(LogLevel.INFO);
      restoreEnv();
    });
  });

  describe('Log Level Filtering', () => {
    it('should log error messages when error level is set', () => {
      const errorLogger = new Logger();
      const mockError = jest.spyOn(console, 'error').mockImplementation();

      errorLogger.error('Test error message');

      expect(mockError).toHaveBeenCalled();
      const logOutput = mockError.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);
      expect(parsedLog.level).toBe('ERROR');
      expect(parsedLog.message).toBe('Test error message');

      mockError.mockRestore();
    });

    it('should not log info messages when error level is set', () => {
      const errorLogger = new Logger();

      errorLogger.info('Test info message');

      expect(mockConsole).not.toHaveBeenCalled();
    });

    it('should log warn and error messages when warn level is set', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'warn' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: WarnLogger } = require('../../src/util/logger.js');
      const warnLogger = new WarnLogger();
      const mockWarn = jest.spyOn(console, 'warn').mockImplementation();
      const mockError = jest.spyOn(console, 'error').mockImplementation();

      warnLogger.warn('Test warn message');
      warnLogger.error('Test error message');

      expect(mockWarn).toHaveBeenCalled();
      expect(mockError).toHaveBeenCalled();

      mockWarn.mockRestore();
      mockError.mockRestore();
      restoreEnv();
    });
  });

  describe('Log Entry Creation', () => {
    it('should create log entry with required fields', () => {
      const mockError = jest.spyOn(console, 'error').mockImplementation();

      logger.error('Test message');

      expect(mockError).toHaveBeenCalled();
      const logOutput = mockError.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog).toHaveProperty('timestamp');
      expect(parsedLog).toHaveProperty('level', 'ERROR');
      expect(parsedLog).toHaveProperty('message', 'Test message');
      expect(parsedLog.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);

      mockError.mockRestore();
    });

    it('should include correlation ID when provided', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const correlationId = 'test-correlation-id';

      logger.info('Test message', { correlationId });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.correlationId).toBe(correlationId);

      mockInfo.mockRestore();
    });

    it('should include context when provided', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const context = { userId: '123', action: 'test' };

      logger.info('Test message', { context });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.context).toEqual(context);

      mockInfo.mockRestore();
    });

    it('should include error details when provided', () => {
      const mockError = jest.spyOn(console, 'error').mockImplementation();
      const error = new Error('Test error');
      error.stack = 'Error: Test error\n    at test';

      logger.error('Test message', { error });

      expect(mockError).toHaveBeenCalled();
      const logOutput = mockError.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.error).toHaveProperty('message', 'Test error');
      expect(parsedLog.error).toHaveProperty('stack');

      mockError.mockRestore();
    });

    it('should include metrics when provided', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const metrics = { duration: 100, attempts: 3 };

      logger.info('Test message', { metrics });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.metrics).toEqual(metrics);

      mockInfo.mockRestore();
    });
  });

  describe('PII Redaction', () => {
    it('should redact PII from messages', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.info('User john.doe@example.com logged in');

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).not.toContain('john.doe@example.com');
      expect(parsedLog.message).toContain('[REDACTED]');

      mockInfo.mockRestore();
    });

    it('should redact PII from context', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const context = {
        email: 'john.doe@example.com',
        apiKey: 'sk-1234567890',
        safeField: 'safe-value'
      };

      logger.info('Test message', { context });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.context.email).toBe('[REDACTED]');
      expect(parsedLog.context.apiKey).toBe('[REDACTED]');
      expect(parsedLog.context.safeField).toBe('safe-value');

      mockInfo.mockRestore();
    });

    it('should redact PII from nested objects', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const context = {
        user: {
          email: 'john.doe@example.com',
          profile: {
            apiKey: 'sk-1234567890',
            name: 'John Doe'
          }
        }
      };

      logger.info('Test message', { context });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.context.user.email).toBe('[REDACTED]');
      expect(parsedLog.context.user.profile.apiKey).toBe('[REDACTED]');
      expect(parsedLog.context.user.profile.name).toBe('John Doe');

      mockInfo.mockRestore();
    });
  });

  describe('Specialized Logging Methods', () => {
    it('should log API request with correct format', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logApiRequest('POST', '/clients', {
        headers: { 'Content-Type': 'application/json' },
        body: { name: 'Test Client' }
      });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('POST /clients');
      expect(parsedLog.context.method).toBe('POST');
      expect(parsedLog.context.endpoint).toBe('/clients');
      expect(parsedLog.context.headers).toBeDefined();
      expect(parsedLog.context.bodySize).toBeDefined();

      mockInfo.mockRestore();
    });

    it('should log API response with correct format', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logApiResponse('POST', '/clients', 201, {
        responseSize: 1024,
        duration: 250,
        attempts: 1
      });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('POST /clients - 201');
      expect(parsedLog.metrics.httpStatus).toBe(201);
      expect(parsedLog.metrics.responseSize).toBe(1024);
      expect(parsedLog.metrics.duration).toBe(250);
      expect(parsedLog.metrics.attempts).toBe(1);

      mockInfo.mockRestore();
    });

    it('should log API error with correct format', () => {
      const mockError = jest.spyOn(console, 'error').mockImplementation();
      const error = new Error('API request failed');

      logger.logApiError('POST', '/clients', error, {
        duration: 5000,
        attempts: 3
      });

      expect(mockError).toHaveBeenCalled();
      const logOutput = mockError.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('POST /clients - Error');
      expect(parsedLog.error.message).toBe('API request failed');
      expect(parsedLog.metrics.duration).toBe(5000);
      expect(parsedLog.metrics.attempts).toBe(3);

      mockError.mockRestore();
    });

    it('should log MCP tool execution with correct format', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logToolExecution('cm.create_client', { name: 'Test' }, { id: '123' }, {
        duration: 1000,
        success: true
      });

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('Tool: cm.create_client - Success');
      expect(parsedLog.context.toolName).toBe('cm.create_client');
      expect(parsedLog.context.inputType).toBe('object');
      expect(parsedLog.context.outputType).toBe('object');
      expect(parsedLog.metrics.duration).toBe(1000);

      mockInfo.mockRestore();
    });
  });

  describe('Child Logger', () => {
    it('should create child logger with correlation ID', () => {
      const childLogger = logger.createChild('test-correlation-id');

      expect(childLogger).toBeInstanceOf(ChildLogger);
      expect((childLogger as any).correlationId).toBe('test-correlation-id');
    });

    it('should auto-generate correlation ID if not provided', () => {
      const childLogger = logger.createChild();

      expect(childLogger).toBeInstanceOf(ChildLogger);
      expect((childLogger as any).correlationId).toMatch(/^[0-9]+-[a-z0-9]+$/);
    });

    it('should include correlation ID in child logger entries', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();
      const childLogger = logger.createChild('test-correlation-id');

      childLogger.info('Test message');

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.correlationId).toBe('test-correlation-id');

      mockInfo.mockRestore();
    });

    it('should preserve parent logger configuration', () => {
      const restoreEnv = testHelpers.mockEnv({ LOG_LEVEL: 'error' });
      delete require.cache[require.resolve('../../src/util/logger.js')];
      const { Logger: ErrorLogger } = require('../../src/util/logger.js');
      const errorLogger = new ErrorLogger();
      const childLogger = errorLogger.createChild();
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      childLogger.info('This should not be logged');

      expect(mockInfo).not.toHaveBeenCalled();

      mockInfo.mockRestore();
      restoreEnv();
    });
  });

  describe('Startup and Shutdown Logging', () => {
    it('should log startup information', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logStartup();

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('Campaign Monitor MCP server starting');
      expect(parsedLog.context).toHaveProperty('version');
      expect(parsedLog.context).toHaveProperty('logLevel');
      expect(parsedLog.context).toHaveProperty('baseUrl');
      expect(parsedLog.context).toHaveProperty('nodeVersion');
      expect(parsedLog.context).toHaveProperty('platform');

      mockInfo.mockRestore();
    });

    it('should log shutdown information', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logShutdown();

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toBe('Campaign Monitor MCP server shutting down');

      mockInfo.mockRestore();
    });

    it('should log authentication method', () => {
      const mockInfo = jest.spyOn(console, 'log').mockImplementation();

      logger.logAuthentication();

      expect(mockInfo).toHaveBeenCalled();
      const logOutput = mockInfo.mock.calls[0][0];
      const parsedLog = JSON.parse(logOutput);

      expect(parsedLog.message).toMatch(/Authentication method: (API Key|Bearer Token|None)/);

      mockInfo.mockRestore();
    });
  });
});