/**
 * Campaign Monitor campaign API integration
 * Handles all campaign-related API operations
 */
import { CampaignDetailsOutput } from '../../types/campaigns.js';
/**
 * Create a new draft campaign from HTML content
 */
/**
 * Create campaign draft (alias)
 */
export declare function createCampaign(input: {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    replyTo?: string;
    htmlUrl: string;
    textUrl?: string;
    listIds?: string[];
    segmentIds?: string[];
    inlineCss?: boolean;
}): Promise<{
    Name: string;
    CampaignID: string;
    campaignId: string;
}>;
/**
 * Create campaign draft from HTML URL
 */
export declare function createCampaignDraft(input: {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    replyTo?: string;
    htmlUrl: string;
    textUrl?: string;
    listIds?: string[];
    segmentIds?: string[];
    inlineCss?: boolean;
}): Promise<{
    Name: string;
    CampaignID: string;
    campaignId: string;
}>;
/**
 * Create a new draft campaign from an existing template
 */
export declare function createCampaignFromTemplate(input: {
    clientId: string;
    name: string;
    subject: string;
    fromName: string;
    fromEmail: string;
    replyTo?: string;
    templateId: string;
    templateContent: Record<string, unknown>;
    listIds?: string[];
    segmentIds?: string[];
}): Promise<{
    Name: string;
    CampaignID: string;
    campaignId: string;
}>;
/**
 * Send test preview emails (alias)
 */
export declare function sendPreview(input: {
    campaignId: string;
    recipients: string[];
}): Promise<{
    success: boolean;
    message: string;
    previewRecipients?: string[] | undefined;
}>;
/**
 * Get campaign details
 */
export declare function getCampaignDetails(campaignId: string): Promise<CampaignDetailsOutput>;
/**
 * Update campaign details
 */
export declare function updateCampaign(campaignId: string, updates: {
    name?: string;
    subject?: string;
    fromName?: string;
    fromEmail?: string;
    replyTo?: string;
}): Promise<CampaignDetailsOutput>;
/**
 * Send test preview emails for a campaign
 */
export declare function previewCampaign(input: {
    campaignId: string;
    recipients: string[];
}): Promise<{
    success: boolean;
    message: string;
    previewRecipients?: string[] | undefined;
}>;
/**
 * Send campaign immediately or schedule for future delivery
 */
export declare function sendCampaign(input: {
    campaignId: string;
    confirmationEmail: string;
    sendDate?: string;
}): Promise<{
    success: boolean;
    message: string;
    scheduledDate?: string | undefined;
    ConfirmationEmail?: string | undefined;
}>;
/**
 * Remove scheduled campaign from queue
 */
export declare function unscheduleCampaign(input: {
    campaignId: string;
}): Promise<{
    success: boolean;
    message: string;
}>;
/**
 * Delete a campaign (draft or sent)
 */
export declare function deleteCampaign(input: {
    campaignId: string;
}): Promise<{
    success: boolean;
    message: string;
}>;
/**
 * Get comprehensive campaign performance summary
 */
export declare function getCampaignSummary(input: {
    campaignId: string;
}): Promise<{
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
/**
 * Get detailed open activity for a campaign
 */
export declare function getCampaignOpens(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
}): Promise<{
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
/**
 * Get detailed click activity for a campaign
 */
export declare function getCampaignClicks(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
}): Promise<{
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
/**
 * Get bounce information for a campaign
 */
export declare function getCampaignBounces(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
}): Promise<{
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
 * Get campaign recipients list
 */
export declare function getCampaignRecipients(input: {
    campaignId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'date';
    orderdirection?: 'asc' | 'desc';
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
 * Get campaign email client usage statistics
 */
export declare function getCampaignEmailClients(campaignId: string): Promise<unknown>;
/**
 * Get campaign lists and segments used
 */
export declare function getCampaignListsAndSegments(campaignId: string): Promise<unknown>;
//# sourceMappingURL=campaigns.d.ts.map