/**
 * Zod validation schemas for campaign operations
 * Campaign Monitor MCP campaign domain schemas
 */
import { z } from 'zod';
/**
 * Email validation schema
 */
export declare const EmailSchema: z.ZodString;
/**
 * URL validation schema
 */
export declare const UrlSchema: z.ZodString;
/**
 * Campaign name validation (max 100 characters)
 */
export declare const CampaignNameSchema: z.ZodString;
/**
 * Subject line validation (max 150 characters)
 */
export declare const SubjectSchema: z.ZodString;
/**
 * From name validation (max 100 characters)
 */
export declare const FromNameSchema: z.ZodString;
/**
 * Campaign creation input schema (from HTML)
 */
export declare const CreateCampaignDraftInputSchema: z.ZodEffects<z.ZodObject<{
    clientId: z.ZodString;
    name: z.ZodString;
    subject: z.ZodString;
    fromName: z.ZodString;
    fromEmail: z.ZodString;
    replyTo: z.ZodOptional<z.ZodString>;
    htmlUrl: z.ZodString;
    textUrl: z.ZodOptional<z.ZodString>;
    listIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    segmentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    inlineCss: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    inlineCss: boolean;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
    inlineCss?: boolean | undefined;
}>, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    inlineCss: boolean;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
    inlineCss?: boolean | undefined;
}>;
/**
 * Campaign creation input schema (alias)
 */
export declare const CreateCampaignInputSchema: z.ZodEffects<z.ZodObject<{
    clientId: z.ZodString;
    name: z.ZodString;
    subject: z.ZodString;
    fromName: z.ZodString;
    fromEmail: z.ZodString;
    replyTo: z.ZodOptional<z.ZodString>;
    htmlUrl: z.ZodString;
    textUrl: z.ZodOptional<z.ZodString>;
    listIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    segmentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    inlineCss: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    inlineCss: boolean;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
    inlineCss?: boolean | undefined;
}>, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    inlineCss: boolean;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    htmlUrl: string;
    replyTo?: string | undefined;
    textUrl?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
    inlineCss?: boolean | undefined;
}>;
/**
 * Template content schema (dynamic content replacement)
 */
export declare const TemplateContentSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
/**
 * Campaign creation input schema (from template)
 */
export declare const CreateCampaignFromTemplateInputSchema: z.ZodEffects<z.ZodObject<{
    clientId: z.ZodString;
    name: z.ZodString;
    subject: z.ZodString;
    fromName: z.ZodString;
    fromEmail: z.ZodString;
    replyTo: z.ZodOptional<z.ZodString>;
    templateId: z.ZodString;
    templateContent: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    listIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    segmentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    templateId: string;
    templateContent: Record<string, unknown>;
    replyTo?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    templateId: string;
    templateContent: Record<string, unknown>;
    replyTo?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}>, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    templateId: string;
    templateContent: Record<string, unknown>;
    replyTo?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}, {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    templateId: string;
    templateContent: Record<string, unknown>;
    replyTo?: string | undefined;
    listIds?: string[] | undefined;
    segmentIds?: string[] | undefined;
}>;
/**
 * Campaign creation output schema
 */
export declare const CreateCampaignDraftOutputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    CampaignID: z.ZodString;
    Name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    campaignId: string;
}, {
    Name: string;
    CampaignID: string;
    campaignId: string;
}>;
/**
 * Campaign creation output schema (alias for consistency)
 */
export declare const CreateCampaignOutputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    CampaignID: z.ZodString;
    Name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    campaignId: string;
}, {
    Name: string;
    CampaignID: string;
    campaignId: string;
}>;
/**
 * Campaign details output schema
 */
export declare const CampaignDetailsOutputSchema: z.ZodObject<{
    CampaignID: z.ZodString;
    Name: z.ZodString;
    Subject: z.ZodString;
    FromName: z.ZodString;
    FromEmail: z.ZodString;
    ReplyTo: z.ZodOptional<z.ZodString>;
    CampaignStatus: z.ZodString;
    SentDate: z.ZodOptional<z.ZodString>;
    ScheduledDate: z.ZodOptional<z.ZodString>;
    PreviewURL: z.ZodOptional<z.ZodString>;
    WebVersionURL: z.ZodOptional<z.ZodString>;
    Lists: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
    Segments: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
}, "strip", z.ZodTypeAny, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    CampaignStatus: string;
    PreviewURL?: string | undefined;
    ScheduledDate?: string | undefined;
    SentDate?: string | undefined;
    ReplyTo?: string | undefined;
    WebVersionURL?: string | undefined;
    Lists?: unknown[] | undefined;
    Segments?: unknown[] | undefined;
}, {
    Name: string;
    CampaignID: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    CampaignStatus: string;
    PreviewURL?: string | undefined;
    ScheduledDate?: string | undefined;
    SentDate?: string | undefined;
    ReplyTo?: string | undefined;
    WebVersionURL?: string | undefined;
    Lists?: unknown[] | undefined;
    Segments?: unknown[] | undefined;
}>;
/**
 * Recipients array validation (1-15 recipients)
 */
