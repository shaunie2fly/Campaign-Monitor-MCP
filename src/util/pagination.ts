/**
 * Pagination utilities for Campaign Monitor MCP
 * Provides standardized pagination support across all API operations
 */

import { logger } from './logger.js';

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
export const DEFAULT_PAGINATION = {
  PAGE: 1,
  PAGESIZE: 1000,
  MAX_PAGESIZE: 1000,
  MIN_PAGESIZE: 1,
} as const;

/**
 * Validate and normalize pagination parameters
 */
export function validatePaginationParams(options?: PaginationOptions): PaginationParams {
  const {
    page = DEFAULT_PAGINATION.PAGE,
    pagesize = DEFAULT_PAGINATION.PAGESIZE,
    orderfield,
    orderdirection = 'desc'
  } = options || {};

  // Validate page number
  const validatedPage = Math.max(DEFAULT_PAGINATION.MIN_PAGESIZE, Math.floor(page || DEFAULT_PAGINATION.PAGE));

  // Validate page size
  const validatedPagesize = Math.min(
    DEFAULT_PAGINATION.MAX_PAGESIZE,
    Math.max(DEFAULT_PAGINATION.MIN_PAGESIZE, Math.floor(pagesize || DEFAULT_PAGINATION.PAGESIZE))
  );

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
export function buildPaginationQuery(params: PaginationParams): string {
  const queryParams: string[] = [];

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
export function createPaginatedResponse<T>(
  results: T[],
  page: number,
  pagesize: number,
  totalItems?: number
): PaginatedResponse<T> {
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
export function extractPaginationInfo(apiResponse: any): {
  page: number;
  numberOfPages: number;
  pageSize: number;
  totalItems?: number;
} {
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
export class PaginatedIterator<T> {
  private currentPage: number;
  private totalPages: number;
  private pageSize: number;
  private fetchFunction: (page: number, pageSize: number) => Promise<{ results: T[]; totalItems?: number }>;
  private logger = logger.createChild();

  constructor(
    fetchFunction: (page: number, pageSize: number) => Promise<{ results: T[]; totalItems?: number }>,
    initialPageSize: number = DEFAULT_PAGINATION.PAGESIZE
  ) {
    this.fetchFunction = fetchFunction;
    this.currentPage = 1;
    this.totalPages = 1; // Will be updated after first fetch
    this.pageSize = initialPageSize;
  }

  /**
   * Get the next page of results
   */
  async next(): Promise<{ results: T[]; done: boolean }> {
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
    } catch (error) {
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
  async getAll(): Promise<T[]> {
    const allResults: T[] = [];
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
  reset(): void {
    this.currentPage = 1;
    this.totalPages = 1;
  }

  /**
   * Get current pagination state
   */
  getState(): {
    currentPage: number;
    totalPages: number;
    pageSize: number;
  } {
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
export function createPaginatedIterator<T>(
  fetchFunction: (page: number, pageSize: number) => Promise<{ results: T[]; totalItems?: number }>,
  pageSize?: number
): PaginatedIterator<T> {
  return new PaginatedIterator(fetchFunction, pageSize);
}

/**
 * Process large result sets in chunks to avoid memory issues
 */
export async function processInChunks<T, R>(
  iterator: PaginatedIterator<T>,
  chunkSize: number,
  processor: (chunk: T[], chunkIndex: number) => Promise<R[]>
): Promise<R[]> {
  const allResults: R[] = [];
  let chunkIndex = 0;
  let currentChunk: T[] = [];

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

/**
 * Estimate pagination performance metrics
 */
export interface PaginationMetrics {
  totalPages: number;
  estimatedTimeMs: number;
  estimatedRequestsPerSecond: number;
  recommendedPageSize: number;
}

export function estimatePaginationMetrics(
  totalItems: number,
  currentPageSize: number,
  averageResponseTimeMs: number = 200
): PaginationMetrics {
  const totalPages = Math.ceil(totalItems / currentPageSize);
  const estimatedTimeMs = totalPages * averageResponseTimeMs;
  const estimatedRequestsPerSecond = 1000 / averageResponseTimeMs;

  // Recommend optimal page size based on total items
  let recommendedPageSize = currentPageSize;
  if (totalItems < 100) {
    recommendedPageSize = Math.min(totalItems, 50);
  } else if (totalItems < 1000) {
    recommendedPageSize = 100;
  } else if (totalItems < 10000) {
    recommendedPageSize = 500;
  } else {
    recommendedPageSize = DEFAULT_PAGINATION.MAX_PAGESIZE;
  }

  return {
    totalPages,
    estimatedTimeMs,
    estimatedRequestsPerSecond,
    recommendedPageSize,
  };
}