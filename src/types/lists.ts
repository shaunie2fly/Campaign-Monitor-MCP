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
  TotalActiveSubscribers: z.number(),
});

/**
 * List creation input schema
 */
export const CreateListInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  name: z.string().min(1, 'List name is required').max(100),
  unsubscribeSetting: z.enum(['AllClientLists', 'ThisListOnly']).optional(),
  confirmationSuccessPage: z.string().url().optional(),
});

/**
 * List creation output schema
 */
export const CreateListOutputSchema = z.object({
  ListID: z.string(),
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
  includetrackingpreference: z.boolean().optional().default(false),
  includesmspreference: z.boolean().optional().default(false),
});

/**
 * Subscriber record schema (from API documentation)
 */
export const SubscriberRecordSchema = z.object({
  EmailAddress: z.string(),
  Name: z.string().optional(),
  MobileNumber: z.string().optional(),
  ListJoinedDate: z.string(),
  Date: z.string(),
  State: z.enum(['Active', 'Unconfirmed', 'Unsubscribed', 'Bounced', 'Deleted']),
  CustomFields: z.array(z.object({
    Key: z.string(),
    Value: z.string(),
    Clear: z.boolean().optional(),
  })).optional(),
  ReadsEmailWith: z.string().optional(),
  ConsentToTrack: z.enum(['Yes', 'No', '']).optional(),
  ConsentToSendSms: z.enum(['Yes', 'No', 'Unchanged']).optional(),
});

/**
 * Paged subscribers response schema
 */
export const PagedSubscribersResponseSchema = z.object({
  Results: z.array(SubscriberRecordSchema),
  ResultsOrderedBy: z.enum(['email', 'name', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

/**
 * Import subscribers request schema
 */
export const ImportSubscribersRequestSchema = z.object({
  Subscribers: z.array(z.object({
    EmailAddress: z.string(),
    Name: z.string().optional(),
    MobileNumber: z.string().optional(),
    CustomFields: z.array(z.object({
      Key: z.string(),
      Value: z.string(),
      Clear: z.boolean().optional(),
    })).optional(),
    ConsentToTrack: z.enum(['Yes', 'No', 'Unchanged']).optional(),
    ConsentToSendSms: z.enum(['Yes', 'No', 'Unchanged']).optional(),
  })),
  Resubscribe: z.boolean().optional().default(false),
  QueueSubscriptionBasedAutoResponders: z.boolean().optional().default(false),
  RestartSubscriptionBasedAutoresponders: z.boolean().optional().default(false),
});

/**
 * Import subscribers success response schema
 */
export const ImportSubscribersSuccessSchema = z.object({
  FailureDetails: z.array(z.any()), // empty array on success
  TotalUniqueEmailsSubmitted: z.number(),
  TotalExistingSubscribers: z.number(),
  TotalNewSubscribers: z.number(),
  DuplicateEmailsInSubmission: z.array(z.string()),
});

/**
 * Import subscribers failure response schema
 */
export const ImportSubscribersFailureSchema = z.object({
  ResultData: z.object({
    TotalUniqueEmailsSubmitted: z.number(),
    TotalExistingSubscribers: z.number(),
    TotalNewSubscribers: z.number(),
    DuplicateEmailsInSubmission: z.array(z.string()),
    FailureDetails: z.array(z.object({
      EmailAddress: z.string(),
      Code: z.number(),
      Message: z.string(),
    })),
  }),
  Code: z.number(),
  Message: z.string(),
});

/**
 * Update list input schema
 */
export const UpdateListInputSchema = z.object({
  listId: z.string().min(1, 'List ID is required'),
  name: z.string().min(1, 'List name is required').max(100).optional(),
  unsubscribeSetting: z.enum(['AllClientLists', 'ThisListOnly']).optional(),
  confirmationSuccessPage: z.string().url().optional(),
});

/**
 * Add subscribers input schema
 */
export const AddSubscribersInputSchema = ImportSubscribersRequestSchema.extend({
  listId: z.string().min(1, 'List ID is required'),
});

/**
 * Unsubscribe subscribers input schema
 */
export const UnsubscribeSubscribersInputSchema = z.object({
  listId: z.string().min(1, 'List ID is required'),
  emailAddress: z.string().email(),
});

/**
 * Validate emails input schema (placeholder - no native endpoint)
 */
export const ValidateEmailsInputSchema = z.object({
  emailAddresses: z.array(z.string().email()),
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
export type SubscriberRecord = z.infer<typeof SubscriberRecordSchema>;
export type PagedSubscribersResponse = z.infer<typeof PagedSubscribersResponseSchema>;
export type ImportSubscribersRequest = z.infer<typeof ImportSubscribersRequestSchema>;
export type ImportSubscribersSuccess = z.infer<typeof ImportSubscribersSuccessSchema>;
export type ImportSubscribersFailure = z.infer<typeof ImportSubscribersFailureSchema>;
export type UpdateListInput = z.infer<typeof UpdateListInputSchema>;
export type AddSubscribersInput = z.infer<typeof AddSubscribersInputSchema>;
export type UnsubscribeSubscribersInput = z.infer<typeof UnsubscribeSubscribersInputSchema>;
export type ValidateEmailsInput = z.infer<typeof ValidateEmailsInputSchema>;

// Legacy exports for backward compatibility
export const SubscriberSchema = SubscriberRecordSchema;
export const ListSubscribersOutputSchema = PagedSubscribersResponseSchema;
export type Subscriber = z.infer<typeof SubscriberRecordSchema>;
export type ListSubscribersOutput = z.infer<typeof PagedSubscribersResponseSchema>;