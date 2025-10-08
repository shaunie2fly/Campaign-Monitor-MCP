/**
 * Campaign Monitor segment API integration
 * Handles all segment-related API operations
 */

import { campaignMonitorClient } from '../client.js';
import {
  ClientSegmentsInputSchema,
  ClientSegmentsOutputSchema
} from '../../types/segments.js';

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
 * Get segment details by ID
 */
export async function getSegmentDetails(segmentId: string) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/segments/${segmentId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get active subscribers for a segment
 */
export async function getSegmentActiveSubscribers(input: {
  segmentId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'name' | 'date';
  orderdirection?: 'asc' | 'desc';
}) {
  const { segmentId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = input;

  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const queryParams = {
    page,
    pagesize,
    orderfield,
    orderdirection,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/segments/${segmentId}/active.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Create a new segment
 */
export async function createSegment(input: {
  clientId: string;
  name: string;
  rule?: {
    subject: string;
    clauses: Array<{
      subject: string;
      operator: 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'NOT_CONTAINS' | 'STARTS_WITH' | 'ENDS_WITH' | 'GREATER_THAN' | 'LESS_THAN' | 'BEFORE' | 'AFTER' | 'IS_NULL' | 'IS_NOT_NULL';
      value?: string | number | boolean;
      values?: string[];
    }>;
  };
}) {
  const { clientId, name, rule } = input;

  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  if (!name || typeof name !== 'string') {
    throw new Error('Segment name is required and must be a string');
  }

  const requestData = {
    Name: name,
    Rule: rule,
  };

  const response = await campaignMonitorClient.post(`/segments/${clientId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Update a segment
 */
export async function updateSegment(segmentId: string, input: {
  name?: string;
  rule?: {
    subject: string;
    clauses: Array<{
      subject: string;
      operator: 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'NOT_CONTAINS' | 'STARTS_WITH' | 'ENDS_WITH' | 'GREATER_THAN' | 'LESS_THAN' | 'BEFORE' | 'AFTER' | 'IS_NULL' | 'IS_NOT_NULL';
      value?: string | number | boolean;
      values?: string[];
    }>;
  };
}) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const requestData = {
    Name: input.name,
    Rule: input.rule,
  };

  const response = await campaignMonitorClient.put(`/segments/${segmentId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Delete a segment
 */
export async function deleteSegment(segmentId: string) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const response = await campaignMonitorClient.delete(`/segments/${segmentId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get segment stats (active subscriber count)
 */
export async function getSegmentStats(segmentId: string) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/segments/${segmentId}/stats.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Add subscribers to a segment
 */
export async function addSubscribersToSegment(segmentId: string, input: {
  subscriberEmails: string[];
}) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const { subscriberEmails } = input;

  if (!Array.isArray(subscriberEmails) || subscriberEmails.length === 0) {
    throw new Error('Subscriber emails must be a non-empty array');
  }

  const requestData = {
    EmailAddresses: subscriberEmails,
  };

  const response = await campaignMonitorClient.post(`/segments/${segmentId}/members.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Remove subscribers from a segment
 */
export async function removeSubscribersFromSegment(segmentId: string, input: {
  subscriberEmails: string[];
}) {
  if (!segmentId || typeof segmentId !== 'string') {
    throw new Error('Segment ID is required and must be a string');
  }

  const { subscriberEmails } = input;

  if (!Array.isArray(subscriberEmails) || subscriberEmails.length === 0) {
    throw new Error('Subscriber emails must be a non-empty array');
  }

  const requestData = {
    EmailAddresses: subscriberEmails,
  };

  const response = await campaignMonitorClient.delete(`/segments/${segmentId}/members.json`, {
    body: JSON.stringify(requestData),
  });
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}