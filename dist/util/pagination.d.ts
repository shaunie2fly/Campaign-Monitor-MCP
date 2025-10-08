/**
 * Pagination utilities for Campaign Monitor MCP
 * Provides standardized pagination support across all API operations
 */
export interface PaginationOptions {
    page?: number;
    pagesize?: number;
    orderfield?: string;
    orderdirection?: 'asc' | 'desc';
}
export interface PaginatedResponse<T> {
    results: T[];
    pagination: {
        page: number;
        pagesize: number;
        totalItems: number;
        numberOfPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        nextPage?: number;
        previousPage?: number;
    };
}
export interface PaginationParams {
    page: number;
    pagesize: number;
    orderfield?: string;
    orderdirection?: 'asc' | 'desc';
}
/**
 * Default pagination configuration
 */
export declare const DEFAULT_PAGINATION: {
    readonly PAGE: 1;
    readonly PAGESIZE: 1000;
    readonly MAX_PAGESIZE: 1000;
    readonly MIN_PAGESIZE: 1;
};
/**
 * Validate and normalize pagination parameters
 */
export declare function validatePaginationParams(options?: PaginationOptions): PaginationParams;
/**
 * Build query string from pagination parameters
 */
export declare function buildPaginationQuery(params: PaginationParams): string;
/**
 * Create standardized paginated response
 */
export declare function createPaginatedResponse<T>(results: T[], page: number, pagesize: number, totalItems?: number): PaginatedResponse<T>;
/**
 * Extract pagination information from Campaign Monitor API response
 */
export declare function extractPaginationInfo(apiResponse: any): {
    page: number;
    numberOfPages: number;
    pageSize: number;
    totalItems?: number;
};
/**
 * Pagination iterator for processing all pages of a result set
 */
export declare class PaginatedIterator<T> {
    private currentPage;
    private totalPages;
    private pageSize;
    private fetchFunction;
    private logger;
    constructor(fetchFunction: (page: number, pageSize: number) => Promise<{
        results: T[];
        totalItems?: number;
    }>, initialPageSize?: number);
    /**
     * Get the next page of results
     */
    next(): Promise<{
        results: T[];
        done: boolean;
    }>;
    /**
     * Process all pages and aggregate results
     */
    getAll(): Promise<T[]>;
    /**
     * Reset iterator to first page
     */
    reset(): void;
    /**
     * Get current pagination state
     */
    getState(): {
        currentPage: number;
        totalPages: number;
        pageSize: number;
    };
}
/**
 * Helper function to create a paginated iterator
 */
export declare function createPaginatedIterator<T>(fetchFunction: (page: number, pageSize: number) => Promise<{
    results: T[];
    totalItems?: number;
}>, pageSize?: number): PaginatedIterator<T>;
/**
 * Process large result sets in chunks to avoid memory issues
 */
export declare function processInChunks<T, R>(iterator: PaginatedIterator<T>, chunkSize: number, processor: (chunk: T[], chunkIndex: number) => Promise<R[]>): Promise<R[]>;
/**
 * Estimate pagination performance metrics
 */
export interface PaginationMetrics {
    totalPages: number;
    estimatedTimeMs: number;
    estimatedRequestsPerSecond: number;
    recommendedPageSize: number;
}
export declare function estimatePaginationMetrics(totalItems: number, currentPageSize: number, averageResponseTimeMs?: number): PaginationMetrics;
//# sourceMappingURL=pagination.d.ts.map