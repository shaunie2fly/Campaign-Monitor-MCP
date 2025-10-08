/**
 * Response caching utilities for Campaign Monitor MCP
 * Provides intelligent caching with TTL, invalidation, and cache strategies
 */

import { createHash } from 'crypto';
import { logger } from './logger.js';

export interface CacheConfig {
  /** Default TTL for cache entries (milliseconds) */
  defaultTtlMs: number;
  /** Maximum TTL allowed */
  maxTtlMs: number;
  /** Maximum number of entries in cache */
  maxEntries: number;
  /** Cleanup interval (milliseconds) */
  cleanupIntervalMs: number;
  /** Maximum size of cached values (bytes) */
  maxEntrySizeBytes: number;
}

export interface CacheEntry<T = any> {
  /** Cached value */
  value: T;
  /** Timestamp when entry was created */
  createdAt: number;
  /** Timestamp when entry expires */
  expiresAt: number;
  /** Number of times this entry was accessed */
  accessCount: number;
  /** Last access timestamp */
  lastAccessed: number;
  /** Size of the entry in bytes */
  sizeBytes: number;
  /** Cache key */
  key: string;
  /** Optional tags for invalidation */
  tags?: string[];
  /** Cache priority (higher = less likely to be evicted) */
  priority: number;
}

export interface CacheOptions {
  /** Time-to-live in milliseconds */
  ttlMs?: number;
  /** Priority for eviction (0-10, higher = less likely to be evicted) */
  priority?: number;
  /** Tags for cache invalidation */
  tags?: string[];
  /** Skip cache if true */
  skipCache?: boolean;
}

export interface CacheStats {
  /** Total entries in cache */
  totalEntries: number;
  /** Total size of cache in bytes */
  totalSizeBytes: number;
  /** Cache hit ratio (0-1) */
  hitRatio: number;
  /** Total number of cache hits */
  totalHits: number;
  /** Total number of cache misses */
  totalMisses: number;
  /** Number of expired entries */
  expiredEntries: number;
  /** Average entry size */
  avgEntrySize: number;
  /** Oldest entry age (milliseconds) */
  oldestEntryAgeMs: number;
}

/**
 * Default cache configuration
 */
export const DEFAULT_CACHE_CONFIG: CacheConfig = {
  defaultTtlMs: 5 * 60 * 1000, // 5 minutes
  maxTtlMs: 60 * 60 * 1000, // 1 hour
  maxEntries: 1000,
  cleanupIntervalMs: 60 * 1000, // 1 minute
  maxEntrySizeBytes: 1024 * 1024, // 1MB
};

/**
 * Cache eviction strategies
 */
export enum EvictionStrategy {
  LRU = 'lru', // Least Recently Used
  LFU = 'lfu', // Least Frequently Used
  PRIORITY = 'priority', // Based on priority scores
  SIZE = 'size', // Largest entries first
}

/**
 * Generic cache manager
 */
export class CacheManager<T = any> {
  private config: CacheConfig;
  private cache = new Map<string, CacheEntry<T>>();
  private cleanupTimer?: NodeJS.Timeout;
  private stats = {
    hits: 0,
    misses: 0,
  };
  private logger = logger.createChild();

  constructor(config: CacheConfig = DEFAULT_CACHE_CONFIG) {
    this.config = config;
    this.startCleanupTimer();
  }

  /**
   * Get value from cache
   */
  get(key: string): T | undefined {
    const entry = this.cache.get(key);

    if (!entry) {
      this.stats.misses++;
      return undefined;
    }

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      this.stats.misses++;
      return undefined;
    }

    // Update access statistics
    entry.accessCount++;
    entry.lastAccessed = Date.now();
    this.stats.hits++;

    this.logger.debug('Cache hit', {
      context: {
        key,
        accessCount: entry.accessCount,
        ageMs: Date.now() - entry.createdAt,
      },
    });

