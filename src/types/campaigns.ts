/**
 * Zod validation schemas for campaign operations
 * Campaign Monitor MCP campaign domain schemas
 */

import { z } from 'zod';
import { PaginationParamsSchema, DateFilterParamsSchema } from './clients.js';

/**
 * Email validation schema
 */
export const EmailSchema = z.string().email('Invalid email address format');

/**
 * URL validation schema
 */
export const UrlSchema = z.string().url('Invalid URL format');

/**
 * Campaign name validation (max 100 characters)
 */
export const CampaignNameSchema = z.string()
  .min(1, 'Campaign name is required')
  .max(100, 'Campaign name must be 100 characters or less');

/**
 * Subject line validation (max 150 characters)
 */
export const SubjectSchema = z.string()
  .min(1, 'Subject line is required')
  .max(150, 'Subject line must be 150 characters or less');

/**
 * From name validation (max 100 characters)
 */
export const FromNameSchema = z.string()
  .min(1, 'From name is required')
  .max(100, 'From name must be 100 characters or less');

/**
 * Campaign creation input schema (from HTML)
 */
export const CreateCampaignDraftInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  name: CampaignNameSchema,
  subject: SubjectSchema,
  fromName: FromNameSchema,
  fromEmail: EmailSchema,
  replyTo: EmailSchema.optional(),
  htmlUrl: UrlSchema,
  textUrl: UrlSchema.optional(),
  listIds: z.array(z.string()).optional(),
  segmentIds: z.array(z.string()).optional(),
  inlineCss: z.boolean().optional().default(false),
}).refine(
  (data) => data.listIds || data.segmentIds,
  {
    message: 'At least one listId or segmentId must be provided',
    path: ['listIds'],
  }
);

/**
 * Campaign creation input schema (alias)
 */
export const CreateCampaignInputSchema = CreateCampaignDraftInputSchema;

/**
 * Template content schema (dynamic content replacement)
 */
export const TemplateContentSchema = z.record(z.unknown());

/**
 * Campaign creation input schema (from template)
 */
export const CreateCampaignFromTemplateInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  name: CampaignNameSchema,
  subject: SubjectSchema,
  fromName: FromNameSchema,
  fromEmail: EmailSchema,
  replyTo: EmailSchema.optional(),
  templateId: z.string().min(1, 'Template ID is required'),
  templateContent: TemplateContentSchema,
  listIds: z.array(z.string()).optional(),
  segmentIds: z.array(z.string()).optional(),
}).refine(
  (data) => data.listIds || data.segmentIds,
  {
    message: 'At least one listId or segmentId must be provided',
    path: ['listIds'],
  }
);

/**
 * Campaign creation output schema
 */
export const CreateCampaignDraftOutputSchema = z.object({
  campaignId: z.string(),
  CampaignID: z.string(),
  Name: z.string(),
});

/**
 * Campaign creation output schema (alias for consistency)
 */
export const CreateCampaignOutputSchema = CreateCampaignDraftOutputSchema;

/**
 * Campaign details output schema
 */
export const CampaignDetailsOutputSchema = z.object({
  CampaignID: z.string(),
  Name: z.string(),
  Subject: z.string(),
  FromName: z.string(),
  FromEmail: z.string(),
  ReplyTo: z.string().optional(),
  CampaignStatus: z.string(),
  SentDate: z.string().optional(),
  ScheduledDate: z.string().optional(),
  PreviewURL: z.string().optional(),
  WebVersionURL: z.string().optional(),
  Lists: z.array(z.unknown()).optional(),
  Segments: z.array(z.unknown()).optional(),
});

/**
 * Recipients array validation (1-15 recipients)
 */
export const RecipientsSchema = z.array(EmailSchema)
  .min(1, 'At least one recipient is required')
  .max(15, 'Maximum 15 recipients allowed');

/**
 * Campaign preview input schema
 */
export const SendCampaignPreviewInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
  recipients: RecipientsSchema,
});

/**
 * Update campaign input schema
 */
export const UpdateCampaignInputSchema = z.object({
  name: CampaignNameSchema.optional(),
  subject: SubjectSchema.optional(),
  fromName: FromNameSchema.optional(),
  fromEmail: EmailSchema.optional(),
  replyTo: EmailSchema.optional(),
});

/**
 * Campaign preview input schema
 */
export const PreviewCampaignInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
  recipients: RecipientsSchema,
});

/**
 * Campaign preview output schema
 */
export const PreviewCampaignOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  previewRecipients: z.array(z.string()).optional(),
});

/**
 * Send date validation schema
 */
export const SendDateSchema = z.string()
  .optional()
  .refine(
    (date) => !date || date === 'Immediately' || /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(date),
    {
      message: 'Send date must be "Immediately" or in "YYYY-MM-DD HH:MM" format',
    }
  );

/**
 * Campaign send input schema
 */
export const SendCampaignInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
  confirmationEmail: EmailSchema,
  sendDate: SendDateSchema,
});

/**
 * Campaign send output schema
 */
export const SendCampaignOutputSchema = z.object({
  success: z.boolean(),
  scheduledDate: z.string().optional(),
  message: z.string(),
  ConfirmationEmail: z.string().optional(),
});

/**
 * Campaign unschedule input schema
 */
export const UnscheduleCampaignInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
});

/**
 * Campaign unschedule output schema
 */
export const UnscheduleCampaignOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

/**
 * Campaign delete input schema
 */
export const DeleteCampaignInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
});

/**
 * Campaign delete output schema
 */
export const DeleteCampaignOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

