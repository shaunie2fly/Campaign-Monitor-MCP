/**
 * Advanced error recovery utilities for Campaign Monitor MCP
 * Provides intelligent error handling, retry strategies, and circuit breaker patterns
 */

import { logger } from './logger.js';

export interface ErrorRecoveryConfig {
  /** Maximum number of retry attempts */
  maxRetries: number;
  /** Base delay for exponential backoff (milliseconds) */
  baseDelayMs: number;
  /** Maximum delay for exponential backoff (milliseconds) */
  maxDelayMs: number;
  /** Jitter factor for backoff (0-1) */
  jitterFactor: number;
  /** Circuit breaker failure threshold */
  circuitBreakerThreshold: number;
  /** Circuit breaker timeout (milliseconds) */
  circuitBreakerTimeoutMs: number;
  /** Enable retry for specific error codes */
  retryableErrorCodes: Set<string>;
  /** Enable retry for specific HTTP status codes */
  retryableStatusCodes: Set<number>;
  /** Custom retry condition function */
  customRetryCondition?: (error: Error, attempt: number) => boolean;
}

export interface RetryOptions {
  /** Override max retries */
  maxRetries?: number;
  /** Override base delay */
  baseDelayMs?: number;
  /** Override max delay */
  maxDelayMs?: number;
  /** Override jitter factor */
  jitterFactor?: number;
  /** Custom retry condition */
  retryCondition?: (error: Error, attempt: number) => boolean;
  /** On retry callback */
  onRetry?: (error: Error, attempt: number, delayMs: number) => void;
  /** Operation context for logging */
  context?: Record<string, any>;
}

export interface CircuitBreakerState {
  /** Current state */
  state: 'closed' | 'open' | 'half_open';
  /** Number of consecutive failures */
  failureCount: number;
  /** Timestamp when circuit opened */
  openedAt?: number;
  /** Last failure timestamp */
  lastFailureAt?: number;
  /** Next retry timestamp */
  nextRetryAt?: number;
}

export interface ErrorRecoveryResult {
  /** Whether operation succeeded */
  success: boolean;
  /** Result if successful */
  result?: any;
  /** Error if failed */
  error?: Error;
  /** Number of attempts made */
  attempts: number;
  /** Total time spent (milliseconds) */
  totalTimeMs: number;
  /** Recovery strategy used */
  strategy: string;
  /** Circuit breaker state */
  circuitBreakerState: CircuitBreakerState;
}

/**
 * Campaign Monitor specific error codes that should be retried
 */
export const RETRYABLE_ERROR_CODES = new Set([
  // Rate limiting
  '120',
  '121',
  // Temporary failures
  '200',
  '201',
  '202',
  // Timeout errors
  '1000',
  '1001',
  // Network errors
  '1100',
  '1101',
  '1102',
]);

/**
 * HTTP status codes that should be retried
 */
export const RETRYABLE_STATUS_CODES = new Set([
  408, // Request Timeout
  429, // Too Many Requests
  500, // Internal Server Error
  502, // Bad Gateway
  503, // Service Unavailable
  504, // Gateway Timeout
  507, // Insufficient Storage
  509, // Bandwidth Limit Exceeded
  520, // Unknown Error
  521, // Web Server Is Down
  522, // Connection Timed Out
  523, // Origin Is Unreachable
  524, // A Timeout Occurred
]);

/**
 * Default error recovery configuration
 */
export const DEFAULT_ERROR_RECOVERY_CONFIG: ErrorRecoveryConfig = {
  maxRetries: 3,
  baseDelayMs: 1000,
  maxDelayMs: 30000,
  jitterFactor: 0.1,
  circuitBreakerThreshold: 5,
  circuitBreakerTimeoutMs: 60000, // 1 minute
  retryableErrorCodes: RETRYABLE_ERROR_CODES,
  retryableStatusCodes: RETRYABLE_STATUS_CODES,
};

/**
 * Circuit breaker implementation
 */
export class CircuitBreaker {
  private config: ErrorRecoveryConfig;
  private state: CircuitBreakerState;
  private logger = logger.createChild();

  constructor(config: ErrorRecoveryConfig) {
    this.config = config;
    this.state = {
      state: 'closed',
      failureCount: 0,
    };
  }

  /**
   * Execute operation with circuit breaker protection
   */
  async execute<T>(fn: () => Promise<T>, context?: Record<string, any>): Promise<T> {
    // Check if circuit is open
    if (this.state.state === 'open') {
      const now = Date.now();
      if (this.state.nextRetryAt && now < this.state.nextRetryAt) {
        throw new Error(`Circuit breaker is open. Next retry at ${new Date(this.state.nextRetryAt).toISOString()}`);
      } else {
        // Transition to half-open
        this.state.state = 'half_open';
        this.logger.info('Circuit breaker transitioning to half-open', {
          context: {
            ...context,
            openDuration: now - (this.state.openedAt || 0),
          },
        });
      }
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure(error as Error, context);
      throw error;
    }
  }

