/**
 * Zod validation schemas for client operations
 * Campaign Monitor MCP client domain schemas
 */
import { z } from 'zod';
/**
 * Client data structure
 */
export declare const ClientSchema: z.ZodObject<{
    ClientID: z.ZodString;
    Name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    ClientID: string;
    Name: string;
}, {
    ClientID: string;
    Name: string;
}>;
/**
 * List clients response schema
 */
export declare const ListClientsOutputSchema: z.ZodObject<{
    clients: z.ZodArray<z.ZodObject<{
        ClientID: z.ZodString;
        Name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        ClientID: string;
        Name: string;
    }, {
        ClientID: string;
        Name: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    clients: {
        ClientID: string;
        Name: string;
    }[];
}, {
    clients: {
        ClientID: string;
        Name: string;
    }[];
}>;
/**
 * Input schema for list_clients (no input required)
 */
export declare const ListClientsInputSchema: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
/**
 * Client list structure
 */
export declare const ClientListSchema: z.ZodObject<{
    ListID: z.ZodString;
    Name: z.ZodString;
    ActiveSubscribers: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
}>;
/**
 * Client segment structure
 */
export declare const ClientSegmentSchema: z.ZodObject<{
    SegmentID: z.ZodString;
    Name: z.ZodString;
    ActiveSubscribers: z.ZodNumber;
    ListID: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
}>;
/**
 * Client template structure
 */
export declare const ClientTemplateSchema: z.ZodObject<{
    TemplateID: z.ZodString;
    Name: z.ZodString;
    PreviewURL: z.ZodString;
    ScreenshotURL: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
}, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
}>;
/**
 * Pagination parameters
 */
export declare const PaginationParamsSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
}, {
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Date filtering parameters
 */
export declare const DateFilterParamsSchema: z.ZodObject<{
    sentFromDate: z.ZodOptional<z.ZodString>;
    sentToDate: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    sentFromDate?: string | undefined;
    sentToDate?: string | undefined;
}, {
    sentFromDate?: string | undefined;
    sentToDate?: string | undefined;
}>;
/**
 * Order direction parameters
 */
export declare const OrderDirectionParamsSchema: z.ZodObject<{
    orderdirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
}, "strip", z.ZodTypeAny, {
    orderdirection: "asc" | "desc";
}, {
    orderdirection?: "asc" | "desc" | undefined;
}>;
/**
 * Tags filtering parameters
 */
export declare const TagsFilterParamsSchema: z.ZodObject<{
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    tags?: string[] | undefined;
}, {
    tags?: string[] | undefined;
}>;
/**
 * Input schema for client_lists
 */
export declare const ClientListsInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Output schema for client_lists
 */
export declare const ClientListsOutputSchema: z.ZodObject<{
    lists: z.ZodArray<z.ZodObject<{
        ListID: z.ZodString;
        Name: z.ZodString;
        ActiveSubscribers: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
    }, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
    page: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    lists: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
    }[];
    numberOfPages: number;
    numberOfResults: number;
    page?: number | undefined;
}, {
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
 * Input schema for client_segments
 */
export declare const ClientSegmentsInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Output schema for client_segments
 */
export declare const ClientSegmentsOutputSchema: z.ZodObject<{
    segments: z.ZodArray<z.ZodObject<{
        SegmentID: z.ZodString;
        Name: z.ZodString;
        ActiveSubscribers: z.ZodNumber;
        ListID: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
    page: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    segments: {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }[];
    page?: number | undefined;
}, {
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
 * Input schema for client_templates
 */
export declare const ClientTemplatesInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Output schema for client_templates
 */
export declare const ClientTemplatesOutputSchema: z.ZodObject<{
    templates: z.ZodArray<z.ZodObject<{
        TemplateID: z.ZodString;
        Name: z.ZodString;
        PreviewURL: z.ZodString;
        ScreenshotURL: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        TemplateID: string;
        PreviewURL: string;
        ScreenshotURL: string;
    }, {
        Name: string;
        TemplateID: string;
        PreviewURL: string;
        ScreenshotURL: string;
    }>, "many">;
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
    page: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    templates: {
        Name: string;
        TemplateID: string;
        PreviewURL: string;
        ScreenshotURL: string;
    }[];
    page?: number | undefined;
}, {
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
 * Base campaign structure
 */
export declare const BaseCampaignSchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
}, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
}>;
/**
 * Draft campaign structure
 */
export declare const DraftCampaignSchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
} & {
    CreatedDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    CreatedDate: string;
}, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    CreatedDate: string;
}>;
/**
 * Scheduled campaign structure
 */
export declare const ScheduledCampaignSchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
} & {
    ScheduledDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    ScheduledDate: string;
}, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    ScheduledDate: string;
}>;
/**
 * Sent campaign structure
 */
