/**
 * Campaign Monitor campaign API integration
 * Handles all campaign-related API operations
 */

import { campaignMonitorClient } from '../client.js';
import {
  CreateCampaignDraftInputSchema,
  CreateCampaignDraftOutputSchema,
  CreateCampaignFromTemplateInputSchema,
  PreviewCampaignInputSchema,
  PreviewCampaignOutputSchema,
  SendCampaignInputSchema,
  SendCampaignOutputSchema,
  UnscheduleCampaignInputSchema,
  UnscheduleCampaignOutputSchema,
  DeleteCampaignInputSchema,
  DeleteCampaignOutputSchema,
  CampaignDetailsOutputSchema,
  CampaignSummaryInputSchema,
  CampaignSummaryOutputSchema,
  CampaignActivityInputSchema,
  CampaignOpensOutputSchema,
  CampaignClicksOutputSchema,
  CampaignBouncesOutputSchema,
  CampaignDetailsOutput,
  CampaignRecipientsOutputSchema,
  CampaignUnsubscribesOutputSchema,
  CampaignSpamComplaintsOutputSchema,
  CampaignEmailClientsOutputSchema,
  CampaignListsAndSegmentsOutputSchema,
} from '../../types/campaigns.js';

/**
 * Create a new draft campaign from HTML content
 */
/**
 * Create campaign draft (alias)
 */
export async function createCampaign(input: {
  clientId: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  replyTo?: string;
  htmlUrl: string;
  textUrl?: string;
  listIds?: string[];
  segmentIds?: string[];
  inlineCss?: boolean;
}) {
  return createCampaignDraft(input);
}

/**
 * Create campaign draft from HTML URL
 */
export async function createCampaignDraft(input: {
  clientId: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  replyTo?: string;
  htmlUrl: string;
  textUrl?: string;
  listIds?: string[];
  segmentIds?: string[];
  inlineCss?: boolean;
}) {
  // Validate input
  const validatedInput = CreateCampaignDraftInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    Name: validatedInput.name,
    Subject: validatedInput.subject,
    FromName: validatedInput.fromName,
    FromEmail: validatedInput.fromEmail,
    ReplyTo: validatedInput.replyTo,
    HtmlUrl: validatedInput.htmlUrl,
    TextUrl: validatedInput.textUrl,
    ListIDs: validatedInput.listIds || [],
    SegmentIDs: validatedInput.segmentIds || [],
    InlineCss: validatedInput.inlineCss,
  };

  const response = await campaignMonitorClient.post(`/campaigns/${validatedInput.clientId}.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CreateCampaignDraftOutputSchema.parse(data);
}

/**
 * Create a new draft campaign from an existing template
 */
export async function createCampaignFromTemplate(input: {
  clientId: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  replyTo?: string;
  templateId: string;
  templateContent: Record<string, unknown>;
  listIds?: string[];
  segmentIds?: string[];
}) {
  // Validate input
  const validatedInput = CreateCampaignFromTemplateInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    Name: validatedInput.name,
    Subject: validatedInput.subject,
    FromName: validatedInput.fromName,
    FromEmail: validatedInput.fromEmail,
    ReplyTo: validatedInput.replyTo,
    TemplateID: validatedInput.templateId,
    TemplateContent: validatedInput.templateContent,
    ListIDs: validatedInput.listIds || [],
    SegmentIDs: validatedInput.segmentIds || [],
  };

  const response = await campaignMonitorClient.post(`/campaigns/${validatedInput.clientId}/fromtemplate.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CreateCampaignDraftOutputSchema.parse(data);
}

/**
 * Send test preview emails (alias)
 */
export async function sendPreview(input: {
  campaignId: string;
  recipients: string[];
}) {
  return previewCampaign(input);
}

/**
 * Get campaign details
 */
export async function getCampaignDetails(campaignId: string): Promise<CampaignDetailsOutput> {
  const response = await campaignMonitorClient.get(`/campaigns/${campaignId}.json`);
  const data = campaignMonitorClient.handleResponse(response);
  return CampaignDetailsOutputSchema.parse(data);
}

/**
 * Update campaign details
 */
export async function updateCampaign(campaignId: string, updates: {
  name?: string;
  subject?: string;
  fromName?: string;
  fromEmail?: string;
  replyTo?: string;
}): Promise<CampaignDetailsOutput> {
  const response = await campaignMonitorClient.put(`/campaigns/${campaignId}.json`, updates);
  const data = campaignMonitorClient.handleResponse(response);
  return CampaignDetailsOutputSchema.parse(data);
}

