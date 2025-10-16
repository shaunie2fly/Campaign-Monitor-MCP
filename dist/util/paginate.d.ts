/**
 * Pagination utilities for Campaign Monitor API
 * Provides helpers for handling large datasets with efficient pagination
 */
export interface PaginationParams {
    page?: number;
    pagesize?: number;
    orderfield?: string;
    orderdirection?: 'asc' | 'desc';
}
export interface PaginatedResponse<T> {
    page: number;
    pagesize: number;
    totalItems: number;
    numberOfPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    nextPage?: number;
    previousPage?: number;
    items: T[];
}
export interface PaginationOptions {
    defaultPageSize?: number;
    maxPageSize?: number;
}
/**
 * Validate and normalize pagination parameters
 */
export declare function validatePaginationParams(params?: PaginationParams, options?: PaginationOptions): Required<PaginationParams>;
/**
 * Build standardized paginated response
 */
export declare function buildPaginatedResponse<T>(items: T[], page: number, pagesize: number, totalItems: number | undefined, options?: {
    orderfield?: string;
    orderdirection?: 'asc' | 'desc';
}): PaginatedResponse<T>;
/**
 * Process Campaign Monitor API response to standardized format
 */
export declare function processCampaignMonitorResponse<T>(response: {
    Results?: T[];
    NumberOfPages?: number;
    PageNumber?: number;
    PageSize?: number;
    TotalNumberOfRecords?: number;
    RecordsOnThisPage?: number;
}, currentPage: number, requestedPageSize: number): PaginatedResponse<T>;
/**
 * Create pagination iterator for fetching all pages
 */
export declare function paginateAll<T>(fetchPage: (page: number, pageSize: number) => Promise<PaginatedResponse<T>>, options?: {
    maxPages?: number;
    pageSize?: number;
}): AsyncGenerator<T[], void, unknown>;
/**
 * Calculate optimal page size based on typical response sizes
 */
export declare function calculateOptimalPageSize(averageItemSize: number, maxResponseSize?: number): number;
/**
 * Build pagination metadata for API responses
 */
export declare function buildPaginationMetadata(page: number, pageSize: number, totalItems: number): {
    currentPage: number;
    pageSize: number;
    totalItems: number;
    numberOfPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
};
/**
 * Parse link headers for pagination (if API supports them)
 */
export declare function parseLinkHeader(linkHeader: string | null): {
    first?: string;
    prev?: string;
    next?: string;
    last?: string;
};
/**
 * Retry logic for pagination requests
 */
export declare function fetchWithRetry<T>(fetcher: () => Promise<T>, options?: {
    maxRetries?: number;
    baseDelay?: number;
    maxDelay?: number;
    backoffFactor?: number;
}): Promise<T>;
//# sourceMappingURL=paginate.d.ts.map