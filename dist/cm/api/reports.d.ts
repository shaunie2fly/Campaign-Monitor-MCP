/**
 * Campaign Monitor reporting API integration
 * Handles all reporting and analytics API operations
 */
/**
 * Get campaign recipients with their activity details
 */
export declare function getCampaignRecipients(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
}): Promise<{
    numberOfPages: number;
    numberOfResults: number;
    recipients: {
        Name: string;
        Email: string;
        Date: string;
        Clicks: number;
        Unsubscribed: boolean;
        Bounced: boolean;
        Opens: number;
        SpamComplaint: boolean;
    }[];
}>;
/**
 * Get campaign email client usage statistics
 */
export declare function getCampaignEmailClients(campaignId: string): Promise<{
    clients: {
        Opens: number;
        Client: string;
        Version: string;
        Percentage: number;
    }[];
}>;
/**
 * Get campaign lists and segments used for sending
 */
export declare function getCampaignListsAndSegments(campaignId: string): Promise<{
    Lists: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        Type: "list" | "segment";
    }[];
}>;
/**
 * Get campaign spam complaints
 */
export declare function getCampaignSpamComplaints(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
}): Promise<unknown>;
/**
 * Get campaign unsubscribes
 */
export declare function getCampaignUnsubscribes(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
}): Promise<unknown>;
/**
 * Get client campaigns summary
 */
export declare function getClientCampaignsSummary(input: {
    clientId: string;
    sentAfter?: string;
    sentBefore?: string;
    tags?: string[];
    page?: number;
    pagesize?: number;
    orderdirection?: 'asc' | 'desc';
}): Promise<{
    numberOfPages: number;
    numberOfResults: number;
    campaigns: {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        SentDate: string;
        TotalRecipients: number;
        TotalOpened: number;
        Unsubscribed: number;
        Bounced: number;
        TotalClicked: number;
        UniqueOpened: number;
    }[];
}>;
/**
 * Get client aggregate report across all campaigns
 */
export declare function getClientAggregateReport(input: {
    clientId: string;
    sentAfter?: string;
    sentBefore?: string;
    tags?: string[];
}): Promise<{
    TotalRecipients: number;
    TotalOpened: number;
    TotalClicked: number;
    TotalUnsubscribed: number;
    TotalBounced: number;
    AverageOpenRate: number;
    AverageClickRate: number;
    AverageUnsubscribeRate: number;
    AverageBounceRate: number;
}>;
/**
 * Get client dashboard statistics
 */
export declare function getClientDashboardStats(clientId: string): Promise<unknown>;
/**
 * Get client subscriber statistics
 */
export declare function getClientSubscriberStats(clientId: string): Promise<unknown>;
/**
 * Get client recent activity
 */
export declare function getClientRecentActivity(clientId: string, limit?: number): Promise<unknown>;
/**
 * Get client growth statistics
 */
export declare function getClientGrowthStats(clientId: string): Promise<unknown>;
/**
 * Get client list statistics
 */
export declare function getClientListStats(clientId: string): Promise<unknown>;
/**
 * Export campaign report data
 */
export declare function exportCampaignReport(input: {
    campaignId: string;
    reportType: 'summary' | 'opens' | 'clicks' | 'recipients' | 'bounces' | 'unsubscribes' | 'spam';
    format: 'csv' | 'xlsx' | 'json';
    dateFrom?: string;
    dateTo?: string;
}): Promise<{
    exportId: string;
    downloadUrl: string;
    expiresAt: string;
}>;
/**
 * Get export job status
 */
export declare function getExportJobStatus(exportId: string): Promise<unknown>;
/**
 * Download exported report
 */
export declare function downloadExportedReport(exportId: string): Promise<unknown>;
/**
 * Get client API usage statistics
 */
export declare function getClientApiUsage(clientId: string, dateFrom?: string, dateTo?: string): Promise<unknown>;
//# sourceMappingURL=reports.d.ts.map