  /**
   * Handle successful operation
   */
  private onSuccess(): void {
    const previousState = this.state.state;

    // Reset failure count and close circuit
    this.state.failureCount = 0;
    this.state.state = 'closed';
    this.state.lastFailureAt = undefined;
    this.state.nextRetryAt = undefined;

    if (previousState !== 'closed') {
      this.logger.info('Circuit breaker closed after successful operation', {
        context: { previousState },
      });
    }
  }

  /**
   * Handle failed operation
   */
  private onFailure(error: Error, context?: Record<string, any>): void {
    const now = Date.now();
    this.state.failureCount++;
    this.state.lastFailureAt = now;

    this.logger.error('Circuit breaker recorded failure', {
      error,
      context: {
        ...context,
        failureCount: this.state.failureCount,
        threshold: this.config.circuitBreakerThreshold,
      },
    });

    // Check if we should open the circuit
    if (this.state.failureCount >= this.config.circuitBreakerThreshold) {
      this.state.state = 'open';
      this.state.openedAt = now;
      this.state.nextRetryAt = now + this.config.circuitBreakerTimeoutMs;

      this.logger.warn('Circuit breaker opened', {
        context: {
          ...context,
          failureCount: this.state.failureCount,
          threshold: this.config.circuitBreakerThreshold,
          timeoutMs: this.config.circuitBreakerTimeoutMs,
          nextRetryAt: new Date(this.state.nextRetryAt).toISOString(),
        },
      });
    }
  }

  /**
   * Get current circuit breaker state
   */
  getState(): CircuitBreakerState {
    return { ...this.state };
  }

  /**
   * Reset circuit breaker to closed state
   */
  reset(): void {
    const previousState = this.state.state;
    this.state = {
      state: 'closed',
      failureCount: 0,
    };

    if (previousState !== 'closed') {
      this.logger.info('Circuit breaker manually reset', {
        context: { previousState },
      });
    }
  }

  /**
   * Check if circuit is closed (allowing operations)
   */
  isClosed(): boolean {
    return this.state.state === 'closed';
  }

  /**
   * Check if circuit is open (blocking operations)
   */
  isOpen(): boolean {
    return this.state.state === 'open';
  }

  /**
   * Check if circuit is half-open (testing operations)
   */
  isHalfOpen(): boolean {
    return this.state.state === 'half_open';
  }
}

/**
 * Retry strategy implementation
 */
export class RetryStrategy {
  private config: ErrorRecoveryConfig;
  private logger = logger.createChild();

  constructor(config: ErrorRecoveryConfig) {
    this.config = config;
  }

  /**
   * Execute operation with retry logic
   */
  async executeWithRetry<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    const {
      maxRetries = this.config.maxRetries,
      baseDelayMs = this.config.baseDelayMs,
      maxDelayMs = this.config.maxDelayMs,
      jitterFactor = this.config.jitterFactor,
      retryCondition,
      onRetry,
      context = {},
    } = options;

    let lastError: Error;
    let attempt = 0;

    while (attempt <= maxRetries) {
      attempt++;

      try {
        const result = await fn();

        if (attempt > 1) {
          this.logger.info('Operation succeeded after retries', {
            context: {
              ...context,
              attempt,
              maxRetries,
            },
          });
        }

        return result;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        // Check if we should retry
        if (attempt > maxRetries || !this.shouldRetry(lastError, attempt, retryCondition)) {
          this.logger.error('Operation failed after retries', {
            error: lastError,
            context: {
              ...context,
              attempt,
              maxRetries,
              willRetry: false,
            },
          });
          throw lastError;
        }

        // Calculate delay
        const delayMs = this.calculateDelay(attempt - 1, baseDelayMs, maxDelayMs, jitterFactor);

        // Log retry
        this.logger.warn('Retrying operation after error', {
          context: {
            error: lastError,
            ...context,
            attempt,
            maxRetries,
            delayMs,
            nextAttemptIn: `${delayMs}ms`,
          },
        });

        // Call retry callback if provided
        if (onRetry) {
          onRetry(lastError, attempt, delayMs);
        }

        // Wait before retry
        await this.delay(delayMs);
      }
    }

