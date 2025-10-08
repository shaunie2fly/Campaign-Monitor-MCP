/**
 * Jest test setup file
 * Configures global test environment and utilities
 */

import { config } from 'dotenv';

// Load test environment variables
config({ path: '.env.test' });

// Global test timeout
jest.setTimeout(30000);

// Mock console methods to reduce noise in tests
const originalConsole = global.console;

beforeEach(() => {
  global.console = {
    ...originalConsole,
    // Keep error and warn for debugging
    log: jest.fn(),
    info: jest.fn(),
    debug: jest.fn(),
    error: originalConsole.error,
    warn: originalConsole.warn,
  };
});

afterEach(() => {
  global.console = originalConsole;
  // Clear all mocks
  jest.clearAllMocks();
});

// Global test utilities
declare global {
  namespace jest {
    interface Matchers<R> {
      toBeValidCampaignMonitorResponse(): R;
      toBeValidEmail(): R;
      toBeValidDate(): R;
      toBeValidTimestamp(): R;
      toBeValidUUID(): R;
      toBeWithinRange(min: number, max: number): R;
      toBeRecent(seconds?: number): R;
    }
  }
}

// Custom matchers
expect.extend({
  toBeValidCampaignMonitorResponse(received) {
    const pass = received &&
             typeof received === 'object' &&
             (received.Results !== undefined || received.CampaignID !== undefined || received.ClientID !== undefined);

    if (pass) {
      return {
        message: () => `expected ${received} not to be a valid Campaign Monitor response`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a valid Campaign Monitor response`,
        pass: false,
      };
    }
  },

  toBeValidEmail(received) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const pass = typeof received === 'string' && emailRegex.test(received);

    if (pass) {
      return {
        message: () => `expected ${received} not to be a valid email address`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a valid email address`,
        pass: false,
      };
    }
  },

  toBeValidDate(received) {
    const date = new Date(received);
    const pass = !isNaN(date.getTime());

    if (pass) {
      return {
        message: () => `expected ${received} not to be a valid date`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a valid date`,
        pass: false,
      };
    }
  },

  toBeValidTimestamp(received) {
    const pass = typeof received === 'number' &&
                 received > 0 &&
                 received <= Date.now() + 86400000; // Allow for future timestamps within 24 hours

    if (pass) {
      return {
        message: () => `expected ${received} not to be a valid timestamp`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a valid timestamp`,
        pass: false,
      };
    }
  },

  toBeValidUUID(received) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    const pass = typeof received === 'string' && uuidRegex.test(received);

    if (pass) {
      return {
        message: () => `expected ${received} not to be a valid UUID`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be a valid UUID`,
        pass: false,
      };
    }
  },

  toBeWithinRange(received: number, min: number, max: number) {
    const pass = typeof received === 'number' && received >= min && received <= max;

    if (pass) {
      return {
        message: () => `expected ${received} not to be within range ${min}-${max}`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be within range ${min}-${max}`,
        pass: false,
      };
    }
  },

  toBeRecent(received: number, seconds: number = 60) {
    const now = Date.now();
    const pass = typeof received === 'number' &&
                 received <= now &&
                 received >= now - (seconds * 1000);

    if (pass) {
      return {
        message: () => `expected ${received} not to be recent (within ${seconds} seconds)`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to be recent (within ${seconds} seconds)`,
        pass: false,
      };
    }
  },
});

// Global error handler for unhandled promise rejections in tests
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.LOG_LEVEL = 'error'; // Reduce log noise in tests