    return entry.value;
  }

  /**
   * Set value in cache
   */
  set(key: string, value: T, options: CacheOptions = {}): boolean {
    const {
      ttlMs = this.config.defaultTtlMs,
      priority = 5,
      tags,
      skipCache = false,
    } = options;

    if (skipCache) {
      return false;
    }

    // Validate TTL
    const actualTtlMs = Math.min(ttlMs, this.config.maxTtlMs);
    const now = Date.now();
    const expiresAt = now + actualTtlMs;

    // Calculate entry size
    const serializedValue = JSON.stringify(value);
    const sizeBytes = Buffer.byteLength(serializedValue, 'utf8');

    // Check size limits
    if (sizeBytes > this.config.maxEntrySizeBytes) {
      this.logger.warn('Cache entry too large', {
        context: {
          key,
          sizeBytes,
          maxSizeBytes: this.config.maxEntrySizeBytes,
        },
      });
      return false;
    }

    // Create cache entry
    const entry: CacheEntry<T> = {
      value,
      createdAt: now,
      expiresAt,
      accessCount: 1,
      lastAccessed: now,
      sizeBytes,
      key,
      tags,
      priority: Math.max(0, Math.min(10, priority)),
    };

    // Evict entries if necessary
    this.ensureCapacity(sizeBytes);

    // Store entry
    this.cache.set(key, entry);

    this.logger.debug('Cache set', {
      context: {
        key,
        ttlMs: actualTtlMs,
        sizeBytes,
        priority,
        totalEntries: this.cache.size,
      },
    });

    return true;
  }

  /**
   * Delete entry from cache
   */
  delete(key: string): boolean {
    const deleted = this.cache.delete(key);
    if (deleted) {
      this.logger.debug('Cache delete', {
        context: { key },
      });
    }
    return deleted;
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    const count = this.cache.size;
    this.cache.clear();
    this.logger.info('Cache cleared', {
      context: { clearedEntries: count },
    });
  }

  /**
   * Invalidate entries by tags
   */
  invalidateByTag(tag: string): number {
    let invalidated = 0;

    for (const [key, entry] of this.cache.entries()) {
      if (entry.tags?.includes(tag)) {
        this.cache.delete(key);
        invalidated++;
      }
    }

    if (invalidated > 0) {
      this.logger.info('Cache invalidated by tag', {
        context: {
          tag,
          invalidatedEntries: invalidated,
        },
      });
    }

    return invalidated;
  }

  /**
   * Invalidate entries by key pattern
   */
  invalidateByPattern(pattern: RegExp): number {
    let invalidated = 0;

    for (const [key, entry] of this.cache.entries()) {
      if (pattern.test(key)) {
        this.cache.delete(key);
        invalidated++;
      }
    }

    if (invalidated > 0) {
      this.logger.info('Cache invalidated by pattern', {
        context: {
          pattern: pattern.toString(),
          invalidatedEntries: invalidated,
        },
      });
    }

    return invalidated;
  }

  /**
   * Check if key exists and is not expired
   */
  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) {
      return false;
    }

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Get cache entry metadata
   */
  getEntry(key: string): CacheEntry<T> | undefined {
    const entry = this.cache.get(key);
    if (entry && Date.now() <= entry.expiresAt) {
      return { ...entry };
    }
    return undefined;
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheStats {
    const now = Date.now();
    let totalSize = 0;
    let expiredCount = 0;
    let oldestAge = 0;

    for (const entry of this.cache.values()) {
      totalSize += entry.sizeBytes;

      if (now > entry.expiresAt) {
        expiredCount++;
      }

      const age = now - entry.createdAt;
      if (age > oldestAge) {
        oldestAge = age;
      }
    }

    const totalRequests = this.stats.hits + this.stats.misses;
    const hitRatio = totalRequests > 0 ? this.stats.hits / totalRequests : 0;

    return {
      totalEntries: this.cache.size,
      totalSizeBytes: totalSize,
      hitRatio,
      totalHits: this.stats.hits,
      totalMisses: this.stats.misses,
      expiredEntries: expiredCount,
      avgEntrySize: this.cache.size > 0 ? totalSize / this.cache.size : 0,
      oldestEntryAgeMs: oldestAge,
    };
  }

  /**
   * Ensure cache has capacity for new entry
   */
  private ensureCapacity(requiredSize: number): void {
    // Check if we're over the entry limit
    while (this.cache.size >= this.config.maxEntries) {
      this.evictEntries(EvictionStrategy.LRU, 1);
    }

    // Check if we're over the size limit (approximate)
    const currentSize = Array.from(this.cache.values())
      .reduce((sum, entry) => sum + entry.sizeBytes, 0);

    const maxSizeBytes = this.config.maxEntries * this.config.maxEntrySizeBytes / 2; // Use half of theoretical max

    if (currentSize + requiredSize > maxSizeBytes) {
      // Evict entries to make room
      const entriesToEvict = Math.ceil((currentSize + requiredSize - maxSizeBytes) /
        (currentSize / this.cache.size));

      this.evictEntries(EvictionStrategy.SIZE, entriesToEvict);
    }
  }

  /**
   * Evict entries using specified strategy
   */
  private evictEntries(strategy: EvictionStrategy, count: number): void {
    if (count <= 0 || this.cache.size === 0) {
      return;
    }

    const entries = Array.from(this.cache.entries());

    // Sort entries based on strategy
    switch (strategy) {
      case EvictionStrategy.LRU:
        entries.sort(([, a], [, b]) => a.lastAccessed - b.lastAccessed);
        break;
      case EvictionStrategy.LFU:
        entries.sort(([, a], [, b]) => a.accessCount - b.accessCount);
        break;
      case EvictionStrategy.PRIORITY:
        entries.sort(([, a], [, b]) => a.priority - b.priority);
        break;
      case EvictionStrategy.SIZE:
        entries.sort(([, a], [, b]) => b.sizeBytes - a.sizeBytes);
        break;
    }

    // Evict the specified number of entries
    const toEvict = entries.slice(0, Math.min(count, entries.length));
    let evictedSize = 0;

    for (const [key] of toEvict) {
      const entry = this.cache.get(key);
      if (entry) {
        evictedSize += entry.sizeBytes;
        this.cache.delete(key);
      }
    }

    this.logger.debug('Cache eviction', {
      context: {
        strategy,
        evictedCount: toEvict.length,
        evictedSizeBytes: evictedSize,
        remainingEntries: this.cache.size,
      },
    });
  }

  /**
   * Clean up expired entries
   */
  private cleanupExpiredEntries(): void {
    const now = Date.now();
    const expiredKeys: string[] = [];

    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        expiredKeys.push(key);
      }
    }

    for (const key of expiredKeys) {
      this.cache.delete(key);
    }

    if (expiredKeys.length > 0) {
      this.logger.debug('Cleaned up expired cache entries', {
        context: {
          expiredCount: expiredKeys.length,
          remainingCount: this.cache.size,
        },
      });
    }
  }

  /**
   * Start cleanup timer
   */
  private startCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
    }

    this.cleanupTimer = setInterval(() => {
      this.cleanupExpiredEntries();
    }, this.config.cleanupIntervalMs);
  }

  /**
   * Stop cleanup timer
   */
  stopCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = undefined;
    }
  }

  /**
   * Destroy cache and clean up resources
   */
  destroy(): void {
    this.stopCleanupTimer();
    this.cache.clear();
  }
}

