/**
 * Campaign Monitor client API integration
 * Handles all client-related API operations
 */
/**
 * List all client accounts accessible to the authenticated user
 */
export declare function listClients(): Promise<{
    clients: {
        ClientID: string;
        Name: string;
    }[];
}>;
/**
 * Get all lists for a specific client
 */
export declare function getClientLists(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<{
    lists: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
    }[];
    numberOfPages: number;
    numberOfResults: number;
    page?: number | undefined;
}>;
/**
 * Get all segments for a specific client
 */
export declare function getClientSegments(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<{
    numberOfPages: number;
    numberOfResults: number;
    segments: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }[];
    page?: number | undefined;
}>;
/**
 * Get all templates for a specific client
 */
export declare function getClientTemplates(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<{
    numberOfPages: number;
    numberOfResults: number;
    templates: {
        Name: string;
        TemplateID: string;
        PreviewURL: string;
        ScreenshotURL: string;
    }[];
    page?: number | undefined;
}>;
/**
 * Get all draft campaigns for a specific client
 */
export declare function getClientDrafts(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<unknown>;
/**
 * Get all scheduled campaigns for a specific client
 */
export declare function getClientScheduled(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
}): Promise<unknown>;
/**
 * Get all sent campaigns for a specific client with optional filtering
 */
export declare function getClientSent(input: {
    clientId: string;
    page?: number;
    pagesize?: number;
    sentFromDate?: string;
    sentToDate?: string;
    tags?: string[];
    orderdirection?: 'asc' | 'desc';
}): Promise<unknown>;
/**
 * Get client details by ID
 */
export declare function getClientDetails(clientId: string): Promise<unknown>;
//# sourceMappingURL=clients.d.ts.map