export declare const RecipientsSchema: z.ZodArray<z.ZodString, "many">;
/**
 * Campaign preview input schema
 */
export declare const SendCampaignPreviewInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    recipients: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
    recipients: string[];
}, {
    campaignId: string;
    recipients: string[];
}>;
/**
 * Update campaign input schema
 */
export declare const UpdateCampaignInputSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    subject: z.ZodOptional<z.ZodString>;
    fromName: z.ZodOptional<z.ZodString>;
    fromEmail: z.ZodOptional<z.ZodString>;
    replyTo: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    subject?: string | undefined;
    fromName?: string | undefined;
    fromEmail?: string | undefined;
    replyTo?: string | undefined;
}, {
    name?: string | undefined;
    subject?: string | undefined;
    fromName?: string | undefined;
    fromEmail?: string | undefined;
    replyTo?: string | undefined;
}>;
/**
 * Campaign preview input schema
 */
export declare const PreviewCampaignInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    recipients: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
    recipients: string[];
}, {
    campaignId: string;
    recipients: string[];
}>;
/**
 * Campaign preview output schema
 */
export declare const PreviewCampaignOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
    message: z.ZodString;
    previewRecipients: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message: string;
    previewRecipients?: string[] | undefined;
}, {
    success: boolean;
    message: string;
    previewRecipients?: string[] | undefined;
}>;
/**
 * Send date validation schema
 */
export declare const SendDateSchema: z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, string | undefined>;
/**
 * Campaign send input schema
 */
export declare const SendCampaignInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    confirmationEmail: z.ZodString;
    sendDate: z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, string | undefined>;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
    confirmationEmail: string;
    sendDate?: string | undefined;
}, {
    campaignId: string;
    confirmationEmail: string;
    sendDate?: string | undefined;
}>;
/**
 * Campaign send output schema
 */
export declare const SendCampaignOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
    scheduledDate: z.ZodOptional<z.ZodString>;
    message: z.ZodString;
    ConfirmationEmail: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message: string;
    scheduledDate?: string | undefined;
    ConfirmationEmail?: string | undefined;
}, {
    success: boolean;
    message: string;
    scheduledDate?: string | undefined;
    ConfirmationEmail?: string | undefined;
}>;
/**
 * Campaign unschedule input schema
 */
export declare const UnscheduleCampaignInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
}, {
    campaignId: string;
}>;
/**
 * Campaign unschedule output schema
 */
export declare const UnscheduleCampaignOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
    message: z.ZodString;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message: string;
}, {
    success: boolean;
    message: string;
}>;
/**
 * Campaign delete input schema
 */
export declare const DeleteCampaignInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
}, {
    campaignId: string;
}>;
/**
 * Campaign delete output schema
 */
export declare const DeleteCampaignOutputSchema: z.ZodObject<{
    success: z.ZodBoolean;
    message: z.ZodString;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message: string;
}, {
    success: boolean;
    message: string;
}>;
/**
 * Sort field options for campaign activity
 */
export declare const SortFieldSchema: z.ZodEnum<["email", "date"]>;
/**
 * Campaign activity input schema (for opens, clicks, bounces)
 */
export declare const CampaignActivityInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    orderfield: z.ZodDefault<z.ZodOptional<z.ZodEnum<["email", "date"]>>>;
    orderdirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
    date: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    orderdirection: "asc" | "desc";
    campaignId: string;
    orderfield: "date" | "email";
    date?: string | undefined;
}, {
    campaignId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
    date?: string | undefined;
    orderdirection?: "asc" | "desc" | undefined;
    orderfield?: "date" | "email" | undefined;
}>;
/**
 * Campaign summary input schema
 */
export declare const CampaignSummaryInputSchema: z.ZodObject<{
    campaignId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    campaignId: string;
}, {
    campaignId: string;
}>;
/**
 * Campaign activity output schemas
 */
export declare const CampaignOpenSchema: z.ZodObject<{
    Email: z.ZodString;
    Date: z.ZodString;
    IP: z.ZodString;
    Country: z.ZodString;
    City: z.ZodString;
    Latitude: z.ZodString;
    Longitude: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Email: string;
    Date: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
}, {
    Email: string;
    Date: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
}>;
export declare const CampaignClickSchema: z.ZodObject<{
    Email: z.ZodString;
    Date: z.ZodString;
    URL: z.ZodString;
    IP: z.ZodString;
    Country: z.ZodString;
    City: z.ZodString;
    Latitude: z.ZodString;
    Longitude: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Email: string;
    Date: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
    URL: string;
}, {
    Email: string;
    Date: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
    URL: string;
}>;
export declare const CampaignBounceSchema: z.ZodObject<{
    Email: z.ZodString;
    Date: z.ZodString;
    Reason: z.ZodString;
    BounceType: z.ZodEnum<["Hard", "Soft"]>;
}, "strip", z.ZodTypeAny, {
    Email: string;
    Date: string;
    Reason: string;
    BounceType: "Hard" | "Soft";
}, {
    Email: string;
    Date: string;
    Reason: string;
    BounceType: "Hard" | "Soft";
}>;
/**
 * Paginated activity output schemas
 */