/**
 * Cache key generator utilities
 */
export class CacheKeyGenerator {
  /**
   * Generate cache key for API calls
   */
  static forApiCall(
    method: string,
    endpoint: string,
    params?: Record<string, any>
  ): string {
    const normalizedParams = this.normalizeParams(params || {});
    const keyData = JSON.stringify({ method, endpoint, params: normalizedParams });
    const hash = createHash('sha256').update(keyData).digest('hex');
    return `api:${method}:${endpoint}:${hash}`;
  }

  /**
   * Generate cache key for client data
   */
  static forClientData(
    clientId: string,
    dataType: string,
    params?: Record<string, any>
  ): string {
    const normalizedParams = this.normalizeParams(params || {});
    const keyData = JSON.stringify({ clientId, dataType, params: normalizedParams });
    const hash = createHash('sha256').update(keyData).digest('hex');
    return `client:${clientId}:${dataType}:${hash}`;
  }

  /**
   * Generate cache key for campaign data
   */
  static forCampaignData(
    campaignId: string,
    dataType: string,
    params?: Record<string, any>
  ): string {
    const normalizedParams = this.normalizeParams(params || {});
    const keyData = JSON.stringify({ campaignId, dataType, params: normalizedParams });
    const hash = createHash('sha256').update(keyData).digest('hex');
    return `campaign:${campaignId}:${dataType}:${hash}`;
  }

