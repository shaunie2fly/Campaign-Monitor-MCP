/**
 * Zod validation schemas for reporting operations
 * Campaign Monitor MCP reporting domain schemas
 */
import { z } from 'zod';
/**
 * Campaign summary report schema
 */
export declare const CampaignSummaryOutputSchema: z.ZodObject<{
    recipients: z.ZodNumber;
    totalOpened: z.ZodNumber;
    clicks: z.ZodNumber;
    unsubscribed: z.ZodNumber;
    bounced: z.ZodNumber;
    uniqueOpened: z.ZodNumber;
    mentions: z.ZodNumber;
    forwards: z.ZodNumber;
    likes: z.ZodNumber;
    webVersionURL: z.ZodString;
    worldviewURL: z.ZodString;
    spamComplaints: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    recipients: number;
    clicks: number;
    totalOpened: number;
    unsubscribed: number;
    bounced: number;
    uniqueOpened: number;
    mentions: number;
    forwards: number;
    likes: number;
    webVersionURL: string;
    worldviewURL: string;
    spamComplaints: number;
}, {
    recipients: number;
    clicks: number;
    totalOpened: number;
    unsubscribed: number;
    bounced: number;
    uniqueOpened: number;
    mentions: number;
    forwards: number;
    likes: number;
    webVersionURL: string;
    worldviewURL: string;
    spamComplaints: number;
}>;
/**
 * Campaign summary report schema (alias for consistency)
 */
export declare const CampaignSummaryReportSchema: z.ZodObject<{
    recipients: z.ZodNumber;
    totalOpened: z.ZodNumber;
    clicks: z.ZodNumber;
    unsubscribed: z.ZodNumber;
    bounced: z.ZodNumber;
    uniqueOpened: z.ZodNumber;
    mentions: z.ZodNumber;
    forwards: z.ZodNumber;
    likes: z.ZodNumber;
    webVersionURL: z.ZodString;
    worldviewURL: z.ZodString;
    spamComplaints: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    recipients: number;
    clicks: number;
    totalOpened: number;
    unsubscribed: number;
    bounced: number;
    uniqueOpened: number;
    mentions: number;
    forwards: number;
    likes: number;
    webVersionURL: string;
    worldviewURL: string;
    spamComplaints: number;
}, {
    recipients: number;
    clicks: number;
    totalOpened: number;
    unsubscribed: number;
    bounced: number;
    uniqueOpened: number;
    mentions: number;
    forwards: number;
    likes: number;
    webVersionURL: string;
    worldviewURL: string;
    spamComplaints: number;
}>;
/**
 * Email client usage schema
 */
export declare const EmailClientUsageSchema: z.ZodObject<{
    Client: z.ZodString;
    Version: z.ZodString;
    Percentage: z.ZodNumber;
    Opens: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Opens: number;
    Client: string;
    Version: string;
    Percentage: number;
}, {
    Opens: number;
    Client: string;
    Version: string;
    Percentage: number;
}>;
/**
 * Campaign email clients output schema
 */
export declare const CampaignEmailClientsOutputSchema: z.ZodObject<{
    clients: z.ZodArray<z.ZodObject<{
        Client: z.ZodString;
        Version: z.ZodString;
        Percentage: z.ZodNumber;
        Opens: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        Opens: number;
        Client: string;
        Version: string;
        Percentage: number;
    }, {
        Opens: number;
        Client: string;
        Version: string;
        Percentage: number;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    clients: {
        Opens: number;
        Client: string;
        Version: string;
        Percentage: number;
    }[];
}, {
    clients: {
        Opens: number;
        Client: string;
        Version: string;
        Percentage: number;
    }[];
}>;
/**
 * Campaign lists and segments schema
 */
export declare const CampaignListSchema: z.ZodObject<{
    Name: z.ZodString;
    ListID: z.ZodString;
    Type: z.ZodEnum<["list", "segment"]>;
    ActiveSubscribers: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    Type: "list" | "segment";
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    Type: "list" | "segment";
}>;
/**
 * Campaign lists and segments output schema
 */
export declare const CampaignListsAndSegmentsOutputSchema: z.ZodObject<{
    Lists: z.ZodArray<z.ZodObject<{
        Name: z.ZodString;
        ListID: z.ZodString;
        Type: z.ZodEnum<["list", "segment"]>;
        ActiveSubscribers: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        Type: "list" | "segment";
    }, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        Type: "list" | "segment";
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    Lists: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        Type: "list" | "segment";
    }[];
}, {
    Lists: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        Type: "list" | "segment";
    }[];
}>;
/**
 * Recipient activity schema
 */
