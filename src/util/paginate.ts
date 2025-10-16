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
export function validatePaginationParams(
  params: PaginationParams = {},
  options: PaginationOptions = {}
): Required<PaginationParams> {
  const { defaultPageSize = 1000, maxPageSize = 1000 } = options;

  const page = Math.max(1, Math.floor(params.page || 1));
  const pagesize = Math.min(
    maxPageSize,
    Math.max(1, Math.floor(params.pagesize || defaultPageSize))
  );
  const orderfield = params.orderfield || 'date';
  const orderdirection = (params.orderdirection || 'desc') as 'asc' | 'desc';

  return {
    page,
    pagesize,
    orderfield,
    orderdirection,
  };
}

/**
 * Build standardized paginated response
 */
export function buildPaginatedResponse<T>(
  items: T[],
  page: number,
  pagesize: number,
  totalItems: number | undefined,
  options: {
    orderfield?: string;
    orderdirection?: 'asc' | 'desc';
  } = {}
): PaginatedResponse<T> {
  const numberOfPages = totalItems ? Math.ceil(totalItems / pagesize) : Math.ceil(items.length / pagesize);
  const hasNextPage = page < numberOfPages;
  const hasPreviousPage = page > 1;

  return {
    page,
    pagesize,
    totalItems: totalItems || items.length,
    numberOfPages,
    hasNextPage,
    hasPreviousPage,
    nextPage: hasNextPage ? page + 1 : undefined,
    previousPage: hasPreviousPage ? page - 1 : undefined,
    items,
  };
}

/**
 * Process Campaign Monitor API response to standardized format
 */
export function processCampaignMonitorResponse<T>(
  response: {
    Results?: T[];
    NumberOfPages?: number;
    PageNumber?: number;
    PageSize?: number;
    TotalNumberOfRecords?: number;
    RecordsOnThisPage?: number;
  },
  currentPage: number,
  requestedPageSize: number
): PaginatedResponse<T> {
  const items = response.Results || [];
  const totalItems = response.TotalNumberOfRecords || response.RecordsOnThisPage || items.length;
  const numberOfPages = response.NumberOfPages || Math.ceil(totalItems / requestedPageSize);

  return {
    page: currentPage,
    pagesize: requestedPageSize,
    totalItems,
    numberOfPages,
    hasNextPage: currentPage < numberOfPages,
    hasPreviousPage: currentPage > 1,
    nextPage: currentPage < numberOfPages ? currentPage + 1 : undefined,
    previousPage: currentPage > 1 ? currentPage - 1 : undefined,
    items,
  };
}

/**
 * Create pagination iterator for fetching all pages
 */
export async function* paginateAll<T>(
  fetchPage: (page: number, pageSize: number) => Promise<PaginatedResponse<T>>,
  options: {
    maxPages?: number;
    pageSize?: number;
  } = {}
): AsyncGenerator<T[], void, unknown> {
  const { maxPages = 100, pageSize = 1000 } = options;
  let currentPage = 1;
  let hasMore = true;

  while (hasMore && currentPage <= maxPages) {
    try {
      const response = await fetchPage(currentPage, pageSize);

      if (!response.items || response.items.length === 0) {
        break;
      }

      yield response.items;

      hasMore = response.hasNextPage;
      currentPage++;
    } catch (error) {
      console.error(`Error fetching page ${currentPage}:`, error);
      break;
    }
  }
}

/**
 * Calculate optimal page size based on typical response sizes
 */
export function calculateOptimalPageSize(
  averageItemSize: number,
  maxResponseSize: number = 1024 * 1024 // 1MB default
): number {
  const optimalSize = Math.floor(maxResponseSize / averageItemSize);
  return Math.min(1000, Math.max(10, optimalSize));
}

/**
 * Build pagination metadata for API responses
 */
export function buildPaginationMetadata(
  page: number,
  pageSize: number,
  totalItems: number
): {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  numberOfPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
} {
  const numberOfPages = Math.ceil(totalItems / pageSize);

  return {
    currentPage: page,
    pageSize,
    totalItems,
    numberOfPages,
    hasNextPage: page < numberOfPages,
    hasPreviousPage: page > 1,
  };
}

/**
 * Parse link headers for pagination (if API supports them)
 */
export function parseLinkHeader(linkHeader: string | null): {
  first?: string;
  prev?: string;
  next?: string;
  last?: string;
} {
  if (!linkHeader) {
    return {};
  }

  const links: Record<string, string> = {};
  const linkRegex = /<([^>]+)>;\s*rel="([^"]+)"/g;
  let match;

  while ((match = linkRegex.exec(linkHeader)) !== null) {
    const [, url, rel] = match;
    if (rel) {
      links[rel] = url;
    }
  }

  return {
    first: links.first,
    prev: links.prev,
    next: links.next,
    last: links.last,
  };
}

/**
 * Retry logic for pagination requests
 */
export async function fetchWithRetry<T>(
  fetcher: () => Promise<T>,
  options: {
    maxRetries?: number;
    baseDelay?: number;
    maxDelay?: number;
    backoffFactor?: number;
  } = {}
): Promise<T> {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    backoffFactor = 2,
  } = options;

  let lastError: Error;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fetcher();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt === maxRetries) {
        break;
      }

      const delay = Math.min(
        maxDelay,
        baseDelay * Math.pow(backoffFactor, attempt)
      );

      console.warn(`Pagination request failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying in ${delay}ms:`, lastError.message);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError!;
}