  /**
   * Normalize parameters for consistent key generation
   */
  private static normalizeParams(params: Record<string, any>): Record<string, any> {
    const normalized: Record<string, any> = {};

    for (const [key, value] of Object.entries(params).sort()) {
      if (value === null || value === undefined) {
        continue;
      }

      if (Array.isArray(value)) {
        normalized[key] = value.slice().sort();
      } else if (typeof value === 'object' && value.constructor === Object) {
        normalized[key] = this.normalizeParams(value);
      } else {
        normalized[key] = value;
      }
    }

    return normalized;
  }
}

/**
 * Specialized cache instances for different data types
 */
export const cacheInstances = {
  // Client data cache (longer TTL)
  clientData: new CacheManager({
    ...DEFAULT_CACHE_CONFIG,
    defaultTtlMs: 15 * 60 * 1000, // 15 minutes
    maxEntries: 500,
  }),

  // Campaign data cache (medium TTL)
  campaignData: new CacheManager({
    ...DEFAULT_CACHE_CONFIG,
    defaultTtlMs: 5 * 60 * 1000, // 5 minutes
    maxEntries: 1000,
  }),

  // API response cache (short TTL)
  apiResponse: new CacheManager({
    ...DEFAULT_CACHE_CONFIG,
    defaultTtlMs: 2 * 60 * 1000, // 2 minutes
    maxEntries: 2000,
  }),

  // Statistics cache (very short TTL)
  statistics: new CacheManager({
    ...DEFAULT_CACHE_CONFIG,
    defaultTtlMs: 30 * 1000, // 30 seconds
    maxEntries: 100,
  }),
} as const;

/**
 * Cache helper utilities
 */
export class CacheHelper {
  /**
   * Execute function with caching
   */
  static async withCache<T>(
    key: string,
    cache: CacheManager<T>,
    fn: () => Promise<T>,
    options?: CacheOptions
  ): Promise<T> {
    // Try to get from cache first
    const cached = cache.get(key);
    if (cached !== undefined) {
      return cached;
    }

    // Execute function
    const result = await fn();

    // Cache the result
    cache.set(key, result, options);

    return result;
  }

  /**
   * Get cache statistics for all cache instances
   */
  static getAllStats(): Record<keyof typeof cacheInstances, CacheStats> {
    const stats: any = {};

    for (const [name, cache] of Object.entries(cacheInstances)) {
      stats[name] = cache.getStats();
    }

    return stats;
  }

  /**
   * Clear all cache instances
   */
  static clearAll(): void {
    for (const cache of Object.values(cacheInstances)) {
      cache.clear();
    }
  }

  /**
   * Invalidate across all caches by pattern
   */
  static invalidateByPattern(pattern: RegExp): number {
    let totalInvalidated = 0;

    for (const cache of Object.values(cacheInstances)) {
      totalInvalidated += cache.invalidateByPattern(pattern);
    }

    return totalInvalidated;
  }

  /**
   * Invalidate client-related cache entries
   */
  static invalidateClientCache(clientId: string): number {
    const pattern = new RegExp(`client:${clientId}:`, 'i');
    return this.invalidateByPattern(pattern);
  }

  /**
   * Invalidate campaign-related cache entries
   */
  static invalidateCampaignCache(campaignId: string): number {
    const pattern = new RegExp(`campaign:${campaignId}:`, 'i');
    return this.invalidateByPattern(pattern);
  }
}