/**
 * Campaign Monitor client API integration
 * Handles all client-related API operations
 */

import { campaignMonitorClient } from '../client.js';
import {
  ListClientsOutputSchema,
  ClientListsInputSchema,
  ClientListsOutputSchema,
  ClientSegmentsInputSchema,
  ClientSegmentsOutputSchema,
  ClientTemplatesInputSchema,
  ClientTemplatesOutputSchema
} from '../../types/clients.js';

/**
 * List all client accounts accessible to the authenticated user
 */
export async function listClients() {
  const response = await campaignMonitorClient.get('/clients.json');
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ListClientsOutputSchema.parse(data);
}

/**
 * Get all lists for a specific client
 */
export async function getClientLists(input: { clientId: string; page?: number; pagesize?: number }) {
  // Validate input
  const validatedInput = ClientListsInputSchema.parse(input);

  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${validatedInput.clientId}/lists.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ClientListsOutputSchema.parse(data);
}

/**
 * Get all segments for a specific client
 */
export async function getClientSegments(input: { clientId: string; page?: number; pagesize?: number }) {
  // Validate input
  const validatedInput = ClientSegmentsInputSchema.parse(input);

  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${validatedInput.clientId}/segments.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ClientSegmentsOutputSchema.parse(data);
}

/**
 * Get all templates for a specific client
 */
export async function getClientTemplates(input: { clientId: string; page?: number; pagesize?: number }) {
  // Validate input
  const validatedInput = ClientTemplatesInputSchema.parse(input);

  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${validatedInput.clientId}/templates.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ClientTemplatesOutputSchema.parse(data);
}

/**
 * Get all draft campaigns for a specific client
 */
export async function getClientDrafts(input: { clientId: string; page?: number; pagesize?: number }) {
  // Validate input
  const { clientId, page = 1, pagesize = 1000 } = input;

  const queryParams = {
    page,
    pagesize,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/drafts.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return data; // Will be validated by the calling function
}

/**
 * Get all scheduled campaigns for a specific client
 */
export async function getClientScheduled(input: { clientId: string; page?: number; pagesize?: number }) {
  // Validate input
  const { clientId, page = 1, pagesize = 1000 } = input;

  const queryParams = {
    page,
    pagesize,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/scheduled.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return data; // Will be validated by the calling function
}

/**
 * Get all sent campaigns for a specific client with optional filtering
 */
export async function getClientSent(input: {
  clientId: string;
  page?: number;
  pagesize?: number;
  sentFromDate?: string;
  sentToDate?: string;
  tags?: string[];
  orderdirection?: 'asc' | 'desc';
}) {
  // Validate input
  const { clientId, page = 1, pagesize = 1000, sentFromDate, sentToDate, tags, orderdirection = 'desc' } = input;

  const queryParams: Record<string, unknown> = {
    page,
    pagesize,
    orderdirection,
  };

  // Add optional filters
  if (sentFromDate) {
    queryParams.sentFromDate = sentFromDate;
  }

  if (sentToDate) {
    queryParams.sentToDate = sentToDate;
  }

  if (tags && tags.length > 0) {
    queryParams.tags = tags;
  }

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/campaigns.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return data; // Will be validated by the calling function
}

/**
 * Get client details by ID
 */
export async function getClientDetails(clientId: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/clients/${clientId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}