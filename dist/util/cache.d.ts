/**
 * Response caching utilities for Campaign Monitor MCP
 * Provides intelligent caching with TTL, invalidation, and cache strategies
 */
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
export declare const DEFAULT_CACHE_CONFIG: CacheConfig;
/**
 * Cache eviction strategies
 */
export declare enum EvictionStrategy {
    LRU = "lru",// Least Recently Used
    LFU = "lfu",// Least Frequently Used
    PRIORITY = "priority",// Based on priority scores
    SIZE = "size"
}
/**
 * Generic cache manager
 */
export declare class CacheManager<T = any> {
    private config;
    private cache;
    private cleanupTimer?;
    private stats;
    private logger;
    constructor(config?: CacheConfig);
    /**
     * Get value from cache
     */
    get(key: string): T | undefined;
    /**
     * Set value in cache
     */
    set(key: string, value: T, options?: CacheOptions): boolean;
    /**
     * Delete entry from cache
     */
    delete(key: string): boolean;
    /**
     * Clear all cache entries
     */
    clear(): void;
    /**
     * Invalidate entries by tags
     */
    invalidateByTag(tag: string): number;
    /**
     * Invalidate entries by key pattern
     */
    invalidateByPattern(pattern: RegExp): number;
    /**
     * Check if key exists and is not expired
     */
    has(key: string): boolean;
    /**
     * Get cache entry metadata
     */
    getEntry(key: string): CacheEntry<T> | undefined;
    /**
     * Get cache statistics
     */
    getStats(): CacheStats;
    /**
     * Ensure cache has capacity for new entry
     */
    private ensureCapacity;
    /**
     * Evict entries using specified strategy
     */
    private evictEntries;
    /**
     * Clean up expired entries
     */
    private cleanupExpiredEntries;
    /**
     * Start cleanup timer
     */
    private startCleanupTimer;
    /**
     * Stop cleanup timer
     */
    stopCleanupTimer(): void;
    /**
     * Destroy cache and clean up resources
     */
    destroy(): void;
}
/**
 * Cache key generator utilities
 */
export declare class CacheKeyGenerator {
    /**
     * Generate cache key for API calls
     */
    static forApiCall(method: string, endpoint: string, params?: Record<string, any>): string;
    /**
     * Generate cache key for client data
     */
    static forClientData(clientId: string, dataType: string, params?: Record<string, any>): string;
    /**
     * Generate cache key for campaign data
     */
    static forCampaignData(campaignId: string, dataType: string, params?: Record<string, any>): string;
    /**
     * Normalize parameters for consistent key generation
     */
    private static normalizeParams;
}
/**
 * Specialized cache instances for different data types
 */
export declare const cacheInstances: {
    readonly clientData: CacheManager<any>;
    readonly campaignData: CacheManager<any>;
    readonly apiResponse: CacheManager<any>;
    readonly statistics: CacheManager<any>;
};
/**
 * Cache helper utilities
 */
export declare class CacheHelper {
    /**
     * Execute function with caching
     */
    static withCache<T>(key: string, cache: CacheManager<T>, fn: () => Promise<T>, options?: CacheOptions): Promise<T>;
    /**
     * Get cache statistics for all cache instances
     */
    static getAllStats(): Record<keyof typeof cacheInstances, CacheStats>;
    /**
     * Clear all cache instances
     */
    static clearAll(): void;
    /**
     * Invalidate across all caches by pattern
     */
    static invalidateByPattern(pattern: RegExp): number;
    /**
     * Invalidate client-related cache entries
     */
    static invalidateClientCache(clientId: string): number;
    /**
     * Invalidate campaign-related cache entries
     */
    static invalidateCampaignCache(campaignId: string): number;
}
//# sourceMappingURL=cache.d.ts.map