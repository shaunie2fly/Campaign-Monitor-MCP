/**
 * Zod validation schemas for template operations
 * Campaign Monitor MCP template domain schemas
 */

import { z } from 'zod';

/**
 * Template structure
 */
export const TemplateSchema = z.object({
  TemplateID: z.string(),
  Name: z.string(),
  PreviewURL: z.string().url(),
  ScreenshotURL: z.string().url(),
});

/**
 * Template details output schema
 */
export const TemplateDetailsOutputSchema = TemplateSchema.extend({
  HtmlContent: z.string(),
  TextContent: z.string().optional(),
  CreatedDate: z.string(),
  ModifiedDate: z.string(),
});

/**
 * Template creation input schema
 */
export const CreateTemplateInputSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  name: z.string().min(1, 'Template name is required').max(100),
  htmlUrl: z.string().url(),
  zipUrl: z.string().url().optional(),
  screenshotUrl: z.string().url().optional(),
});

/**
 * Template creation output schema
 */
export const CreateTemplateOutputSchema = z.object({
  TemplateID: z.string(),
});

/**
 * Template update input schema
 */
export const UpdateTemplateInputSchema = z.object({
  templateId: z.string().min(1, 'Template ID is required'),
  name: z.string().min(1, 'Template name is required').max(100),
  htmlUrl: z.string().url(),
  zipUrl: z.string().url().optional(),
  screenshotUrl: z.string().url().optional(),
});

/**
 * Template update output schema
 */
export const UpdateTemplateOutputSchema = z.object({
  TemplateID: z.string(),
});

/**
 * Template content variables schema
 */
export const TemplateVariableSchema = z.object({
  Name: z.string(),
  DefaultValue: z.string().optional(),
  Description: z.string().optional(),
});

/**
 * Template content variables output schema
 */
export const TemplateContentVariablesOutputSchema = z.object({
  Variables: z.array(TemplateVariableSchema),
});

/**
 * Template validation input schema
 */
export const ValidateTemplateInputSchema = z.object({
  templateId: z.string().min(1, 'Template ID is required'),
  htmlContent: z.string(),
  textContent: z.string().optional(),
});

/**
 * Template validation result schema
 */
export const TemplateValidationResultSchema = z.object({
  IsValid: z.boolean(),
  ValidationErrors: z.array(z.object({
    LineNumber: z.number(),
    ErrorCode: z.string(),
    ErrorMessage: z.string(),
  })),
});

/**
 * Template validation output schema
 */
export const ValidateTemplateOutputSchema = z.object({
  ValidationResults: TemplateValidationResultSchema,
});

/**
 * Template preview output schema (uses PreviewURL from template details)
 */
export const TemplatePreviewOutputSchema = z.object({
  PreviewURL: z.string().url(),
});

/**
 * Template screenshot output schema (uses ScreenshotURL from template details)
 */
export const TemplateScreenshotOutputSchema = z.object({
  ScreenshotURL: z.string().url(),
});

/**
 * Template clone output schema (empty response - HTTP 202)
 */
export const TemplateCloneOutputSchema = z.object({
  success: z.boolean(),
});

/**
 * Template name update output schema (empty response - HTTP 200)
 */
export const TemplateNameUpdateOutputSchema = z.object({
  success: z.boolean(),
});

/**
 * Template content update output schema (empty response - HTTP 200)
 */
export const TemplateContentUpdateOutputSchema = z.object({
  success: z.boolean(),
});

// Export types for TypeScript
export type Template = z.infer<typeof TemplateSchema>;
export type TemplateDetails = z.infer<typeof TemplateDetailsOutputSchema>;
export type CreateTemplateInput = z.infer<typeof CreateTemplateInputSchema>;
export type CreateTemplateOutput = z.infer<typeof CreateTemplateOutputSchema>;
export type UpdateTemplateInput = z.infer<typeof UpdateTemplateInputSchema>;
export type UpdateTemplateOutput = z.infer<typeof UpdateTemplateOutputSchema>;
export type TemplateVariable = z.infer<typeof TemplateVariableSchema>;
export type TemplateContentVariables = z.infer<typeof TemplateContentVariablesOutputSchema>;
export type ValidateTemplateInput = z.infer<typeof ValidateTemplateInputSchema>;
export type TemplateValidationResult = z.infer<typeof TemplateValidationResultSchema>;
export type ValidateTemplateOutput = z.infer<typeof ValidateTemplateOutputSchema>;
export type TemplatePreviewOutput = z.infer<typeof TemplatePreviewOutputSchema>;
export type TemplateScreenshotOutput = z.infer<typeof TemplateScreenshotOutputSchema>;
export type TemplateCloneOutput = z.infer<typeof TemplateCloneOutputSchema>;
export type TemplateNameUpdateOutput = z.infer<typeof TemplateNameUpdateOutputSchema>;
export type TemplateContentUpdateOutput = z.infer<typeof TemplateContentUpdateOutputSchema>;