    // This should never be reached, but just in case
    throw lastError!;
  }

  /**
   * Check if error should be retried
   */
  public shouldRetry(
    error: Error,
    attempt: number,
    customCondition?: (error: Error, attempt: number) => boolean
  ): boolean {
    // Use custom condition if provided
    if (customCondition) {
      return customCondition(error, attempt);
    }

    // Use built-in retry condition
    if (this.config.customRetryCondition) {
      return this.config.customRetryCondition(error, attempt);
    }

    // Check error code
    const errorCode = (error as any).code;
    if (errorCode && this.config.retryableErrorCodes.has(String(errorCode))) {
      return true;
    }

    // Check HTTP status code
    const statusCode = (error as any).status || (error as any).statusCode;
    if (statusCode && this.config.retryableStatusCodes.has(statusCode)) {
      return true;
    }

    // Check for network-related errors
    const errorMessage = error.message.toLowerCase();
    const networkErrorPatterns = [
      'timeout',
      'network',
      'connection',
      'fetch',
      'socket',
      'dns',
      'enotfound',
      'econnrefused',
      'econnreset',
      'etimedout',
    ];

    if (networkErrorPatterns.some(pattern => errorMessage.includes(pattern))) {
      return true;
    }

    return false;
  }

  /**
   * Calculate delay with exponential backoff and jitter
   */
  private calculateDelay(
    attempt: number,
    baseDelayMs: number,
    maxDelayMs: number,
    jitterFactor: number
  ): number {
    // Exponential backoff
    const exponentialDelay = baseDelayMs * Math.pow(2, attempt);

    // Cap at maximum delay
    const cappedDelay = Math.min(exponentialDelay, maxDelayMs);

    // Add jitter to prevent thundering herd
    const jitter = cappedDelay * jitterFactor * Math.random();
    const finalDelay = cappedDelay + jitter;

    return Math.floor(finalDelay);
  }

  /**
   * Delay execution
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

/**
 * Advanced error recovery manager
 */
export class ErrorRecoveryManager {
  private config: ErrorRecoveryConfig;
  private circuitBreakers = new Map<string, CircuitBreaker>();
  private retryStrategy: RetryStrategy;
  private logger = logger.createChild();

  constructor(config: ErrorRecoveryConfig = DEFAULT_ERROR_RECOVERY_CONFIG) {
    this.config = config;
    this.retryStrategy = new RetryStrategy(config);
  }

  /**
   * Execute operation with full error recovery
   */
  async execute<T>(
    operationName: string,
    fn: () => Promise<T>,
    options: RetryOptions & {
      enableCircuitBreaker?: boolean;
      circuitBreakerKey?: string;
    } = {}
  ): Promise<ErrorRecoveryResult> {
    const startTime = Date.now();
    const {
      enableCircuitBreaker = true,
      circuitBreakerKey = operationName,
      context = {},
      ...retryOptions
    } = options;

    const circuitBreaker = this.getCircuitBreaker(circuitBreakerKey);

    try {
      let result: T;
      let attempts = 0;

      if (enableCircuitBreaker) {
        // Execute with circuit breaker and retry
        result = await circuitBreaker.execute(
          () => this.retryStrategy.executeWithRetry(fn, {
            ...retryOptions,
            context: { ...context, operationName },
          }),
          { ...context, operationName }
        );
        attempts = retryOptions.maxRetries ? retryOptions.maxRetries + 1 : this.config.maxRetries + 1;
      } else {
        // Execute with retry only
        result = await this.retryStrategy.executeWithRetry(fn, {
          ...retryOptions,
          context: { ...context, operationName },
        });
        attempts = retryOptions.maxRetries ? retryOptions.maxRetries + 1 : this.config.maxRetries + 1;
      }

      const totalTimeMs = Date.now() - startTime;

      return {
        success: true,
        result,
        attempts,
        totalTimeMs,
        strategy: enableCircuitBreaker ? 'circuit_breaker_retry' : 'retry',
        circuitBreakerState: circuitBreaker.getState(),
      };

    } catch (error) {
      const totalTimeMs = Date.now() - startTime;
      const errorObj = error instanceof Error ? error : new Error(String(error));

      return {
        success: false,
        error: errorObj,
        attempts: retryOptions.maxRetries ? retryOptions.maxRetries + 1 : this.config.maxRetries + 1,
        totalTimeMs,
        strategy: enableCircuitBreaker ? 'circuit_breaker_retry' : 'retry',
        circuitBreakerState: circuitBreaker.getState(),
      };
    }
  }

  /**
   * Get or create circuit breaker for key
   */
  private getCircuitBreaker(key: string): CircuitBreaker {
    if (!this.circuitBreakers.has(key)) {
      this.circuitBreakers.set(key, new CircuitBreaker(this.config));
    }
    return this.circuitBreakers.get(key)!;
  }

  /**
   * Get circuit breaker state
   */
  getCircuitBreakerState(key: string): CircuitBreakerState | undefined {
    const circuitBreaker = this.circuitBreakers.get(key);
    return circuitBreaker?.getState();
  }

  /**
   * Get all circuit breaker states
   */
  getAllCircuitBreakerStates(): Record<string, CircuitBreakerState> {
    const states: Record<string, CircuitBreakerState> = {};
    for (const [key, circuitBreaker] of this.circuitBreakers.entries()) {
      states[key] = circuitBreaker.getState();
    }
    return states;
  }

