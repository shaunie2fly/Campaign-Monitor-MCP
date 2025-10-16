/**
 * Campaign Monitor template API integration
 * Handles all template-related API operations
 */

import { campaignMonitorClient } from '../client.js';
import {
  TemplateDetailsOutputSchema,
  CreateTemplateInputSchema,
  CreateTemplateOutputSchema,
  UpdateTemplateInputSchema,
  UpdateTemplateOutputSchema,
  ValidateTemplateInputSchema,
  ValidateTemplateOutputSchema,
  TemplateContentVariablesOutputSchema,
  TemplatePreviewOutputSchema,
  TemplateScreenshotOutputSchema,
  TemplateCloneOutputSchema,
  TemplateNameUpdateOutputSchema,
  TemplateContentUpdateOutputSchema
} from '../../types/templates.js';

/**
 * Get detailed template information
 */
export async function getTemplate(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return TemplateDetailsOutputSchema.parse(data);
}

/**
 * Create a new template
 */
export async function createTemplate(input: {
  clientId: string;
  name: string;
  htmlUrl: string;
  zipUrl?: string;
  screenshotUrl?: string;
}) {
  // Validate input
  const validatedInput = CreateTemplateInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    Name: validatedInput.name,
    HtmlUrl: validatedInput.htmlUrl,
    ZipUrl: validatedInput.zipUrl,
    ScreenshotUrl: validatedInput.screenshotUrl,
  };

  const response = await campaignMonitorClient.post(`/templates/${validatedInput.clientId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CreateTemplateOutputSchema.parse(data);
}

/**
 * Update an existing template
 */
export async function updateTemplate(input: {
  templateId: string;
  name: string;
  htmlUrl: string;
  zipUrl?: string;
  screenshotUrl?: string;
}) {
  // Validate input
  const validatedInput = UpdateTemplateInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    Name: validatedInput.name,
    HtmlUrl: validatedInput.htmlUrl,
    ZipUrl: validatedInput.zipUrl,
    ScreenshotUrl: validatedInput.screenshotUrl,
  };

  const response = await campaignMonitorClient.put(`/templates/${validatedInput.templateId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return UpdateTemplateOutputSchema.parse(data);
}

/**
 * Delete a template
 */
export async function deleteTemplate(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.delete(`/templates/${templateId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template preview URL (uses template details endpoint)
 */
export async function getTemplatePreview(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Extract preview URL from template details
  const templateDetails = TemplateDetailsOutputSchema.parse(data);
  return TemplatePreviewOutputSchema.parse({
    PreviewURL: templateDetails.PreviewURL,
  });
}

/**
 * Get template screenshot URL (uses template details endpoint)
 */
export async function getTemplateScreenshot(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Extract screenshot URL from template details
  const templateDetails = TemplateDetailsOutputSchema.parse(data);
  return TemplateScreenshotOutputSchema.parse({
    ScreenshotURL: templateDetails.ScreenshotURL,
  });
}

/**
 * Get template content variables
 */
export async function getTemplateContentVariables(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/contentvariables.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return TemplateContentVariablesOutputSchema.parse(data);
}

/**
 * Validate template HTML content
 */
export async function validateTemplate(input: {
  templateId?: string;
  htmlContent: string;
  textContent?: string;
}) {
  // Validate input
  const validatedInput = ValidateTemplateInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    HtmlContent: validatedInput.htmlContent,
    TextContent: validatedInput.textContent,
  };

  const endpoint = validatedInput.templateId
    ? `/templates/${validatedInput.templateId}/validate.json`
    : '/templates/validate.json';

  const response = await campaignMonitorClient.post(endpoint, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ValidateTemplateOutputSchema.parse(data);
}

/**
 * Clone an existing template
 */
export async function cloneTemplate(templateId: string, input: {
  name: string;
  clientId: string;
}) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  if (!input.clientId || typeof input.clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  if (!input.name || typeof input.name !== 'string') {
    throw new Error('Template name is required and must be a string');
  }

  // Prepare API request data
  const requestData = {
    Name: input.name,
    ClientID: input.clientId,
  };

  const response = await campaignMonitorClient.post(`/templates/${templateId}/copy.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // API returns HTTP 202 with no body on success
  return TemplateCloneOutputSchema.parse({ success: true });
}

/**
 * Get template statistics (not available in API v3.3)
 */
export async function getTemplateStats(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  // This endpoint is not available in Campaign Monitor API v3.3
  throw new Error('Template statistics are not available as a native Campaign Monitor API endpoint. Statistics can be derived from campaigns created from this template.');
}

/**
 * Update template name
 */
export async function updateTemplateName(templateId: string, name: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  if (!name || typeof name !== 'string') {
    throw new Error('Template name is required and must be a string');
  }

  const requestData = {
    Name: name,
  };

  const response = await campaignMonitorClient.put(`/templates/${templateId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // API returns HTTP 200 with no body on success
  return TemplateNameUpdateOutputSchema.parse({ success: true });
}

/**
 * Get template HTML content (not available in API v3.3)
 */
export async function getTemplateHtml(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  // This endpoint is not available in Campaign Monitor API v3.3
  throw new Error('Template HTML content is not available as a native Campaign Monitor API endpoint. HTML content should be retrieved from your own storage using the HtmlPageURL provided during template creation.');
}

/**
 * Get template text content (not available in API v3.3)
 */
export async function getTemplateText(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  // This endpoint is not available in Campaign Monitor API v3.3
  throw new Error('Template text content is not available as a native Campaign Monitor API endpoint. Text content should be retrieved from your own storage using the HtmlPageURL provided during template creation.');
}

/**
 * Get template usage statistics (not available in API v3.3)
 */
export async function getTemplateUsage(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  // This endpoint is not available in Campaign Monitor API v3.3
  throw new Error('Template usage statistics are not available as a native Campaign Monitor API endpoint. Usage can be tracked by storing TemplateID when creating campaigns from this template.');
}

/**
 * Update template content
 */
export async function updateTemplateContent(templateId: string, input: {
  htmlUrl?: string;
  htmlContent?: string;
  textContent?: string;
}) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  if (!input.htmlUrl && !input.htmlContent) {
    throw new Error('Either htmlUrl or htmlContent must be provided');
  }

  const requestData = {
    HtmlPageURL: input.htmlUrl,
    ZipFileURL: input.htmlUrl, // API expects ZipFileURL for content updates
  };

  const response = await campaignMonitorClient.put(`/templates/${templateId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // API returns HTTP 200 with no body on success
  return TemplateContentUpdateOutputSchema.parse({ success: true });
}