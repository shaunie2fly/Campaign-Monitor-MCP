/**
 * Zod validation schemas for reporting operations
 * Campaign Monitor MCP reporting domain schemas
 */

import { z } from 'zod';

/**
 * Campaign summary report schema
 */
export const CampaignSummaryOutputSchema = z.object({
  recipients: z.number(),
  totalOpened: z.number(),
  clicks: z.number(),
  unsubscribed: z.number(),
  bounced: z.number(),
  uniqueOpened: z.number(),
  mentions: z.number(),
  forwards: z.number(),
  likes: z.number(),
  webVersionURL: z.string().url(),
  worldviewURL: z.string().url(),
  spamComplaints: z.number(),
});

/**
 * Campaign summary report schema (alias for consistency)
 */
export const CampaignSummaryReportSchema = CampaignSummaryOutputSchema;

/**
 * Email client usage schema
 */
export const EmailClientUsageSchema = z.object({
  Client: z.string(),
  Version: z.string(),
  Percentage: z.number(),
  Opens: z.number(),
});

/**
 * Campaign email clients output schema
 */
export const CampaignEmailClientsOutputSchema = z.object({
  clients: z.array(EmailClientUsageSchema),
});

/**
 * Campaign lists and segments schema
 */
export const CampaignListSchema = z.object({
  Name: z.string(),
  ListID: z.string(),
  Type: z.enum(['list', 'segment']),
  ActiveSubscribers: z.number(),
});

/**
 * Campaign lists and segments output schema
 */
export const CampaignListsAndSegmentsOutputSchema = z.object({
  Lists: z.array(CampaignListSchema),
});

/**
 * Recipient activity schema
 */
export const RecipientActivitySchema = z.object({
  Email: z.string(),
  Name: z.string(),
  Opens: z.number(),
  Clicks: z.number(),
  Unsubscribed: z.boolean(),
  Bounced: z.boolean(),
  SpamComplaint: z.boolean(),
  Date: z.string(),
});

/**
 * Campaign recipients output schema
 */
export const CampaignRecipientsOutputSchema = z.object({
  recipients: z.array(RecipientActivitySchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Spam complaint schema
 */
export const SpamComplaintSchema = z.object({
  Email: z.string(),
  Date: z.string(),
  Reason: z.string(),
});

/**
 * Campaign spam complaints output schema
 */
export const CampaignSpamComplaintsOutputSchema = z.object({
  spamComplaints: z.array(SpamComplaintSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Unsubscribe schema
 */
export const UnsubscribeSchema = z.object({
  Email: z.string(),
  Date: z.string(),
  Reason: z.string().optional(),
});

/**
 * Campaign unsubscribes output schema
 */
export const CampaignUnsubscribesOutputSchema = z.object({
  unsubscribes: z.array(UnsubscribeSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Date range filter schema
 */
export const DateRangeFilterSchema = z.object({
  fromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  toDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

/**
 * Client reporting filters schema
 */
export const ClientReportingFiltersSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  sentAfter: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  sentBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  tags: z.array(z.string()).optional(),
});

/**
 * Client campaigns summary schema
 */
export const ClientCampaignSummarySchema = z.object({
  CampaignID: z.string(),
  Name: z.string(),
  Subject: z.string(),
  FromName: z.string(),
  FromEmail: z.string(),
  SentDate: z.string(),
  TotalRecipients: z.number(),
  TotalOpened: z.number(),
  TotalClicked: z.number(),
  Unsubscribed: z.number(),
  Bounced: z.number(),
  UniqueOpened: z.number(),
});

/**
 * Client campaigns summary output schema
 */
export const ClientCampaignsSummaryOutputSchema = z.object({
  campaigns: z.array(ClientCampaignSummarySchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Aggregate reporting schema
 */
export const AggregateReportSchema = z.object({
  TotalRecipients: z.number(),
  TotalOpened: z.number(),
  TotalClicked: z.number(),
  TotalUnsubscribed: z.number(),
  TotalBounced: z.number(),
  AverageOpenRate: z.number(),
  AverageClickRate: z.number(),
  AverageUnsubscribeRate: z.number(),
  AverageBounceRate: z.number(),
});

/**
 * Client aggregate report output schema
 */
export const ClientAggregateReportOutputSchema = AggregateReportSchema;

/**
 * Export format options
 */
export const ExportFormatSchema = z.enum(['csv', 'xlsx', 'json']);

/**
 * Campaign export input schema
 */
export const ExportCampaignReportInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
  reportType: z.enum(['summary', 'opens', 'clicks', 'recipients', 'bounces', 'unsubscribes', 'spam']),
  format: ExportFormatSchema,
  dateFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  dateTo: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

/**
 * Campaign export output schema
 */
export const ExportCampaignReportOutputSchema = z.object({
  exportId: z.string(),
  downloadUrl: z.string().url(),
  expiresAt: z.string(),
});

// Export types for TypeScript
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