  /**
   * Reset specific circuit breaker
   */
  resetCircuitBreaker(key: string): boolean {
    const circuitBreaker = this.circuitBreakers.get(key);
    if (circuitBreaker) {
      circuitBreaker.reset();
      this.logger.info('Circuit breaker reset', {
        context: { key },
      });
      return true;
    }
    return false;
  }

  /**
   * Reset all circuit breakers
   */
  resetAllCircuitBreakers(): void {
    for (const [key, circuitBreaker] of this.circuitBreakers.entries()) {
      circuitBreaker.reset();
    }
    this.logger.info('All circuit breakers reset', {
      context: { count: this.circuitBreakers.size },
    });
  }

  /**
   * Get recovery statistics
   */
  getStats(): {
    circuitBreakers: Record<string, CircuitBreakerState>;
    config: ErrorRecoveryConfig;
  } {
    return {
      circuitBreakers: this.getAllCircuitBreakerStates(),
      config: { ...this.config },
    };
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<ErrorRecoveryConfig>): void {
    this.config = { ...this.config, ...newConfig };
    this.retryStrategy = new RetryStrategy(this.config);

    // Recreate existing circuit breakers with new config
    for (const [key] of this.circuitBreakers.entries()) {
      this.circuitBreakers.set(key, new CircuitBreaker(this.config));
    }

    this.logger.info('Error recovery configuration updated', {
      context: {
        updatedFields: Object.keys(newConfig),
        newConfig: this.config,
      },
    });
  }
}

/**
 * Global error recovery manager instance
 */
export const errorRecoveryManager = new ErrorRecoveryManager();

/**
 * Error recovery helper utilities
 */
export class ErrorRecoveryHelper {
  /**
   * Execute operation with default error recovery
   */
  static async execute<T>(
    operationName: string,
    fn: () => Promise<T>,
    options?: RetryOptions & {
      enableCircuitBreaker?: boolean;
      circuitBreakerKey?: string;
    }
  ): Promise<T> {
    const result = await errorRecoveryManager.execute(operationName, fn, options);

    if (!result.success) {
      throw result.error!;
    }

    return result.result!;
  }

  /**
   * Execute with custom configuration
   */
  static async executeWithConfig<T>(
    operationName: string,
    fn: () => Promise<T>,
    config: Partial<ErrorRecoveryConfig>,
    options?: RetryOptions & {
      enableCircuitBreaker?: boolean;
      circuitBreakerKey?: string;
    }
  ): Promise<T> {
    // Create temporary manager with custom config
    const tempManager = new ErrorRecoveryManager({
      ...DEFAULT_ERROR_RECOVERY_CONFIG,
      ...config,
    });

    const result = await tempManager.execute(operationName, fn, options);

    if (!result.success) {
      throw result.error!;
    }

    return result.result!;
  }

  /**
   * Check if error is retryable
   */
  static isRetryableError(error: Error): boolean {
    const retryStrategy = new RetryStrategy(DEFAULT_ERROR_RECOVERY_CONFIG);
    return retryStrategy.shouldRetry(error, 1);
  }

  /**
   * Calculate retry delay
   */
  static calculateRetryDelay(
    attempt: number,
    baseDelayMs: number = DEFAULT_ERROR_RECOVERY_CONFIG.baseDelayMs,
    maxDelayMs: number = DEFAULT_ERROR_RECOVERY_CONFIG.maxDelayMs,
    jitterFactor: number = DEFAULT_ERROR_RECOVERY_CONFIG.jitterFactor
  ): number {
    const retryStrategy = new RetryStrategy(DEFAULT_ERROR_RECOVERY_CONFIG);
    return retryStrategy['calculateDelay'](attempt, baseDelayMs, maxDelayMs, jitterFactor);
  }

  /**
   * Get error recovery statistics
   */
  static getStats(): ReturnType<ErrorRecoveryManager['getStats']> {
    return errorRecoveryManager.getStats();
  }

  /**
   * Create circuit breaker key for API operations
   */
  static createCircuitBreakerKey(
    method: string,
    endpoint: string,
    clientId?: string
  ): string {
    const parts = [method.toLowerCase(), endpoint];
    if (clientId) {
      parts.push(clientId);
    }
    return parts.join(':');
  }

  /**
   * Create circuit breaker key for client operations
   */
  static createClientCircuitBreakerKey(
    clientId: string,
    operation: string
  ): string {
    return `client:${clientId}:${operation}`;
  }

  /**
   * Create circuit breaker key for campaign operations
   */
  static createCampaignCircuitBreakerKey(
    campaignId: string,
    operation: string
  ): string {
    return `campaign:${campaignId}:${operation}`;
  }
}