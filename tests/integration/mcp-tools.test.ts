/**
 * Integration tests for MCP tools
 * Tests the actual MCP tool handlers with mocked API responses
 */

import { getClientTools } from '../../src/cm/tools/clients.js';
import { getCampaignTools } from '../../src/cm/tools/campaigns.js';
import { getListTools } from '../../src/cm/tools/lists.js';
import { getSegmentTools } from '../../src/cm/tools/segments.js';
import { getTemplateTools } from '../../src/cm/tools/templates.js';
import { getReportTools } from '../../src/cm/tools/reports.js';
import { mockCampaignMonitorResponses, testHelpers, testConstants } from '../utils/test-helpers.js';
import { clientFactory, campaignFactory, listFactory, templateFactory, segmentFactory } from '../utils/mock-factories.js';
import nock from 'nock';

// Mock the fetch global for nock
global.fetch = jest.fn();

describe('MCP Tools Integration', () => {
  const baseUrl = 'https://api.createsend.com/api/v3.3';

  beforeEach(() => {
    // Setup nock
    nock.cleanAll();
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
    jest.clearAllMocks();
  });

  describe('Client Discovery Tools', () => {
    const clientTools = getClientTools();

    beforeEach(() => {
      // Mock environment variables for authentication
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should list clients successfully', async () => {
      const mockResponse = mockCampaignMonitorResponses.clients;
      const scope = nock(baseUrl)
        .get('/clients.json')
        .reply(200, mockResponse);

      const result = await clientTools['cm.list_clients'].handler({
        params: {}
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content).toHaveLength(2);
      expect(result.content[0].type).toBe('text');
      expect(result.content[0].text).toContain('Found 3 client(s)');
      expect(result.content[1].type).toBe('resource');
      expect(result.isError).toBe(false);
    });

    it('should get client lists successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.lists;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/lists.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_lists'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Lists.length} list(s)`);
      expect(result.content[1].resource.uri).toContain('Client Lists:');
      expect(result.isError).toBe(false);
    });

    it('should get client segments successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.segments;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/segments.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_segments'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Segments.length} segment(s)`);
      expect(result.isError).toBe(false);
    });

    it('should get client templates successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.templates;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/templates.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_templates'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Templates.length} template(s)`);
      expect(result.isError).toBe(false);
    });

    it('should get client draft campaigns successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.campaigns;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/drafts.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_campaigns_draft'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Campaigns.length} draft campaign(s)`);
      expect(result.isError).toBe(false);
    });

    it('should get client scheduled campaigns successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.campaigns;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/scheduled.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_campaigns_scheduled'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Campaigns.length} scheduled campaign(s)`);
      expect(result.isError).toBe(false);
    });

    it('should get client sent campaigns with filters', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.campaigns;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/campaigns.json`)
        .query({
          page: '1',
          pagesize: '1000',
          orderdirection: 'desc',
          sentFromDate: '2023-11-01',
          sentToDate: '2023-12-01',
          tags: 'newsletter,promotion'
        })
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_campaigns_sent'].handler({
        params: {
          clientId,
          page: 1,
          pagesize: 1000,
          orderdirection: 'desc',
          sentFromDate: '2023-11-01',
          sentToDate: '2023-12-01',
          tags: ['newsletter', 'promotion'],
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Campaigns.length} sent campaign(s)`);
      expect(result.isError).toBe(false);
    });

    it('should get client details successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.client;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .reply(200, mockResponse);

      const result = await clientTools['cm.client_details'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Client Details for "${mockResponse.Name}" (${mockResponse.ClientID})`);
      expect(result.content[1].resource.uri).toContain('Client Details:');
      expect(result.isError).toBe(false);
    });

    it('should handle API errors gracefully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const errorResponse = mockCampaignMonitorResponses.error;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .reply(400, errorResponse);

      const result = await clientTools['cm.client_details'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving client details');
      expect(result.content[0].text).toContain(errorResponse.Message);
      expect(result.isError).toBe(true);
    });

    it('should validate required parameters', async () => {
      const result = await clientTools['cm.client_lists'].handler({
        params: {} // Missing clientId
      });

      expect(result.content[0].text).toContain('Error retrieving client lists');
      expect(result.isError).toBe(true);
    });

    it('should handle network errors', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .replyWithError('Network error');

      const result = await clientTools['cm.client_details'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving client details');
      expect(result.isError).toBe(true);
    });
  });

  describe('Campaign Management Tools', () => {
    const campaignTools = getCampaignTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should create campaign successfully', async () => {
      const campaignData = campaignFactory.create();
      const mockResponse = campaignData;

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignData.ClientID}.json`)
        .reply(201, mockResponse);

      const result = await campaignTools['cm.create_campaign'].handler({
        params: {
          clientId: campaignData.ClientID,
          name: campaignData.Name,
          subject: campaignData.Subject,
          fromName: campaignData.FromName,
          fromEmail: campaignData.FromEmail,
          replyToEmail: campaignData.ReplyToEmail,
          htmlUrl: campaignData.HtmlUrl,
          textUrl: campaignData.TextUrl,
          listIds: campaignData.ListIDs,
          segmentIds: campaignData.SegmentIDs,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign "${campaignData.Name}" created successfully`);
      expect(result.content[1].resource.uri).toContain('Campaign:');
      expect(result.isError).toBe(false);
    });

    it('should get campaign details successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = campaignFactory.createWithStats();

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.get_campaign'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign Details for "${mockResponse.Name}" (${mockResponse.CampaignID})`);
      expect(result.content[0].text).toContain(`Status: ${mockResponse.Status}`);
      expect(result.content[1].resource.uri).toContain('Campaign Details:');
      expect(result.isError).toBe(false);
    });

    it('should update campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const updateData = campaignFactory.create({ CampaignID: campaignId });
      const mockResponse = updateData;

      const scope = nock(baseUrl)
        .put(`/campaigns/${campaignId}.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.update_campaign'].handler({
        params: {
          campaignId,
          name: updateData.Name,
          subject: updateData.Subject,
          fromName: updateData.FromName,
          fromEmail: updateData.FromEmail,
          replyToEmail: updateData.ReplyToEmail,
          htmlUrl: updateData.HtmlUrl,
          textUrl: updateData.TextUrl,
          listIds: updateData.ListIDs,
          segmentIds: updateData.SegmentIDs,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign "${updateData.Name}" updated successfully`);
      expect(result.isError).toBe(false);
    });

    it('should delete campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;

      const scope = nock(baseUrl)
        .delete(`/campaigns/${campaignId}.json`)
        .reply(200, { success: true });

      const result = await campaignTools['cm.delete_campaign'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign ${campaignId} deleted successfully`);
      expect(result.isError).toBe(false);
    });

    it('should send campaign immediately', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        CampaignID: campaignId,
        Status: 'Sent',
        SentDate: '2023-12-01T00:00:00+00:00',
        ConfirmationEmail: 'sender@example.com',
        Recipients: 100,
      };

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/send.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.send_campaign'].handler({
        params: {
          campaignId,
          confirmationEmail: 'sender@example.com',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Campaign sent successfully');
      expect(result.content[0].text).toContain('Confirmation sent to sender@example.com');
      expect(result.isError).toBe(false);
    });

    it('should schedule campaign for later', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const scheduledDate = '2023-12-15T10:00:00+00:00';
      const mockResponse = {
        CampaignID: campaignId,
        Status: 'Scheduled',
        ScheduledDate: scheduledDate,
        ConfirmationEmail: 'sender@example.com',
        Recipients: 100,
      };

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/send.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.send_campaign'].handler({
        params: {
          campaignId,
          scheduledDate,
          confirmationEmail: 'sender@example.com',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Campaign scheduled for 2023-12-15T10:00:00+00:00');
      expect(result.content[0].text).toContain('Confirmation sent to sender@example.com');
      expect(result.isError).toBe(false);
    });

    it('should send campaign preview successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const previewRecipients = ['test1@example.com', 'test2@example.com'];
      const mockResponse = {
        CampaignID: campaignId,
        SentDate: '2023-12-01T00:00:00+00:00',
        ConfirmationEmail: 'sender@example.com',
        Recipients: previewRecipients.length,
      };

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/sendpreview.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.send_preview'].handler({
        params: {
          campaignId,
          previewRecipients,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Preview sent successfully to');
      expect(result.content[0].text).toContain('test1@example.com, test2@example.com');
      expect(result.isError).toBe(false);
    });

    it('should get campaign summary successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = campaignFactory.createWithStats();

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/summary.json`)
        .reply(200, mockResponse);

      const result = await campaignTools['cm.get_campaign_summary'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign Summary: ${mockResponse.Recipients} recipients`);
      expect(result.content[0].text).toContain(`${mockResponse.TotalOpened} opens`);
      expect(result.content[0].text).toContain(`${mockResponse.Clicked} clicks`);
      expect(result.isError).toBe(false);
    });

    it('should get campaign opens with pagination', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        Opens: Array.from({ length: 10 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Date: '2023-12-01T00:00:00+00:00',
          IPAddress: '192.168.1.1',
        })),
        NumberOfPages: 2,
        Page: 1,
        PageSize: 10,
        TotalNumberOfRecords: 15,
      };

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/opens.json`)
        .query({ page: '1', pagesize: '10', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await campaignTools['cm.get_campaign_opens'].handler({
        params: {
          campaignId,
          page: 1,
          pagesize: 10,
          orderfield: 'date',
          orderdirection: 'desc',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Opens.length} opens for campaign ${campaignId}`);
      expect(result.content[1].resource.uri).toContain('Campaign Opens:');
      expect(result.isError).toBe(false);
    });

    it('should unschedule campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/unschedule.json`)
        .reply(200, { success: true });

      const result = await campaignTools['cm.unschedule_campaign'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Campaign ${campaignId} unscheduled successfully`);
      expect(result.isError).toBe(false);
    });

    it('should handle campaign validation errors', async () => {
      const campaignId = 'invalid-campaign-id';
      const errorResponse = {
        Code: '203',
        Message: 'Campaign not found',
        ResultData: null,
      };

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}.json`)
        .reply(404, errorResponse);

      const result = await campaignTools['cm.get_campaign'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving campaign details');
      expect(result.content[0].text).toContain('Campaign not found');
      expect(result.isError).toBe(true);
    });
  });

  describe('List Management Tools', () => {
    const listTools = getListTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should create list successfully', async () => {
      const listData = listFactory.create();
      const mockResponse = listData;

      const scope = nock(baseUrl)
        .post(`/lists/${listData.ClientID}.json`)
        .reply(201, mockResponse);

      const result = await listTools['cm.create_list'].handler({
        params: {
          clientId: listData.ClientID,
          name: listData.Name,
          confirmedOptIn: false,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`List "${listData.Name}" created successfully`);
      expect(result.content[1].resource.uri).toContain('List:');
      expect(result.isError).toBe(false);
    });

    it('should get list details successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const mockResponse = listFactory.create({ ListID: listId });

      const scope = nock(baseUrl)
        .get(`/lists/${listId}.json`)
        .reply(200, mockResponse);

      const result = await listTools['cm.get_list'].handler({
        params: { listId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`List Details for "${mockResponse.Name}" (${mockResponse.ListID})`);
      expect(result.content[0].text).toContain(`${mockResponse.TotalActiveSubscribers} active subscribers`);
      expect(result.isError).toBe(false);
    });

    it('should get active subscribers with pagination', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const mockResponse = {
        Results: Array.from({ length: 10 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Name: 'Test Subscriber',
          Date: '2023-12-01T00:00:00+00:00',
          State: 'Active',
        })),
        NumberOfPages: 2,
        Page: 1,
        PageSize: 10,
        TotalNumberOfRecords: 15,
      };

      const scope = nock(baseUrl)
        .get(`/lists/${listId}/active.json`)
        .query({ page: '1', pagesize: '10', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await listTools['cm.get_active_subscribers'].handler({
        params: {
          listId,
          page: 1,
          pagesize: 10,
          orderfield: 'date',
          orderdirection: 'desc',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Results.length} active subscribers for list ${listId}`);
      expect(result.content[1].resource.uri).toContain('Active Subscribers:');
      expect(result.isError).toBe(false);
    });

    it('should add subscribers successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const subscribers = [
        { EmailAddress: 'test1@example.com', Name: 'Test 1' },
        { EmailAddress: 'test2@example.com', Name: 'Test 2' },
      ];
      const mockResponse = {
        TotalUniqueEmailSubmitted: 2,
        DuplicateEmailsInSubmission: 0,
        NewEmailSubscribers: 2,
      };

      const scope = nock(baseUrl)
        .post(`/lists/${listId}/subscribe.json`)
        .reply(200, mockResponse);

      const result = await listTools['cm.add_subscribers'].handler({
        params: {
          listId,
          subscribers,
          resubscribe: false,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Added ${mockResponse.TotalUniqueEmailSubmitted} subscribers to list ${listId}`);
      expect(result.isError).toBe(false);
    });

    it('should unsubscribe subscribers successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const emailAddresses = ['test1@example.com', 'test2@example.com'];
      const mockResponse = {
        UnsubscribedEmails: emailAddresses,
      };

      const scope = nock(baseUrl)
        .post(`/lists/${listId}/unsubscribe.json`)
        .reply(200, mockResponse);

      const result = await listTools['cm.unsubscribe_subscribers'].handler({
        params: {
          listId,
          emailAddresses,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Unsubscribed ${mockResponse.UnsubscribedEmails.length} subscribers from list ${listId}`);
      expect(result.isError).toBe(false);
    });

    it('should validate email addresses', async () => {
      const mockResponse = {
        Results: [
          { EmailAddress: 'valid@example.com', Status: 'Valid' },
          { EmailAddress: 'invalid-email', Status: 'Invalid' },
        ],
      };

      const scope = nock(baseUrl)
        .post('/subscribers/validate.json')
        .reply(200, mockResponse);

      const result = await listTools['cm.validate_emails'].handler({
        params: {
          emailAddresses: ['valid@example.com', 'invalid-email'],
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Validated 2 email addresses`);
      expect(result.content[1].resource.uri).toContain('Validation Results:');
      expect(result.isError).toBe(false);
    });

    it('should handle list not found error', async () => {
      const listId = 'invalid-list-id';
      const errorResponse = {
        Code: '203',
        Message: 'List not found',
        ResultData: null,
      };

      const scope = nock(baseUrl)
        .get(`/lists/${listId}.json`)
        .reply(404, errorResponse);

      const result = await listTools['cm.get_list'].handler({
        params: { listId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving list details');
      expect(result.content[0].text).toContain('List not found');
      expect(result.isError).toBe(true);
    });
  });

  describe('Segment Management Tools', () => {
    const segmentTools = getSegmentTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should create segment successfully', async () => {
      const segmentData = segmentFactory.create();
      const mockResponse = segmentData;

      const scope = nock(baseUrl)
        .post(`/segments/${segmentData.ListID}.json`)
        .reply(201, mockResponse);

      const result = await segmentTools['cm.create_segment'].handler({
        params: {
          listId: segmentData.ListID,
          name: segmentData.Name,
          rules: segmentData.Rules,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Segment "${segmentData.Name}" created successfully`);
      expect(result.content[1].resource.uri).toContain('Segment:');
      expect(result.isError).toBe(false);
    });

    it('should get segment details successfully', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const mockResponse = segmentFactory.create({ SegmentID: segmentId });

      const scope = nock(baseUrl)
        .get(`/segments/${segmentId}.json`)
        .reply(200, mockResponse);

      const result = await segmentTools['cm.get_segment'].handler({
        params: { segmentId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Segment Details for "${mockResponse.Name}" (${mockResponse.SegmentID})`);
      expect(result.content[0].text).toContain(`${mockResponse.ActiveSubscribers} active subscribers`);
      expect(result.isError).toBe(false);
    });

    it('should get segment active subscribers', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const mockResponse = {
        Results: Array.from({ length: 5 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Name: 'Test Subscriber',
          Date: '2023-12-01T00:00:00+00:00',
          State: 'Active',
        })),
        NumberOfPages: 1,
        Page: 1,
        PageSize: 10,
        TotalNumberOfRecords: 5,
      };

      const scope = nock(baseUrl)
        .get(`/segments/${segmentId}/active.json`)
        .query({ page: '1', pagesize: '10', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await segmentTools['cm.get_segment_subscribers'].handler({
        params: {
          segmentId,
          page: 1,
          pagesize: 10,
          orderfield: 'date',
          orderdirection: 'desc',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.Results.length} active subscribers for segment ${segmentId}`);
      expect(result.content[1].resource.uri).toContain('Segment Subscribers:');
      expect(result.isError).toBe(false);
    });

    it('should test segment rules', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const mockResponse = {
        TotalActiveSubscribers: 50,
        MatchedSubscribers: 25,
        SampleResults: Array.from({ length: 5 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Name: 'Test Subscriber',
        })),
      };

      const scope = nock(baseUrl)
        .post(`/segments/${segmentId}/test.json`)
        .reply(200, mockResponse);

      const result = await segmentTools['cm.test_segment_rules'].handler({
        params: { segmentId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Segment rules matched ${mockResponse.MatchedSubscribers} out of ${mockResponse.TotalActiveSubscribers} subscribers`);
      expect(result.content[1].resource.uri).toContain('Test Results:');
      expect(result.isError).toBe(false);
    });

    it('should refresh segment successfully', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const mockResponse = segmentFactory.create({ SegmentID: segmentId });

      const scope = nock(baseUrl)
        .put(`/segments/${segmentId}.json`)
        .reply(200, mockResponse);

      const result = await segmentTools['cm.refresh_segment'].handler({
        params: { segmentId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Segment ${segmentId} refreshed successfully`);
      expect(result.content[0].text).toContain(`Now has ${mockResponse.ActiveSubscribers} active subscribers`);
      expect(result.isError).toBe(false);
    });
  });

  describe('Template Management Tools', () => {
    const templateTools = getTemplateTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should create template successfully', async () => {
      const templateData = templateFactory.create();
      const mockResponse = templateData;

      const scope = nock(baseUrl)
        .post(`/templates/${templateData.ClientID}.json`)
        .reply(201, mockResponse);

      const result = await templateTools['cm.create_template'].handler({
        params: {
          clientId: templateData.ClientID,
          name: templateData.Name,
          htmlUrl: templateData.HtmlUrl,
          zipUrl: templateData.ZipUrl,
          screenshotUrl: templateData.ScreenshotURL,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Template "${templateData.Name}" created successfully`);
      expect(result.content[1].resource.uri).toContain('Template:');
      expect(result.isError).toBe(false);
    });

    it('should get template details successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const mockResponse = templateFactory.create({ TemplateID: templateId });

      const scope = nock(baseUrl)
        .get(`/templates/${templateId}.json`)
        .reply(200, mockResponse);

      const result = await templateTools['cm.get_template'].handler({
        params: { templateId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Template Details for "${mockResponse.Name}" (${mockResponse.TemplateID})`);
      expect(result.content[1].resource.uri).toContain('Template Details:');
      expect(result.isError).toBe(false);
    });

    it('should validate template successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const mockResponse = {
        isValid: true,
        errors: [],
        warnings: [],
      };

      const scope = nock(baseUrl)
        .post(`/templates/${templateId}/validate.json`)
        .reply(200, mockResponse);

      const result = await templateTools['cm.validate_template'].handler({
        params: {
          templateId,
          htmlContent: '<html><body>Test</body></html>',
          textContent: 'Test content',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Template validation passed successfully');
      expect(result.content[1].resource.uri).toContain('Validation Result:');
      expect(result.isError).toBe(false);
    });

    it('should clone template successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = templateFactory.create({
        TemplateID: testHelpers.generateRandomUUID(),
        ClientID: clientId,
        Name: 'Cloned Template',
      });

      const scope = nock(baseUrl)
        .post(`/templates/${templateId}/clone.json`)
        .reply(200, mockResponse);

      const result = await templateTools['cm.clone_template'].handler({
        params: {
          templateId,
          name: 'Cloned Template',
          clientId,
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Template cloned successfully`);
      expect(result.content[0].text).toContain(`New template "${mockResponse.Name}" created`);
      expect(result.content[1].resource.uri).toContain('Cloned Template:');
      expect(result.isError).toBe(false);
    });

    it('should get template preview URL', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const mockResponse = {
        PreviewUrl: 'https://example.com/preview',
      };

      const scope = nock(baseUrl)
        .get(`/templates/${templateId}/preview.json`)
        .reply(200, mockResponse);

      const result = await templateTools['cm.get_template_preview'].handler({
        params: { templateId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Template preview URL: ${mockResponse.PreviewUrl}`);
      expect(result.content[1].resource.uri).toContain('Preview Info:');
      expect(result.isError).toBe(false);
    });

    it('should update template content', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const mockResponse = templateFactory.create({ TemplateID: templateId });

      const scope = nock(baseUrl)
        .put(`/templates/${templateId}/content.json`)
        .reply(200, mockResponse);

      const result = await templateTools['cm.update_template_content'].handler({
        params: {
          templateId,
          htmlUrl: 'https://example.com/new-template.html',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Template content updated successfully');
      expect(result.content[1].resource.uri).toContain('Update Result:');
      expect(result.isError).toBe(false);
    });
  });

  describe('Reporting Tools', () => {
    const reportTools = getReportTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should get campaign recipients successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        recipients: Array.from({ length: 10 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Name: 'Test Subscriber',
          Date: '2023-12-01T00:00:00+00:00',
          State: 'Active',
          Opens: 5,
          Clicks: 2,
        })),
        numberOfPages: 2,
        page: 1,
        pagesize: 10,
      };

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/recipients.json`)
        .query({ page: '1', pagesize: '10', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await reportTools['cm.get_campaign_recipients'].handler({
        params: {
          campaignId,
          page: 1,
          pagesize: 10,
          orderfield: 'date',
          orderdirection: 'desc',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Found ${mockResponse.recipients.length} recipients with activity details for campaign ${campaignId}`);
      expect(result.content[1].resource.uri).toContain('Campaign Recipients:');
      expect(result.isError).toBe(false);
    });

    it('should get campaign email client usage', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = [
        { Client: 'Gmail', Percentage: 45.5, Opens: 455 },
        { Client: 'Apple Mail', Percentage: 30.2, Opens: 302 },
        { Client: 'Outlook', Percentage: 24.3, Opens: 243 },
      ];

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/emailclientusage.json`)
        .reply(200, mockResponse);

      const result = await reportTools['cm.get_campaign_email_clients'].handler({
        params: { campaignId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Retrieved email client statistics for ${mockResponse.length} clients for campaign ${campaignId}`);
      expect(result.content[1].resource.uri).toContain('Email Client Statistics:');
      expect(result.isError).toBe(false);
    });

    it('should get client aggregate report', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = {
        Sent: 1000,
        Delivered: 950,
        Opened: 475,
        Clicked: 95,
        Bounced: 30,
        Unsubscribed: 15,
        SpamComplaints: 5,
      };

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/aggregatereport.json`)
        .query({
          sentAfter: '2023-11-01',
          sentBefore: '2023-12-01',
        })
        .reply(200, mockResponse);

      const result = await reportTools['cm.get_client_aggregate_report'].handler({
        params: {
          clientId,
          sentAfter: '2023-11-01',
          sentBefore: '2023-12-01',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Aggregate Report: ${mockResponse.Sent} sent`);
      expect(result.content[0].text).toContain(`${mockResponse.Delivered} delivered`);
      expect(result.content[0].text).toContain(`${mockResponse.Opened} opened`);
      expect(result.content[0].text).toContain(`${mockResponse.Clicked} clicked`);
      expect(result.content[1].resource.uri).toContain('Aggregate Report:');
      expect(result.isError).toBe(false);
    });

    it('should export campaign report', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        ExportID: testHelpers.generateRandomUUID(),
        Status: 'Pending',
        CreatedAt: '2023-12-01T00:00:00+00:00',
        ExpiresAt: '2023-12-02T00:00:00+00:00',
      };

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/export.json`)
        .query({
          reportType: 'summary',
          format: 'csv',
          dateFrom: '2023-11-01',
          dateTo: '2023-12-01',
        })
        .reply(200, mockResponse);

      const result = await reportTools['cm.export_campaign_report'].handler({
        params: {
          campaignId,
          reportType: 'summary',
          format: 'csv',
          dateFrom: '2023-11-01',
          dateTo: '2023-12-01',
        }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Export job created successfully with ID: ${mockResponse.ExportID}`);
      expect(result.content[0].text).toContain(`Status: ${mockResponse.Status}`);
      expect(result.content[1].resource.uri).toContain('Export Details:');
      expect(result.isError).toBe(false);
    });

    it('should get export job status', async () => {
      const exportId = testHelpers.generateRandomUUID();
      const mockResponse = {
        ExportID: exportId,
        Status: 'Completed',
        Progress: 100,
        DownloadUrl: 'https://example.com/download/export.csv',
        FileSize: 1024,
      };

      const scope = nock(baseUrl)
        .get(`/exports/${exportId}.json`)
        .reply(200, mockResponse);

      const result = await reportTools['cm.get_export_job_status'].handler({
        params: { exportId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain(`Export job ${exportId} status: ${mockResponse.Status}`);
      expect(result.content[0].text).toContain(`(${mockResponse.Progress}% complete)`);
      expect(result.content[1].resource.uri).toContain('Export Status:');
      expect(result.isError).toBe(false);
    });

    it('should handle export job not found', async () => {
      const exportId = 'invalid-export-id';
      const errorResponse = {
        Code: '203',
        Message: 'Export not found',
        ResultData: null,
      };

      const scope = nock(baseUrl)
        .get(`/exports/${exportId}.json`)
        .reply(404, errorResponse);

      const result = await reportTools['cm.get_export_job_status'].handler({
        params: { exportId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving export job status');
      expect(result.content[0].text).toContain('Export not found');
      expect(result.isError).toBe(true);
    });
  });

  describe('MCP Tool Error Handling', () => {
    const clientTools = getClientTools();

    beforeEach(() => {
      process.env.CM_API_KEY = testConstants.VALID_API_KEY;
    });

    it('should handle invalid input parameters', async () => {
      const result = await clientTools['cm.client_lists'].handler({
        params: {
          clientId: 123, // Invalid type
        }
      });

      expect(result.content[0].text).toContain('Error retrieving client lists');
      expect(result.isError).toBe(true);
    });

    it('should handle missing required parameters', async () => {
      const result = await clientTools['cm.client_lists'].handler({
        params: {} // Missing clientId
      });

      expect(result.content[0].text).toContain('Error retrieving client lists');
      expect(result.isError).toBe(true);
    });

    it('should handle API timeout errors', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/lists.json`)
        .delayConnection(10000) // 10 second delay
        .reply(200, []);

      const result = await clientTools['cm.client_lists'].handler({
        params: { clientId }
      });

      expect(result.content[0].text).toContain('Error retrieving client lists');
      expect(result.isError).toBe(true);
    });

    it('should provide helpful error messages', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const errorResponse = {
        Code: '200',
        Message: 'Internal Server Error',
        ResultData: null,
      };

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .reply(500, errorResponse);

      const result = await clientTools['cm.client_details'].handler({
        params: { clientId }
      });

      expect(scope.isDone()).toBe(true);
      expect(result.content[0].text).toContain('Error retrieving client details');
      expect(result.content[0].text).toContain('Internal Server Error');
      expect(result.isError).toBe(true);
    });
  });
});