/**
 * Send test preview emails for a campaign
 */
export async function previewCampaign(input: {
  campaignId: string;
  recipients: string[];
}) {
  // Validate input
  const validatedInput = PreviewCampaignInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    PreviewRecipients: validatedInput.recipients,
  };

  const response = await campaignMonitorClient.post(`/campaigns/${validatedInput.campaignId}/sendpreview.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return PreviewCampaignOutputSchema.parse(data);
}

/**
 * Send campaign immediately or schedule for future delivery
 */
export async function sendCampaign(input: {
  campaignId: string;
  confirmationEmail: string;
  sendDate?: string;
}) {
  // Validate input
  const validatedInput = SendCampaignInputSchema.parse(input);

  // Prepare API request data
  const requestData = {
    ConfirmationEmail: validatedInput.confirmationEmail,
    SendDate: validatedInput.sendDate || 'Immediately',
  };

  const response = await campaignMonitorClient.post(`/campaigns/${validatedInput.campaignId}/send.json`, requestData);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return SendCampaignOutputSchema.parse(data);
}

/**
 * Remove scheduled campaign from queue
 */
export async function unscheduleCampaign(input: {
  campaignId: string;
}) {
  // Validate input
  const validatedInput = UnscheduleCampaignInputSchema.parse(input);

  const response = await campaignMonitorClient.post(`/campaigns/${validatedInput.campaignId}/unschedule.json`, {});
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return UnscheduleCampaignOutputSchema.parse(data);
}

/**
 * Delete a campaign (draft or sent)
 */
export async function deleteCampaign(input: {
  campaignId: string;
}) {
  // Validate input
  const validatedInput = DeleteCampaignInputSchema.parse(input);

  const response = await campaignMonitorClient.delete(`/campaigns/${validatedInput.campaignId}.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return DeleteCampaignOutputSchema.parse(data);
}

/**
 * Get comprehensive campaign performance summary
 */
export async function getCampaignSummary(input: {
  campaignId: string;
}) {
  // Validate input
  const validatedInput = CampaignSummaryInputSchema.parse(input);

  const response = await campaignMonitorClient.get(`/campaigns/${validatedInput.campaignId}/summary.json`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignSummaryOutputSchema.parse(data);
}

/**
 * Get detailed open activity for a campaign
 */
export async function getCampaignOpens(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  // Validate input
  const validatedInput = CampaignActivityInputSchema.parse(input);

  // Prepare query parameters
  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
    orderfield: validatedInput.orderfield,
    orderdirection: validatedInput.orderdirection,
    date: validatedInput.date,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${validatedInput.campaignId}/opens.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignOpensOutputSchema.parse(data);
}

/**
 * Get detailed click activity for a campaign
 */
export async function getCampaignClicks(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  // Validate input
  const validatedInput = CampaignActivityInputSchema.parse(input);

  // Prepare query parameters
  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
    orderfield: validatedInput.orderfield,
    orderdirection: validatedInput.orderdirection,
    date: validatedInput.date,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${validatedInput.campaignId}/clicks.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignClicksOutputSchema.parse(data);
}

/**
 * Get bounce information for a campaign
 */
export async function getCampaignBounces(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  // Validate input
  const validatedInput = CampaignActivityInputSchema.parse(input);

  // Prepare query parameters
  const queryParams = {
    page: validatedInput.page,
    pagesize: validatedInput.pagesize,
    orderfield: validatedInput.orderfield,
    orderdirection: validatedInput.orderdirection,
    date: validatedInput.date,
  };

  const queryString = campaignMonitorClient.buildQueryString(queryParams);
  const response = await campaignMonitorClient.get(`/campaigns/${validatedInput.campaignId}/bounces.json${queryString}`);
  const data = campaignMonitorClient.handleResponse(response);

  // Parse and validate response
  return CampaignBouncesOutputSchema.parse(data);
}

/**
 * Get campaign recipients list
 */
export async function getCampaignRecipients(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'list';
  orderdirection?: 'asc' | 'desc';
}) {
  // Validate input
  const { campaignId, page = 1, pagesize = 1000, orderfield = 'email', orderdirection = 'asc' } = input;

  // Prepare query parameters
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
 * Get campaign unsubscribes
 */
export async function getCampaignUnsubscribes(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'list' | 'date';
  orderdirection?: 'asc' | 'desc';
  date?: string;
}) {
  const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'asc', date } = input;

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

  // Parse and validate response
  return CampaignUnsubscribesOutputSchema.parse(data);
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

  return data;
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
 * Get campaign lists and segments used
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