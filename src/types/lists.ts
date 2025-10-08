/**
 * Zod validation schemas for list operations
 * Campaign Monitor MCP list domain schemas
 */

import { z } from 'zod';

/**
 * List structure
 */
export const ListSchema = z.object({
  ListID: z.string(),
  Name: z.string(),
  ActiveSubscribers: z.number(),
});

/**
 * List creation input schema
 */
export const CreateListInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  name: z.string().min(1, 'List name is required').max(100),
  unsubscribeSetting: z.enum(['AllClientLists', 'ThisListOnly']),
  confirmationSuccessPage: z.string().url().optional(),
});

/**
 * List creation output schema
 */
export const CreateListOutputSchema = z.object({
  listId: z.string(),
});

/**
 * List details output schema
 */
export const ListDetailsOutputSchema = ListSchema.extend({
  UnsubscribePage: z.string().url(),
  ConfirmationSuccessPage: z.string().url().optional(),
  CreatedDate: z.string(),
  ModifiedDate: z.string(),
});

/**
 * List statistics schema
 */
export const ListStatsSchema = z.object({
  TotalActiveSubscribers: z.number(),
  TotalUnsubscribes: z.number(),
  TotalDeleted: z.number(),
  TotalBounces: z.number(),
});

/**
 * Custom field schema
 */
export const CustomFieldSchema = z.object({
  Key: z.string(),
  Name: z.string(),
  DataType: z.enum(['Text', 'Number', 'MultiOptionSingle', 'MultiOptionMany', 'Date', 'Boolean']),
  FieldOptions: z.array(z.string()).optional(),
  VisibleInPreferenceCenter: z.boolean(),
});

/**
 * List custom fields output schema
 */
export const ListCustomFieldsOutputSchema = z.object({
  customFields: z.array(CustomFieldSchema),
});

/**
 * List subscribers input schema
 */
export const ListSubscribersInputSchema = z.object({
  listId: z.string().min(1, 'List ID is required'),
  page: z.number().int().positive().optional().default(1),
  pagesize: z.number().int().positive().max(1000).optional().default(1000),
  orderfield: z.enum(['email', 'name', 'date']).optional().default('date'),
  orderdirection: z.enum(['asc', 'desc']).optional().default('desc'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  addedSince: z.string().optional(),
});

/**
 * Subscriber schema
 */
export const SubscriberSchema = z.object({
  EmailAddress: z.string().email(),
  Name: z.string().optional(),
  Date: z.string(),
  State: z.enum(['Active', 'Unsubscribed', 'Bounced', 'Deleted']),
  CustomFields: z.array(z.object({
    Key: z.string(),
    Value: z.union([z.string(), z.number(), z.boolean()]),
  })).optional(),
});

/**
 * List subscribers output schema
 */
export const ListSubscribersOutputSchema = z.object({
  Results: z.array(SubscriberSchema),
  ResultsOrderedBy: z.string(),
  OrderDirection: z.string(),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

// Export types for TypeScript
export type List = z.infer<typeof ListSchema>;
export type CreateListInput = z.infer<typeof CreateListInputSchema>;
export type CreateListOutput = z.infer<typeof CreateListOutputSchema>;
export type ListDetails = z.infer<typeof ListDetailsOutputSchema>;
export type ListStats = z.infer<typeof ListStatsSchema>;
export type CustomField = z.infer<typeof CustomFieldSchema>;
export type ListCustomFields = z.infer<typeof ListCustomFieldsOutputSchema>;
export type ListSubscribersInput = z.infer<typeof ListSubscribersInputSchema>;
export type ListSubscribersOutput = z.infer<typeof ListSubscribersOutputSchema>;
export type Subscriber = z.infer<typeof SubscriberSchema>;