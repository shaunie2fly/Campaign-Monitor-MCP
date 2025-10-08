/**
 * Zod validation schemas for segment operations
 * Campaign Monitor MCP segment domain schemas
 */

import { z } from 'zod';

/**
 * Segment structure
 */
export const SegmentSchema = z.object({
  SegmentID: z.string(),
  Name: z.string(),
  ActiveSubscribers: z.number(),
  ListID: z.string(),
});

/**
 * Client segments input schema
 */
export const ClientSegmentsInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  page: z.number().int().positive().optional().default(1),
  pagesize: z.number().int().positive().max(1000).optional().default(1000),
});

/**
 * Client segments output schema
 */
export const ClientSegmentsOutputSchema = z.object({
  Results: z.array(SegmentSchema),
  ResultsOrderedBy: z.string(),
  OrderDirection: z.string(),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

/**
 * Segment rules schema
 */
export const SegmentRuleSchema = z.object({
  Subject: z.string(),
  Clauses: z.array(z.object({
    Subject: z.string(),
    Operator: z.enum(['EQUALS', 'NOT_EQUALS', 'CONTAINS', 'NOT_CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'GREATER_THAN', 'LESS_THAN', 'GREATER_THAN_OR_EQUAL', 'LESS_THAN_OR_EQUAL', 'IS_NULL', 'IS_NOT_NULL']),
    Value: z.string(),
    DateValue: z.string().optional(),
  })),
});

/**
 * Segment creation input schema
 */
export const CreateSegmentInputSchema = z.object({
  listId: z.string().min(1, 'List ID is required'),
  name: z.string().min(1, 'Segment name is required').max(100),
  rules: z.array(SegmentRuleSchema).min(1, 'At least one rule is required'),
});

/**
 * Segment creation output schema
 */
export const CreateSegmentOutputSchema = z.object({
  segmentId: z.string(),
});

/**
 * Update segment input schema
 */
export const UpdateSegmentInputSchema = z.object({
  segmentId: z.string().min(1, 'Segment ID is required'),
  name: z.string().min(1, 'Segment name is required').max(100),
  rules: z.array(SegmentRuleSchema).min(1, 'At least one rule is required'),
});

/**
 * Update segment output schema
 */
export const UpdateSegmentOutputSchema = z.object({
  segmentId: z.string(),
});

/**
 * Segment details output schema
 */
export const SegmentDetailsOutputSchema = SegmentSchema.extend({
  Rules: z.array(SegmentRuleSchema),
  CreatedDate: z.string(),
  ModifiedDate: z.string(),
});

/**
 * Segment activity input schema
 */
export const SegmentActivityInputSchema = z.object({
  segmentId: z.string().min(1, 'Segment ID is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

/**
 * Segment activity output schema
 */
export const SegmentActivityOutputSchema = z.object({
  Opens: z.number(),
  Clicks: z.number(),
  Unsubscribes: z.number(),
  Bounces: z.number(),
  UniqueOpens: z.number(),
});

// Export types for TypeScript
export type Segment = z.infer<typeof SegmentSchema>;
export type ClientSegmentsInput = z.infer<typeof ClientSegmentsInputSchema>;
export type ClientSegmentsOutput = z.infer<typeof ClientSegmentsOutputSchema>;
export type SegmentRule = z.infer<typeof SegmentRuleSchema>;
export type CreateSegmentInput = z.infer<typeof CreateSegmentInputSchema>;
export type CreateSegmentOutput = z.infer<typeof CreateSegmentOutputSchema>;
export type UpdateSegmentInput = z.infer<typeof UpdateSegmentInputSchema>;
export type UpdateSegmentOutput = z.infer<typeof UpdateSegmentOutputSchema>;
export type SegmentDetails = z.infer<typeof SegmentDetailsOutputSchema>;
export type SegmentActivityInput = z.infer<typeof SegmentActivityInputSchema>;
export type SegmentActivityOutput = z.infer<typeof SegmentActivityOutputSchema>;