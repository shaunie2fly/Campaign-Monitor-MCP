/**
 * Zod validation schemas for client operations
 * Campaign Monitor MCP client domain schemas
 */

import { z } from 'zod';

/**
 * Client data structure
 */
export const ClientSchema = z.object({
  ClientID: z.string(),
  Name: z.string(),
});

/**
 * List clients response schema
 */
export const ListClientsOutputSchema = z.object({
  clients: z.array(ClientSchema),
});

/**
 * Input schema for list_clients (no input required)
 */
export const ListClientsInputSchema = z.object({});

/**
 * Client list structure
 */
export const ClientListSchema = z.object({
  ListID: z.string(),
  Name: z.string(),
  ActiveSubscribers: z.number(),
});

/**
 * Client segment structure
 */
export const ClientSegmentSchema = z.object({
  SegmentID: z.string(),
  Name: z.string(),
  ActiveSubscribers: z.number(),
  ListID: z.string(),
});

/**
 * Client template structure
 */
export const ClientTemplateSchema = z.object({
  TemplateID: z.string(),
  Name: z.string(),
  PreviewURL: z.string().url(),
  ScreenshotURL: z.string().url(),
});

/**
 * Pagination parameters
 */
export const PaginationParamsSchema = z.object({
  page: z.coerce.number().min(1).optional().default(1),
  pagesize: z.coerce.number().min(1).max(1000).optional().default(1000),
});

/**
 * Date filtering parameters
 */
export const DateFilterParamsSchema = z.object({
  sentFromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  sentToDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

/**
 * Order direction parameters
 */
export const OrderDirectionParamsSchema = z.object({
  orderdirection: z.enum(['asc', 'desc']).optional().default('desc'),
});

/**
 * Tags filtering parameters
 */
export const TagsFilterParamsSchema = z.object({
  tags: z.array(z.string()).optional(),
});

/**
 * Input schema for client_lists
 */
export const ClientListsInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema);

/**
 * Output schema for client_lists
 */
export const ClientListsOutputSchema = z.object({
  lists: z.array(ClientListSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
  page: z.number().optional(),
});

/**
 * Input schema for client_segments
 */
export const ClientSegmentsInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema);

/**
 * Output schema for client_segments
 */
export const ClientSegmentsOutputSchema = z.object({
  segments: z.array(ClientSegmentSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
  page: z.number().optional(),
});

/**
 * Input schema for client_templates
 */
export const ClientTemplatesInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema);

/**
 * Output schema for client_templates
 */
export const ClientTemplatesOutputSchema = z.object({
  templates: z.array(ClientTemplateSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
  page: z.number().optional(),
});

/**
 * Base campaign structure
 */
export const BaseCampaignSchema = z.object({
  CampaignID: z.string(),
  Name: z.string(),
  Subject: z.string(),
  FromName: z.string(),
  FromEmail: z.string(),
});

/**
 * Draft campaign structure
 */
export const DraftCampaignSchema = BaseCampaignSchema.extend({
  CreatedDate: z.string(),
});

/**
 * Scheduled campaign structure
 */
export const ScheduledCampaignSchema = BaseCampaignSchema.extend({
  ScheduledDate: z.string(),
});

/**
 * Sent campaign structure
 */
export const SentCampaignSchema = BaseCampaignSchema.extend({
  SentDate: z.string(),
  TotalRecipients: z.number(),
});

/**
 * Input schema for client_campaigns_draft
 */
export const ClientCampaignsDraftInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema);

/**
 * Output schema for client_campaigns_draft
 */
export const ClientCampaignsDraftOutputSchema = z.object({
  campaigns: z.array(DraftCampaignSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Input schema for client_campaigns_scheduled
 */
export const ClientCampaignsScheduledInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema);

/**
 * Output schema for client_campaigns_scheduled
 */
export const ClientCampaignsScheduledOutputSchema = z.object({
  campaigns: z.array(ScheduledCampaignSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

/**
 * Input schema for client_campaigns_sent
 */
export const ClientCampaignsSentInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
}).merge(PaginationParamsSchema)
  .merge(DateFilterParamsSchema)
  .merge(OrderDirectionParamsSchema)
  .merge(TagsFilterParamsSchema);

/**
 * Output schema for client_campaigns_sent
 */
export const ClientCampaignsSentOutputSchema = z.object({
  campaigns: z.array(SentCampaignSchema),
  numberOfPages: z.number(),
  numberOfResults: z.number(),
});

// Export types for TypeScript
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