export declare const RecipientActivitySchema: z.ZodObject<{
    Email: z.ZodString;
    Name: z.ZodString;
    Opens: z.ZodNumber;
    Clicks: z.ZodNumber;
    Unsubscribed: z.ZodBoolean;
    Bounced: z.ZodBoolean;
    SpamComplaint: z.ZodBoolean;
    Date: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    Email: string;
    Date: string;
    Clicks: number;
    Unsubscribed: boolean;
    Bounced: boolean;
    Opens: number;
    SpamComplaint: boolean;
}, {
    Name: string;
    Email: string;
    Date: string;
    Clicks: number;
    Unsubscribed: boolean;
    Bounced: boolean;
    Opens: number;
    SpamComplaint: boolean;
}>;
/**
 * Campaign recipients output schema
 */
export declare const CampaignRecipientsOutputSchema: z.ZodObject<{
    recipients: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Name: z.ZodString;
        Opens: z.ZodNumber;
        Clicks: z.ZodNumber;
        Unsubscribed: z.ZodBoolean;
        Bounced: z.ZodBoolean;
        SpamComplaint: z.ZodBoolean;
        Date: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        Email: string;
        Date: string;
        Clicks: number;
        Unsubscribed: boolean;
        Bounced: boolean;
        Opens: number;
        SpamComplaint: boolean;
    }, {
        Name: string;
        Email: string;
        Date: string;
        Clicks: number;
        Unsubscribed: boolean;
        Bounced: boolean;
        Opens: number;
        SpamComplaint: boolean;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
 * Spam complaint schema
 */
export declare const SpamComplaintSchema: z.ZodObject<{
    Email: z.ZodString;
    Date: z.ZodString;
    Reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Email: string;
    Date: string;
    Reason: string;
}, {
    Email: string;
    Date: string;
    Reason: string;
}>;
/**
 * Campaign spam complaints output schema
 */
export declare const CampaignSpamComplaintsOutputSchema: z.ZodObject<{
    spamComplaints: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Date: z.ZodString;
        Reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Email: string;
        Date: string;
        Reason: string;
    }, {
        Email: string;
        Date: string;
        Reason: string;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    spamComplaints: {
        Email: string;
        Date: string;
        Reason: string;
    }[];
}, {
    numberOfPages: number;
    numberOfResults: number;
    spamComplaints: {
        Email: string;
        Date: string;
        Reason: string;
    }[];
}>;
/**
 * Unsubscribe schema
 */
export declare const UnsubscribeSchema: z.ZodObject<{
    Email: z.ZodString;
    Date: z.ZodString;
    Reason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    Email: string;
    Date: string;
    Reason?: string | undefined;
}, {
    Email: string;
    Date: string;
    Reason?: string | undefined;
}>;
/**
 * Campaign unsubscribes output schema
 */
export declare const CampaignUnsubscribesOutputSchema: z.ZodObject<{
    unsubscribes: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Date: z.ZodString;
        Reason: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        Email: string;
        Date: string;
        Reason?: string | undefined;
    }, {
        Email: string;
        Date: string;
        Reason?: string | undefined;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    unsubscribes: {
        Email: string;
        Date: string;
        Reason?: string | undefined;
    }[];
}, {
    numberOfPages: number;
    numberOfResults: number;
    unsubscribes: {
        Email: string;
        Date: string;
        Reason?: string | undefined;
    }[];
}>;
/**
 * Date range filter schema
 */
export declare const DateRangeFilterSchema: z.ZodObject<{
    fromDate: z.ZodString;
    toDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    fromDate: string;
    toDate: string;
}, {
    fromDate: string;
    toDate: string;
}>;
/**
 * Client reporting filters schema
 */
export declare const ClientReportingFiltersSchema: z.ZodObject<{
    clientId: z.ZodString;
    sentAfter: z.ZodOptional<z.ZodString>;
    sentBefore: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    tags?: string[] | undefined;
    sentAfter?: string | undefined;
    sentBefore?: string | undefined;
}, {
    clientId: string;
    tags?: string[] | undefined;
    sentAfter?: string | undefined;
    sentBefore?: string | undefined;
}>;
/**
 * Client campaigns summary schema
 */
export declare const ClientCampaignSummarySchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
    SentDate: z.ZodString;
    TotalRecipients: z.ZodNumber;
    TotalOpened: z.ZodNumber;
    TotalClicked: z.ZodNumber;
    Unsubscribed: z.ZodNumber;
    Bounced: z.ZodNumber;
    UniqueOpened: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
/**
 * Client campaigns summary output schema
 */
export declare const ClientCampaignsSummaryOutputSchema: z.ZodObject<{
    campaigns: z.ZodArray<z.ZodObject<{
        CampaignID: z.ZodString;
        Name: z.ZodString;
        Subject: z.ZodString;
        FromName: z.ZodString;
        FromEmail: z.ZodString;
        SentDate: z.ZodString;
        TotalRecipients: z.ZodNumber;
        TotalOpened: z.ZodNumber;
        TotalClicked: z.ZodNumber;
        Unsubscribed: z.ZodNumber;
        Bounced: z.ZodNumber;
        UniqueOpened: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
 * Aggregate reporting schema
 */
export declare const AggregateReportSchema: z.ZodObject<{
    TotalRecipients: z.ZodNumber;
    TotalOpened: z.ZodNumber;
    TotalClicked: z.ZodNumber;
    TotalUnsubscribed: z.ZodNumber;
    TotalBounced: z.ZodNumber;
    AverageOpenRate: z.ZodNumber;
    AverageClickRate: z.ZodNumber;
    AverageUnsubscribeRate: z.ZodNumber;
    AverageBounceRate: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    TotalRecipients: number;
    TotalOpened: number;
    TotalClicked: number;
    TotalUnsubscribed: number;
    TotalBounced: number;
    AverageOpenRate: number;
    AverageClickRate: number;
    AverageUnsubscribeRate: number;
    AverageBounceRate: number;
}, {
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
 * Client aggregate report output schema
 */
export declare const ClientAggregateReportOutputSchema: z.ZodObject<{
    TotalRecipients: z.ZodNumber;
    TotalOpened: z.ZodNumber;
    TotalClicked: z.ZodNumber;
    TotalUnsubscribed: z.ZodNumber;
    TotalBounced: z.ZodNumber;
    AverageOpenRate: z.ZodNumber;
    AverageClickRate: z.ZodNumber;
    AverageUnsubscribeRate: z.ZodNumber;
    AverageBounceRate: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    TotalRecipients: number;
    TotalOpened: number;
    TotalClicked: number;
    TotalUnsubscribed: number;
    TotalBounced: number;
    AverageOpenRate: number;
    AverageClickRate: number;
    AverageUnsubscribeRate: number;
    AverageBounceRate: number;
}, {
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
 * Export format options
 */
export declare const ExportFormatSchema: z.ZodEnum<["csv", "xlsx", "json"]>;
/**
 * Campaign export input schema
 */
export declare const ExportCampaignReportInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    reportType: z.ZodEnum<["summary", "opens", "clicks", "recipients", "bounces", "unsubscribes", "spam"]>;
    format: z.ZodEnum<["csv", "xlsx", "json"]>;
    dateFrom: z.ZodOptional<z.ZodString>;
    dateTo: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
    reportType: "recipients" | "opens" | "clicks" | "bounces" | "unsubscribes" | "summary" | "spam";
    format: "csv" | "xlsx" | "json";
    dateFrom?: string | undefined;
    dateTo?: string | undefined;
}, {
    campaignId: string;
    reportType: "recipients" | "opens" | "clicks" | "bounces" | "unsubscribes" | "summary" | "spam";
    format: "csv" | "xlsx" | "json";
    dateFrom?: string | undefined;
    dateTo?: string | undefined;
}>;
/**
 * Campaign export output schema
 */
export declare const ExportCampaignReportOutputSchema: z.ZodObject<{
    exportId: z.ZodString;
    downloadUrl: z.ZodString;
    expiresAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    exportId: string;
    downloadUrl: string;
    expiresAt: string;
}, {
    exportId: string;
    downloadUrl: string;
    expiresAt: string;
}>;
export type CampaignSummaryReport = z.infer<typeof CampaignSummaryReportSchema>;
export type EmailClientUsage = z.infer<typeof EmailClientUsageSchema>;
export type CampaignEmailClients = z.infer<typeof CampaignEmailClientsOutputSchema>;
export type CampaignList = z.infer<typeof CampaignListSchema>;
export type CampaignListsAndSegments = z.infer<typeof CampaignListsAndSegmentsOutputSchema>;
export type RecipientActivity = z.infer<typeof RecipientActivitySchema>;
export type CampaignRecipients = z.infer<typeof CampaignRecipientsOutputSchema>;
export type SpamComplaint = z.infer<typeof SpamComplaintSchema>;
export type CampaignSpamComplaints = z.infer<typeof CampaignSpamComplaintsOutputSchema>;
export type Unsubscribe = z.infer<typeof UnsubscribeSchema>;
export type CampaignUnsubscribes = z.infer<typeof CampaignUnsubscribesOutputSchema>;
export type DateRangeFilter = z.infer<typeof DateRangeFilterSchema>;
export type ClientReportingFilters = z.infer<typeof ClientReportingFiltersSchema>;
export type ClientCampaignSummary = z.infer<typeof ClientCampaignSummarySchema>;
export type ClientCampaignsSummary = z.infer<typeof ClientCampaignsSummaryOutputSchema>;
export type AggregateReport = z.infer<typeof AggregateReportSchema>;
export type ClientAggregateReport = z.infer<typeof ClientAggregateReportOutputSchema>;
export type ExportFormat = z.infer<typeof ExportFormatSchema>;
export type ExportCampaignReportInput = z.infer<typeof ExportCampaignReportInputSchema>;
export type ExportCampaignReportOutput = z.infer<typeof ExportCampaignReportOutputSchema>;
//# sourceMappingURL=reports.d.ts.map