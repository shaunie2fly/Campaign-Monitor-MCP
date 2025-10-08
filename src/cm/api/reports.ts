/**
 * Campaign Monitor reporting API integration
 * Handles all reporting and analytics API operations
 */

import { campaignMonitorClient } from '../client.js';
import {
  CampaignSummaryOutputSchema,
  CampaignRecipientsOutputSchema,
  CampaignEmailClientsOutputSchema,
  CampaignListsAndSegmentsOutputSchema,
  ClientCampaignsSummaryOutputSchema,
  ClientAggregateReportOutputSchema,
  ExportCampaignReportOutputSchema
} from '../../types/reports.js';

/**
 * Get campaign recipients with their activity details
 */
export async function getCampaignRecipients(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
}) {
  const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = input;

  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const queryParams = {
    page,
    pagesize,
    orderfield,
    orderdirection,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}/recipients.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignRecipientsOutputSchema.parse(data);
}

/**
 * Get campaign email client usage statistics
 */
export async function getCampaignEmailClients(campaignId: string) {
  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}/emailclientusage.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignEmailClientsOutputSchema.parse(data);
}

/**
 * Get campaign lists and segments used for sending
 */
export async function getCampaignListsAndSegments(campaignId: string) {
  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}/listsandsegments.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignListsAndSegmentsOutputSchema.parse(data);
}

/**
 * Get campaign spam complaints
 */
export async function getCampaignSpamComplaints(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date } = input;

  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const queryParams = {
    page,
    pagesize,
    orderfield,
    orderdirection,
    date,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}/spam.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return data; // Will be validated by the calling function
}

/**
 * Get campaign unsubscribes
 */
export async function getCampaignUnsubscribes(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date } = input;

  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const queryParams = {
    page,
    pagesize,
    orderfield,
    orderdirection,
    date,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}/unsubscribes.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client campaigns summary
 */
export async function getClientCampaignsSummary(input: {
  clientId: string;
  sentAfter?: string;
  sentBefore?: string;
  tags?: string[];
  page?: number;
  pagesize?: number;
  orderdirection?: 'asc' | 'desc';
}) {
  const { clientId, sentAfter, sentBefore, tags, page = 1, pagesize = 1000, orderdirection = 'desc' } = input;

  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const queryParams: Record<string, unknown> = {
    page,
    pagesize,
    orderdirection,
  };

  if (sentAfter) {
    queryParams.sentAfter = sentAfter;
  }

  if (sentBefore) {
    queryParams.sentBefore = sentBefore;
  }

  if (tags && tags.length > 0) {
    queryParams.tags = tags;
  }

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/campaignssummary.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ClientCampaignsSummaryOutputSchema.parse(data);
}

/**
 * Get client aggregate report across all campaigns
 */
export async function getClientAggregateReport(input: {
  clientId: string;
  sentAfter?: string;
  sentBefore?: string;
  tags?: string[];
}) {
  const { clientId, sentAfter, sentBefore, tags } = input;

  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const queryParams: Record<string, unknown> = {};

  if (sentAfter) {
    queryParams.sentAfter = sentAfter;
  }

  if (sentBefore) {
    queryParams.sentBefore = sentBefore;
  }

  if (tags && tags.length > 0) {
    queryParams.tags = tags;
  }

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/aggregatereport.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ClientAggregateReportOutputSchema.parse(data);
}

/**
 * Get client dashboard statistics
 */
export async function getClientDashboardStats(clientId: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/clients/${clientId}/dashboard.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client subscriber statistics
 */
export async function getClientSubscriberStats(clientId: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/clients/${clientId}/subscribersummary.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client recent activity
 */
export async function getClientRecentActivity(clientId: string, limit: number = 10) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const queryParams = { limit };
  const queryString = campaignMonitorClient.buildQueryString(queryParams);

  const response = await campaignMonitorClient.get(`/clients/${clientId}/recentactivity.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client growth statistics
 */
export async function getClientGrowthStats(clientId: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/clients/${clientId}/growth.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client list statistics
 */
export async function getClientListStats(clientId: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/clients/${clientId}/liststats.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Export campaign report data
 */
export async function exportCampaignReport(input: {
  campaignId: string;
  reportType: 'summary' | 'opens' | 'clicks' | 'recipients' | 'bounces' | 'unsubscribes' | 'spam';
  format: 'csv' | 'xlsx' | 'json';
  dateFrom?: string;
  dateTo?: string;
}) {
  const { campaignId, reportType, format, dateFrom, dateTo } = input;

  if (!campaignId || typeof campaignId !== 'string') {
    throw new Error('Campaign ID is required and must be a string');
  }

  const queryParams: Record<string, unknown> = {
    reportType,
    format,
  };

  if (dateFrom) {
    queryParams.dateFrom = dateFrom;
  }

  if (dateTo) {
    queryParams.dateTo = dateTo;
  }

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.post(`/campaigns/${campaignId}/export.json${queryString}`, {});
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return ExportCampaignReportOutputSchema.parse(data);
}

/**
 * Get export job status
 */
export async function getExportJobStatus(exportId: string) {
  if (!exportId || typeof exportId !== 'string') {
    throw new Error('Export ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/exports/${exportId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Download exported report
 */
export async function downloadExportedReport(exportId: string) {
  if (!exportId || typeof exportId !== 'string') {
    throw new Error('Export ID is required and must be a string');
  }

  const response = await campaignMonitorClient.get(`/exports/${exportId}/download.json`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}

/**
 * Get client API usage statistics
 */
export async function getClientApiUsage(clientId: string, dateFrom?: string, dateTo?: string) {
  if (!clientId || typeof clientId !== 'string') {
    throw new Error('Client ID is required and must be a string');
  }

  const queryParams: Record<string, unknown> = {};

  if (dateFrom) {
    queryParams.dateFrom = dateFrom;
  }

  if (dateTo) {
    queryParams.dateTo = dateTo;
  }

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/clients/${clientId}/apicalls.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  return data;
}