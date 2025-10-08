/**
 * Pagination utilities for Campaign Monitor MCP
 * Provides standardized pagination support across all API operations
 */
import { logger } from './logger.js';
/**
 * Default pagination configuration
 */
export const DEFAULT_PAGINATION = {
    PAGE: 1,
    PAGESIZE: 1000,
    MAX_PAGESIZE: 1000,
    MIN_PAGESIZE: 1,
};
/**
 * Validate and normalize pagination parameters
 */
export function validatePaginationParams(options) {
    const { page = DEFAULT_PAGINATION.PAGE, pagesize = DEFAULT_PAGINATION.PAGESIZE, orderfield, orderdirection = 'desc' } = options || {};
    // Validate page number
    const validatedPage = Math.max(DEFAULT_PAGINATION.MIN_PAGESIZE, Math.floor(page || DEFAULT_PAGINATION.PAGE));
    // Validate page size
    const validatedPagesize = Math.min(DEFAULT_PAGINATION.MAX_PAGESIZE, Math.max(DEFAULT_PAGINATION.MIN_PAGESIZE, Math.floor(pagesize || DEFAULT_PAGINATION.PAGESIZE)));
    // Validate order direction
    const validatedOrderDirection = orderdirection === 'asc' ? 'asc' : 'desc';
    return {
        page: validatedPage,
        pagesize: validatedPagesize,
        orderfield,
        orderdirection: validatedOrderDirection,
    };
}
/**
 * Build query string from pagination parameters
 */
export function buildPaginationQuery(params) {
    const queryParams = [];
    queryParams.push(`page=${params.page}`);
    queryParams.push(`pagesize=${params.pagesize}`);
    if (params.orderfield) {
        queryParams.push(`orderfield=${encodeURIComponent(params.orderfield)}`);
    }
    if (params.orderdirection) {
        queryParams.push(`orderdirection=${params.orderdirection}`);
    }
    return queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
}
/**
 * Create standardized paginated response
 */
export function createPaginatedResponse(results, page, pagesize, totalItems) {
    const numberOfPages = totalItems ? Math.ceil(totalItems / pagesize) : 1;
    const hasNextPage = page < numberOfPages;
    const hasPreviousPage = page > 1;
    return {
        results,
        pagination: {
            page,
            pagesize,
            totalItems: totalItems || results.length,
            numberOfPages,
            hasNextPage,
            hasPreviousPage,
            nextPage: hasNextPage ? page + 1 : undefined,
            previousPage: hasPreviousPage ? page - 1 : undefined,
        },
    };
}
/**
 * Extract pagination information from Campaign Monitor API response
 */
export function extractPaginationInfo(apiResponse) {
    const page = Number(apiResponse.Page) || DEFAULT_PAGINATION.PAGE;
    const numberOfPages = Number(apiResponse.NumberOfPages) || 1;
    const pageSize = Number(apiResponse.PageSize) || DEFAULT_PAGINATION.PAGESIZE;
    const totalItems = apiResponse.TotalNumberOfRecords ? Number(apiResponse.TotalNumberOfRecords) : undefined;
    return {
        page,
        numberOfPages,
        pageSize,
        totalItems,
    };
}
/**
 * Pagination iterator for processing all pages of a result set
 */
export class PaginatedIterator {
    currentPage;
    totalPages;
    pageSize;
    fetchFunction;
    logger = logger.createChild();
    constructor(fetchFunction, initialPageSize = DEFAULT_PAGINATION.PAGESIZE) {
        this.fetchFunction = fetchFunction;
        this.currentPage = 1;
        this.totalPages = 1; // Will be updated after first fetch
        this.pageSize = initialPageSize;
    }
    /**
     * Get the next page of results
     */
    async next() {
        if (this.currentPage > this.totalPages) {
            return { results: [], done: true };
        }
        try {
            this.logger.debug('Fetching pagination page', {
                context: {
                    page: this.currentPage,
                    pageSize: this.pageSize,
                },
            });
            const response = await this.fetchFunction(this.currentPage, this.pageSize);
            // Update total pages if we have that information
            if (response.totalItems) {
                this.totalPages = Math.ceil(response.totalItems / this.pageSize);
            }
            const results = response.results || [];
            const done = results.length === 0 || this.currentPage >= this.totalPages;
            this.currentPage++;
            return { results, done };
        }
        catch (error) {
            this.logger.error('Error fetching pagination page', {
                error: error instanceof Error ? error : new Error(String(error)),
                context: {
                    page: this.currentPage,
                    pageSize: this.pageSize,
                },
            });
            throw error;
        }
    }
    /**
     * Process all pages and aggregate results
     */
    async getAll() {
        const allResults = [];
        let hasMore = true;
        while (hasMore) {
            const { results, done } = await this.next();
            allResults.push(...results);
            hasMore = !done;
        }
        this.logger.info('Completed pagination iteration', {
            context: {
                totalResults: allResults.length,
                totalPages: this.currentPage - 1,
            },
        });
        return allResults;
    }
    /**
     * Reset iterator to first page
     */
    reset() {
        this.currentPage = 1;
        this.totalPages = 1;
    }
    /**
     * Get current pagination state
     */
    getState() {
        return {
            currentPage: this.currentPage,
            totalPages: this.totalPages,
            pageSize: this.pageSize,
        };
    }
}
/**
 * Helper function to create a paginated iterator
 */
export function createPaginatedIterator(fetchFunction, pageSize) {
    return new PaginatedIterator(fetchFunction, pageSize);
}
/**
 * Process large result sets in chunks to avoid memory issues
 */
export async function processInChunks(iterator, chunkSize, processor) {
    const allResults = [];
    let chunkIndex = 0;
    let currentChunk = [];
    while (true) {
        const { results, done } = await iterator.next();
        if (results.length === 0 && done) {
            // Process any remaining items in the current chunk
            if (currentChunk.length > 0) {
                const chunkResults = await processor(currentChunk, chunkIndex);
                allResults.push(...chunkResults);
            }
            break;
        }
        // Add results to current chunk
        currentChunk.push(...results);
        // Process chunk when it reaches the desired size
        while (currentChunk.length >= chunkSize) {
            const chunk = currentChunk.splice(0, chunkSize);
            const chunkResults = await processor(chunk, chunkIndex);
            allResults.push(...chunkResults);
            chunkIndex++;
        }
    }
    return allResults;
}
export function estimatePaginationMetrics(totalItems, currentPageSize, averageResponseTimeMs = 200) {
    const totalPages = Math.ceil(totalItems / currentPageSize);
    const estimatedTimeMs = totalPages * averageResponseTimeMs;
    const estimatedRequestsPerSecond = 1000 / averageResponseTimeMs;
    // Recommend optimal page size based on total items
    let recommendedPageSize = currentPageSize;
    if (totalItems < 100) {
        recommendedPageSize = Math.min(totalItems, 50);
    }
    else if (totalItems < 1000) {
        recommendedPageSize = 100;
    }
    else if (totalItems < 10000) {
        recommendedPageSize = 500;
    }
    else {
        recommendedPageSize = DEFAULT_PAGINATION.MAX_PAGESIZE;
    }
    return {
        totalPages,
        estimatedTimeMs,
        estimatedRequestsPerSecond,
        recommendedPageSize,
    };
}
//# sourceMappingURL=pagination.js.map