/**
 * Sort field options for campaign activity
 */
export const SortFieldSchema = z.enum(['email', 'date']);

/**
 * Campaign activity input schema (for opens, clicks, bounces)
 */
export const CampaignActivityInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
  page: z.coerce.number().min(1).optional().default(1),
  pagesize: z.coerce.number().min(1).max(1000).optional().default(1000),
  orderfield: SortFieldSchema.optional().default('date'),
  orderdirection: z.enum(['asc', 'desc']).optional().default('desc'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

/**
 * Campaign summary input schema
 */
export const CampaignSummaryInputSchema = z.object({
  campaignId: z.string().min(1, 'Campaign ID is required'),
});

/**
 * Campaign activity output schemas
 */
export const CampaignOpenSchema = z.object({
  Email: z.string(),
  Date: z.string(),
  IP: z.string(),
  Country: z.string(),
  City: z.string(),
  Latitude: z.string(),
  Longitude: z.string(),
});

export const CampaignClickSchema = z.object({
  Email: z.string(),
  Date: z.string(),
  URL: z.string(),
  IP: z.string(),
  Country: z.string(),
  City: z.string(),
  Latitude: z.string(),
  Longitude: z.string(),
});

export const CampaignBounceSchema = z.object({
  Email: z.string(),
  Date: z.string(),
  Reason: z.string(),
  BounceType: z.enum(['Hard', 'Soft']),
});

/**
 * Paginated activity output schemas
 */
export const PaginatedActivitySchema = z.object({
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

export const CampaignOpensOutputSchema = PaginatedActivitySchema.extend({
  opens: z.array(CampaignOpenSchema),
});

export const CampaignClicksOutputSchema = PaginatedActivitySchema.extend({
  clicks: z.array(CampaignClickSchema),
});

export const CampaignBouncesOutputSchema = PaginatedActivitySchema.extend({
  bounces: z.array(CampaignBounceSchema),
});

/**
 * Campaign summary output schema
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
  // Campaign Monitor API field names
  Recipients: z.number(),
  TotalOpened: z.number(),
  Clicks: z.number(),
});

/**
 * Pagination metadata schema for campaign responses
 */
export const PagedMetaSchema = z.object({
  ResultsOrderedBy: z.enum(['email', 'list', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

/**
 * Campaign recipient schema
 */
export const CampaignRecipientSchema = z.object({
  EmailAddress: z.string(),
  ListID: z.string(),
});

/**
 * Campaign recipients output schema
 */
export const CampaignRecipientsOutputSchema = PagedMetaSchema.extend({
  Results: z.array(CampaignRecipientSchema),
});

/**
 * Campaign unsubscribe schema
 */
export const CampaignUnsubscribeSchema = z.object({
  EmailAddress: z.string(),
  ListID: z.string(),
  Date: z.string(),
  IPAddress: z.string(),
});

/**
 * Campaign unsubscribes output schema
 */
export const CampaignUnsubscribesOutputSchema = PagedMetaSchema.extend({
  Results: z.array(CampaignUnsubscribeSchema),
});

/**
 * Campaign spam complaint schema
 */
export const CampaignSpamComplaintSchema = z.object({
  EmailAddress: z.string(),
  ListID: z.string(),
  Date: z.string(),
});

/**
 * Campaign spam complaints output schema
 */
export const CampaignSpamComplaintsOutputSchema = PagedMetaSchema.extend({
  Results: z.array(CampaignSpamComplaintSchema),
});

/**
 * Campaign email client usage schema
 */
export const CampaignEmailClientUsageSchema = z.object({
  Client: z.string(),
  Version: z.string(),
  Percentage: z.number(),
  Subscribers: z.number(),
});

/**
 * Campaign email clients output schema (array, not paged)
 */
export const CampaignEmailClientsOutputSchema = z.array(CampaignEmailClientUsageSchema);

/**
 * Campaign list schema
 */
export const CampaignListSchema = z.object({
  ListID: z.string(),
  Name: z.string(),
});

/**
 * Campaign segment schema
 */
export const CampaignSegmentSchema = z.object({
  ListID: z.string(),
  SegmentID: z.string(),
  Title: z.string(),
});

/**
 * Campaign lists and segments output schema
 */
export const CampaignListsAndSegmentsOutputSchema = z.object({
  Lists: z.array(CampaignListSchema),
  Segments: z.array(CampaignSegmentSchema),
});

// Export types for TypeScript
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
export type PagedMeta = z.infer<typeof PagedMetaSchema>;
export type CampaignRecipient = z.infer<typeof CampaignRecipientSchema>;
export type CampaignRecipientsOutput = z.infer<typeof CampaignRecipientsOutputSchema>;
export type CampaignUnsubscribe = z.infer<typeof CampaignUnsubscribeSchema>;
export type CampaignUnsubscribesOutput = z.infer<typeof CampaignUnsubscribesOutputSchema>;
export type CampaignSpamComplaint = z.infer<typeof CampaignSpamComplaintSchema>;
export type CampaignSpamComplaintsOutput = z.infer<typeof CampaignSpamComplaintsOutputSchema>;
export type CampaignEmailClientUsage = z.infer<typeof CampaignEmailClientUsageSchema>;
export type CampaignEmailClientsOutput = z.infer<typeof CampaignEmailClientsOutputSchema>;
export type CampaignList = z.infer<typeof CampaignListSchema>;
export type CampaignSegment = z.infer<typeof CampaignSegmentSchema>;
export type CampaignListsAndSegmentsOutput = z.infer<typeof CampaignListsAndSegmentsOutputSchema>;