export declare const PaginatedActivitySchema: z.ZodObject<{
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
}, {
    numberOfPages: number;
    numberOfResults: number;
}>;
export declare const CampaignOpensOutputSchema: z.ZodObject<{
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
} & {
    opens: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Date: z.ZodString;
        IP: z.ZodString;
        Country: z.ZodString;
        City: z.ZodString;
        Latitude: z.ZodString;
        Longitude: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
    }, {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    opens: {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
    }[];
}, {
    numberOfPages: number;
    numberOfResults: number;
    opens: {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
    }[];
}>;
export declare const CampaignClicksOutputSchema: z.ZodObject<{
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
} & {
    clicks: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Date: z.ZodString;
        URL: z.ZodString;
        IP: z.ZodString;
        Country: z.ZodString;
        City: z.ZodString;
        Latitude: z.ZodString;
        Longitude: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
        URL: string;
    }, {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
        URL: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    clicks: {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
        URL: string;
    }[];
}, {
    numberOfPages: number;
    numberOfResults: number;
    clicks: {
        Email: string;
        Date: string;
        IP: string;
        Country: string;
        City: string;
        Latitude: string;
        Longitude: string;
        URL: string;
    }[];
}>;
export declare const CampaignBouncesOutputSchema: z.ZodObject<{
    numberOfPages: z.ZodNumber;
    numberOfResults: z.ZodNumber;
} & {
    bounces: z.ZodArray<z.ZodObject<{
        Email: z.ZodString;
        Date: z.ZodString;
        Reason: z.ZodString;
        BounceType: z.ZodEnum<["Hard", "Soft"]>;
    }, "strip", z.ZodTypeAny, {
        Email: string;
        Date: string;
        Reason: string;
        BounceType: "Hard" | "Soft";
    }, {
        Email: string;
        Date: string;
        Reason: string;
        BounceType: "Hard" | "Soft";
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    numberOfPages: number;
    numberOfResults: number;
    bounces: {
        Email: string;
        Date: string;
        Reason: string;
        BounceType: "Hard" | "Soft";
    }[];
}, {
    numberOfPages: number;
    numberOfResults: number;
    bounces: {
        Email: string;
        Date: string;
        Reason: string;
        BounceType: "Hard" | "Soft";
    }[];
}>;
/**
 * Campaign summary output schema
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
    Recipients: z.ZodNumber;
    TotalOpened: z.ZodNumber;
    Clicks: z.ZodNumber;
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
    Recipients: number;
    TotalOpened: number;
    Clicks: number;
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
    Recipients: number;
    TotalOpened: number;
    Clicks: number;
}>;
export type CreateCampaignDraftInput = z.infer<typeof CreateCampaignDraftInputSchema>;
export type CreateCampaignFromTemplateInput = z.infer<typeof CreateCampaignFromTemplateInputSchema>;
export type CreateCampaignOutput = z.infer<typeof CreateCampaignOutputSchema>;
export type CampaignDetailsOutput = z.infer<typeof CampaignDetailsOutputSchema>;
export type PreviewCampaignInput = z.infer<typeof PreviewCampaignInputSchema>;
export type PreviewCampaignOutput = z.infer<typeof PreviewCampaignOutputSchema>;
export type SendCampaignInput = z.infer<typeof SendCampaignInputSchema>;
export type SendCampaignOutput = z.infer<typeof SendCampaignOutputSchema>;
export type UnscheduleCampaignInput = z.infer<typeof UnscheduleCampaignInputSchema>;
export type UnscheduleCampaignOutput = z.infer<typeof UnscheduleCampaignOutputSchema>;
export type DeleteCampaignInput = z.infer<typeof DeleteCampaignInputSchema>;
export type DeleteCampaignOutput = z.infer<typeof DeleteCampaignOutputSchema>;
export type CampaignActivityInput = z.infer<typeof CampaignActivityInputSchema>;
export type CampaignSummaryInput = z.infer<typeof CampaignSummaryInputSchema>;
export type CampaignOpen = z.infer<typeof CampaignOpenSchema>;
export type CampaignClick = z.infer<typeof CampaignClickSchema>;
export type CampaignBounce = z.infer<typeof CampaignBounceSchema>;
export type CampaignOpensOutput = z.infer<typeof CampaignOpensOutputSchema>;
export type CampaignClicksOutput = z.infer<typeof CampaignClicksOutputSchema>;
export type CampaignBouncesOutput = z.infer<typeof CampaignBouncesOutputSchema>;
export type CampaignSummaryOutput = z.infer<typeof CampaignSummaryOutputSchema>;
//# sourceMappingURL=campaigns.d.ts.map