export declare const SentCampaignSchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
} & {
    SentDate: z.ZodString;
    TotalRecipients: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    SentDate: string;
    TotalRecipients: number;
}, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    SentDate: string;
    TotalRecipients: number;
}>;
/**
 * Input schema for client_campaigns_draft
 */
export declare const ClientCampaignsDraftInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Output schema for client_campaigns_draft
 */
export declare const ClientCampaignsDraftOutputSchema: z.ZodObject<{
    campaigns: z.ZodArray<z.ZodObject<{
        CampaignID: z.ZodString;
        Name: z.ZodString;
        Subject: z.ZodString;
        FromName: z.ZodString;
        FromEmail: z.ZodString;
    } & {
        CreatedDate: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        CreatedDate: string;
    }, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        CreatedDate: string;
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
        CreatedDate: string;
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
        CreatedDate: string;
    }[];
}>;
/**
 * Input schema for client_campaigns_scheduled
 */
export declare const ClientCampaignsScheduledInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Output schema for client_campaigns_scheduled
 */
export declare const ClientCampaignsScheduledOutputSchema: z.ZodObject<{
    campaigns: z.ZodArray<z.ZodObject<{
        CampaignID: z.ZodString;
        Name: z.ZodString;
        Subject: z.ZodString;
        FromName: z.ZodString;
        FromEmail: z.ZodString;
    } & {
        ScheduledDate: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        ScheduledDate: string;
    }, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        ScheduledDate: string;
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
        ScheduledDate: string;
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
        ScheduledDate: string;
    }[];
}>;
/**
 * Input schema for client_campaigns_sent
 */
export declare const ClientCampaignsSentInputSchema: z.ZodObject<{
    clientId: z.ZodString;
} & {
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
} & {
    sentFromDate: z.ZodOptional<z.ZodString>;
    sentToDate: z.ZodOptional<z.ZodString>;
} & {
    orderdirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
} & {
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    orderdirection: "asc" | "desc";
    clientId: string;
    sentFromDate?: string | undefined;
    sentToDate?: string | undefined;
    tags?: string[] | undefined;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
    sentFromDate?: string | undefined;
    sentToDate?: string | undefined;
    orderdirection?: "asc" | "desc" | undefined;
    tags?: string[] | undefined;
}>;
/**
 * Output schema for client_campaigns_sent
 */
export declare const ClientCampaignsSentOutputSchema: z.ZodObject<{
    campaigns: z.ZodArray<z.ZodObject<{
        CampaignID: z.ZodString;
        Name: z.ZodString;
        Subject: z.ZodString;
        FromName: z.ZodString;
        FromEmail: z.ZodString;
    } & {
        SentDate: z.ZodString;
        TotalRecipients: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        SentDate: string;
        TotalRecipients: number;
    }, {
        Name: string;
        CampaignID: string;
        Subject: string;
        FromName: string;
        FromEmail: string;
        SentDate: string;
        TotalRecipients: number;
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
    }[];
}>;
export type Client = z.infer<typeof ClientSchema>;
export type ClientList = z.infer<typeof ClientListSchema>;
export type ClientSegment = z.infer<typeof ClientSegmentSchema>;
export type ClientTemplate = z.infer<typeof ClientTemplateSchema>;
export type DraftCampaign = z.infer<typeof DraftCampaignSchema>;
export type ScheduledCampaign = z.infer<typeof ScheduledCampaignSchema>;
export type SentCampaign = z.infer<typeof SentCampaignSchema>;
export type ListClientsInput = z.infer<typeof ListClientsInputSchema>;
export type ListClientsOutput = z.infer<typeof ListClientsOutputSchema>;
export type ClientListsInput = z.infer<typeof ClientListsInputSchema>;
export type ClientListsOutput = z.infer<typeof ClientListsOutputSchema>;
export type ClientSegmentsInput = z.infer<typeof ClientSegmentsInputSchema>;
export type ClientSegmentsOutput = z.infer<typeof ClientSegmentsOutputSchema>;
export type ClientTemplatesInput = z.infer<typeof ClientTemplatesInputSchema>;
export type ClientTemplatesOutput = z.infer<typeof ClientTemplatesOutputSchema>;
export type ClientCampaignsDraftInput = z.infer<typeof ClientCampaignsDraftInputSchema>;
export type ClientCampaignsDraftOutput = z.infer<typeof ClientCampaignsDraftOutputSchema>;
export type ClientCampaignsScheduledInput = z.infer<typeof ClientCampaignsScheduledInputSchema>;
export type ClientCampaignsScheduledOutput = z.infer<typeof ClientCampaignsScheduledOutputSchema>;
export type ClientCampaignsSentInput = z.infer<typeof ClientCampaignsSentInputSchema>;
export type ClientCampaignsSentOutput = z.infer<typeof ClientCampaignsSentOutputSchema>;
//# sourceMappingURL=clients.d.ts.map