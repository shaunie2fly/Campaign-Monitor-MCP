/**
 * Campaign Monitor segment API integration
 * Handles all segment-related API operations
 */
/**
 * Get all segments for a specific client
 */
export declare function getClientSegments(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<{
    Results: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }[];
    ResultsOrderedBy: string;
    OrderDirection: string;
    PageNumber: number;
    PageSize: number;
    RecordsOnThisPage: number;
    TotalNumberOfRecords: number;
    NumberOfPages: number;
}>;
/**
 * Get segment details by ID
 */
export declare function getSegmentDetails(segmentId: string): Promise<unknown>;
/**
 * Get active subscribers for a segment
 */
export declare function getSegmentActiveSubscribers(input: {
    segmentId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
}): Promise<unknown>;
/**
 * Create a new segment
 */
export declare function createSegment(input: {
    clientId: string;
    name: string;
    rule?: {
        subject: string;
        clauses: Array<{
            subject: string;
            operator: 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'NOT_CONTAINS' | 'STARTS_WITH' | 'ENDS_WITH' | 'GREATER_THAN' | 'LESS_THAN' | 'BEFORE' | 'AFTER' | 'IS_NULL' | 'IS_NOT_NULL';
            value?: string | number | boolean;
            values?: string[];
        }>;
    };
}): Promise<unknown>;
/**
 * Update a segment
 */
export declare function updateSegment(segmentId: string, input: {
    name?: string;
    rule?: {
        subject: string;
        clauses: Array<{
            subject: string;
            operator: 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'NOT_CONTAINS' | 'STARTS_WITH' | 'ENDS_WITH' | 'GREATER_THAN' | 'LESS_THAN' | 'BEFORE' | 'AFTER' | 'IS_NULL' | 'IS_NOT_NULL';
            value?: string | number | boolean;
            values?: string[];
        }>;
    };
}): Promise<unknown>;
/**
 * Delete a segment
 */
export declare function deleteSegment(segmentId: string): Promise<unknown>;
/**
 * Get segment stats (active subscriber count)
 */
export declare function getSegmentStats(segmentId: string): Promise<unknown>;
/**
 * Add subscribers to a segment
 */
export declare function addSubscribersToSegment(segmentId: string, input: {
    subscriberEmails: string[];
}): Promise<unknown>;
/**
 * Remove subscribers from a segment
 */
export declare function removeSubscribersFromSegment(segmentId: string, input: {
    subscriberEmails: string[];
}): Promise<unknown>;
//# sourceMappingURL=segments.d.ts.map