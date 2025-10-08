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
  TemplateContentVariablesOutputSchema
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
 * Get template preview URL
 */
export async function getTemplatePreview(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/preview.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template screenshot URL
 */
export async function getTemplateScreenshot(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/screenshot.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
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

  const response = await campaignMonitorClient.post(`/templates/${templateId}/clone.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template statistics
 */
export async function getTemplateStats(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/stats.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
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

  const response = await campaignMonitorClient.put(`/templates/${templateId}/name.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template HTML content
 */
export async function getTemplateHtml(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/html.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template text content
 */
export async function getTemplateText(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/text.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get template usage statistics (how many campaigns use this template)
 */
export async function getTemplateUsage(templateId: string) {
  if (!templateId || typeof templateId !== 'string') {
    throw new Error('Template ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/templates/${templateId}/usage.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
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
    HtmlUrl: input.htmlUrl,
    HtmlContent: input.htmlContent,
    TextContent: input.textContent,
  };

  const response = await campaignMonitorClient.put(`/templates/${templateId}/content.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}