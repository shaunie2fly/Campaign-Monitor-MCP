/**
 * Integration tests for Campaign Monitor API integration
 * Tests the actual API client behavior with mocked HTTP responses
 */

import { CampaignMonitorClient } from '../../src/cm/client.js';
import * as clientsApi from '../../src/cm/api/clients.js';
import * as campaignsApi from '../../src/cm/api/campaigns.js';
import * as listsApi from '../../src/cm/api/lists.js';
import * as segmentsApi from '../../src/cm/api/segments.js';
import * as templatesApi from '../../src/cm/api/templates.js';
import * as reportsApi from '../../src/cm/api/reports.js';
import { mockCampaignMonitorResponses, mockHttpResponses, testHelpers, testConstants } from '../utils/test-helpers.js';
import { clientFactory, campaignFactory, listFactory, templateFactory, segmentFactory } from '../utils/mock-factories.js';
import nock from 'nock';

// Mock the fetch global for nock
global.fetch = jest.fn();

describe('Campaign Monitor API Integration', () => {
  let client: CampaignMonitorClient;
  const baseUrl = 'https://api.createsend.com/api/v3.3';

  beforeEach(() => {
    client = new CampaignMonitorClient({
      baseUrl,
      timeout: 5000,
    });

    // Setup nock
    nock.cleanAll();
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
    jest.clearAllMocks();
  });

  describe('Client API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should list clients successfully', async () => {
      const mockResponse = mockCampaignMonitorResponses.clients;
      const scope = nock(baseUrl)
        .get('/clients.json')
        .reply(200, mockResponse);

      const result = await clientsApi.listClients();

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client lists successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.lists;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/lists.json`)
        .query({ page: '1', pagesize: '1000', orderfield: 'name', orderdirection: 'asc' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientLists({ clientId });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client lists with pagination', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.lists;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/lists.json`)
        .query({ page: '2', pagesize: '50', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientLists({
        clientId,
        page: 2,
        pagesize: 50,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client segments successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.segments;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/segments.json`)
        .query({ page: '1', pagesize: '1000', orderfield: 'name', orderdirection: 'asc' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientSegments({ clientId });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client templates successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.templates;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/templates.json`)
        .query({ page: '1', pagesize: '1000', orderfield: 'name', orderdirection: 'asc' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientTemplates({ clientId });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client draft campaigns successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.campaigns;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/drafts.json`)
        .query({ page: '1', pagesize: '1000' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientDrafts({ clientId });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client scheduled campaigns successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.campaigns;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/scheduled.json`)
        .query({ page: '1', pagesize: '1000' })
        .reply(200, mockResponse);

      const result = await clientsApi.getClientScheduled({ clientId });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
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

      const result = await clientsApi.getClientSent({
        clientId,
        page: 1,
        pagesize: 1000,
        orderdirection: 'desc',
        sentFromDate: '2023-11-01',
        sentToDate: '2023-12-01',
        tags: ['newsletter', 'promotion'],
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client details successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = mockCampaignMonitorResponses.client;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .reply(200, mockResponse);

      const result = await clientsApi.getClientDetails(clientId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should handle API errors gracefully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const errorResponse = mockCampaignMonitorResponses.error;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .reply(400, errorResponse);

      await expect(clientsApi.getClientDetails(clientId)).rejects.toThrow(errorResponse.Message);
      expect(scope.isDone()).toBe(true);
    });

    it('should handle network errors', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}.json`)
        .replyWithError('Network error');

      await expect(clientsApi.getClientDetails(clientId)).rejects.toThrow();
      expect(scope.isDone()).toBe(true);
    });
  });

  describe('Campaign API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should create campaign successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const campaignData = campaignFactory.create();
      const mockResponse = campaignData;

      const scope = nock(baseUrl)
        .post(`/campaigns/${clientId}.json`)
        .reply(201, mockResponse);

      const result = await campaignsApi.createCampaign({
        clientId,
        name: campaignData.Name,
        subject: campaignData.Subject,
        fromName: campaignData.FromName,
        fromEmail: campaignData.FromEmail,
        replyToEmail: campaignData.ReplyToEmail,
        htmlUrl: campaignData.HtmlUrl,
        textUrl: campaignData.TextUrl,
        listIds: campaignData.ListIDs,
        segmentIds: campaignData.SegmentIDs,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get campaign details successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = campaignFactory.createWithStats();

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}.json`)
        .reply(200, mockResponse);

      const result = await campaignsApi.getCampaignDetails(campaignId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should update campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const updateData = campaignFactory.create();
      const mockResponse = updateData;

      const scope = nock(baseUrl)
        .put(`/campaigns/${campaignId}.json`)
        .reply(200, mockResponse);

      const result = await campaignsApi.updateCampaign({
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
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should delete campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;

      const scope = nock(baseUrl)
        .delete(`/campaigns/${campaignId}.json`)
        .reply(200, { success: true });

      await campaignsApi.deleteCampaign(campaignId);

      expect(scope.isDone()).toBe(true);
    });

    it('should send campaign successfully', async () => {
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

      const result = await campaignsApi.sendCampaign({
        campaignId,
        confirmationEmail: 'sender@example.com',
        sendDate: '2023-12-01T00:00:00+00:00',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should send campaign preview successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        CampaignID: campaignId,
        SentDate: '2023-12-01T00:00:00+00:00',
        ConfirmationEmail: 'sender@example.com',
        Recipients: 5,
      };

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/sendpreview.json`)
        .reply(200, mockResponse);

      const result = await campaignsApi.sendPreview({
        campaignId,
        previewRecipients: ['recipient1@example.com', 'recipient2@example.com'],
        sendDate: '2023-12-01T00:00:00+00:00',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get campaign summary successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = campaignFactory.createWithStats();

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/summary.json`)
        .reply(200, mockResponse);

      const result = await campaignsApi.getCampaignSummary(campaignId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get campaign opens with pagination', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        Opens: Array.from({ length: 10 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Date: '2023-12-01T00:00:00+00:00',
          IPAddress: '192.168.1.1',
          UserAgent: 'Mozilla/5.0',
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

      const result = await campaignsApi.getCampaignOpens({
        campaignId,
        page: 1,
        pagesize: 10,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get campaign clicks with pagination', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = {
        Clicks: Array.from({ length: 5 }, () => ({
          EmailAddress: testHelpers.generateRandomEmail(),
          Date: '2023-12-01T00:00:00+00:00',
          URL: 'https://example.com/click',
          IPAddress: '192.168.1.1',
          UserAgent: 'Mozilla/5.0',
        })),
        NumberOfPages: 1,
        Page: 1,
        PageSize: 10,
        TotalNumberOfRecords: 5,
      };

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/clicks.json`)
        .query({ page: '1', pagesize: '10', orderfield: 'date', orderdirection: 'desc' })
        .reply(200, mockResponse);

      const result = await campaignsApi.getCampaignClicks({
        campaignId,
        page: 1,
        pagesize: 10,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should unschedule campaign successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;

      const scope = nock(baseUrl)
        .post(`/campaigns/${campaignId}/unschedule.json`)
        .reply(200, { success: true });

      await campaignsApi.unscheduleCampaign(campaignId);

      expect(scope.isDone()).toBe(true);
    });
  });

  describe('List API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should create list successfully', async () => {
      const listData = listFactory.create();
      const mockResponse = listData;

      const scope = nock(baseUrl)
        .post(`/lists/${listData.ClientID}.json`)
        .reply(201, mockResponse);

      const result = await listsApi.createList({
        clientId: listData.ClientID,
        name: listData.Name,
        confirmedOptIn: false,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get list details successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const mockResponse = listFactory.create({ ListID: listId });

      const scope = nock(baseUrl)
        .get(`/lists/${listId}.json`)
        .reply(200, mockResponse);

      const result = await listsApi.getListDetails(listId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should update list successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;
      const updateData = listFactory.create({ ListID: listId });
      const mockResponse = updateData;

      const scope = nock(baseUrl)
        .put(`/lists/${listId}.json`)
        .reply(200, mockResponse);

      const result = await listsApi.updateList({
        listId,
        name: updateData.Name,
        confirmedOptIn: false,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should delete list successfully', async () => {
      const listId = testConstants.VALID_LIST_ID;

      const scope = nock(baseUrl)
        .delete(`/lists/${listId}.json`)
        .reply(200, { success: true });

      await listsApi.deleteList(listId);

      expect(scope.isDone()).toBe(true);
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

      const result = await listsApi.getActiveSubscribers({
        listId,
        page: 1,
        pagesize: 10,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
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
        ExistingSubscribersUpdated: 0,
        InvalidEmailsSubmitted: 0,
      };

      const scope = nock(baseUrl)
        .post(`/lists/${listId}/subscribe.json`)
        .reply(200, mockResponse);

      const result = await listsApi.addSubscribers({
        listId,
        subscribers,
        resubscribe: false,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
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

      const result = await listsApi.unsubscribeSubscribers({
        listId,
        emailAddresses,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Template API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should create template successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const templateData = templateFactory.create();
      const mockResponse = templateData;

      const scope = nock(baseUrl)
        .post(`/templates/${clientId}.json`)
        .reply(201, mockResponse);

      const result = await templatesApi.createTemplate({
        clientId,
        name: templateData.Name,
        htmlUrl: templateData.HtmlUrl,
        zipUrl: templateData.ZipUrl,
        screenshotUrl: templateData.ScreenshotURL,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get template details successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const mockResponse = templateFactory.create({ TemplateID: templateId });

      const scope = nock(baseUrl)
        .get(`/templates/${templateId}.json`)
        .reply(200, mockResponse);

      const result = await templatesApi.getTemplate(templateId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should update template successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;
      const updateData = templateFactory.create({ TemplateID: templateId });
      const mockResponse = updateData;

      const scope = nock(baseUrl)
        .put(`/templates/${templateId}.json`)
        .reply(200, mockResponse);

      const result = await templatesApi.updateTemplate({
        templateId,
        name: updateData.Name,
        htmlUrl: updateData.HtmlUrl,
        zipUrl: updateData.ZipUrl,
        screenshotUrl: updateData.ScreenshotURL,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should delete template successfully', async () => {
      const templateId = testConstants.VALID_TEMPLATE_ID;

      const scope = nock(baseUrl)
        .delete(`/templates/${templateId}.json`)
        .reply(200, { success: true });

      await templatesApi.deleteTemplate(templateId);

      expect(scope.isDone()).toBe(true);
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

      const result = await templatesApi.validateTemplate({
        templateId,
        htmlContent: '<html><body>Test</body></html>',
        textContent: 'Test content',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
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

      const result = await templatesApi.cloneTemplate(templateId, {
        name: 'Cloned Template',
        clientId,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Segment API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should create segment successfully', async () => {
      const segmentData = segmentFactory.create();
      const mockResponse = segmentData;

      const scope = nock(baseUrl)
        .post(`/segments/${segmentData.ListID}.json`)
        .reply(201, mockResponse);

      const result = await segmentsApi.createSegment({
        listId: segmentData.ListID,
        name: segmentData.Name,
        rules: segmentData.Rules,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get segment details successfully', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const mockResponse = segmentFactory.create({ SegmentID: segmentId });

      const scope = nock(baseUrl)
        .get(`/segments/${segmentId}.json`)
        .reply(200, mockResponse);

      const result = await segmentsApi.getSegmentDetails(segmentId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should update segment successfully', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;
      const updateData = segmentFactory.create({ SegmentID: segmentId });
      const mockResponse = updateData;

      const scope = nock(baseUrl)
        .put(`/segments/${segmentId}.json`)
        .reply(200, mockResponse);

      const result = await segmentsApi.updateSegment({
        segmentId,
        name: updateData.Name,
        rules: updateData.Rules,
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should delete segment successfully', async () => {
      const segmentId = testConstants.VALID_SEGMENT_ID;

      const scope = nock(baseUrl)
        .delete(`/segments/${segmentId}.json`)
        .reply(200, { success: true });

      await segmentsApi.deleteSegment(segmentId);

      expect(scope.isDone()).toBe(true);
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

      const result = await segmentsApi.getSegmentActiveSubscribers({
        segmentId,
        page: 1,
        pagesize: 10,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Report API Integration', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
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

      const result = await reportsApi.getCampaignRecipients({
        campaignId,
        page: 1,
        pagesize: 10,
        orderfield: 'date',
        orderdirection: 'desc',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get campaign email client usage successfully', async () => {
      const campaignId = testConstants.VALID_CAMPAIGN_ID;
      const mockResponse = [
        { Client: 'Gmail', Version: 'Web-based', Percentage: 45.5, Opens: 455 },
        { Client: 'Apple Mail', Version: '16.0', Percentage: 30.2, Opens: 302 },
        { Client: 'Outlook', Version: '2019', Percentage: 24.3, Opens: 243 },
      ];

      const scope = nock(baseUrl)
        .get(`/campaigns/${campaignId}/emailclientusage.json`)
        .reply(200, mockResponse);

      const result = await reportsApi.getCampaignEmailClients(campaignId);

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client campaigns summary successfully', async () => {
      const clientId = testConstants.VALID_CLIENT_ID;
      const mockResponse = {
        Results: Array.from({ length: 5 }, () => campaignFactory.createWithStats()),
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 5,
      };

      const scope = nock(baseUrl)
        .get(`/clients/${clientId}/campaignssummary.json`)
        .query({
          page: '1',
          pagesize: '1000',
          orderdirection: 'desc',
          sentAfter: '2023-11-01',
          sentBefore: '2023-12-01',
        })
        .reply(200, mockResponse);

      const result = await reportsApi.getClientCampaignsSummary({
        clientId,
        page: 1,
        pagesize: 1000,
        orderdirection: 'desc',
        sentAfter: '2023-11-01',
        sentBefore: '2023-12-01',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should get client aggregate report successfully', async () => {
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

      const result = await reportsApi.getClientAggregateReport({
        clientId,
        sentAfter: '2023-11-01',
        sentBefore: '2023-12-01',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });

    it('should export campaign report successfully', async () => {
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

      const result = await reportsApi.exportCampaignReport({
        campaignId,
        reportType: 'summary',
        format: 'csv',
        dateFrom: '2023-11-01',
        dateTo: '2023-12-01',
      });

      expect(scope.isDone()).toBe(true);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('API Integration Error Handling', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should handle authentication errors', async () => {
      client.setApiKey('invalid-api-key');
      const errorResponse = mockCampaignMonitorResponses.error;

      const scope = nock(baseUrl)
        .get('/clients.json')
        .reply(401, errorResponse);

      await expect(clientsApi.listClients()).rejects.toThrow('Invalid API Key');
      expect(scope.isDone()).toBe(true);
    });

    it('should handle rate limit errors', async () => {
      const rateLimitResponse = mockCampaignMonitorResponses.rateLimitError;

      const scope = nock(baseUrl)
        .get('/clients.json')
        .reply(429, rateLimitResponse, {
          'Retry-After': '60',
        });

      await expect(clientsApi.listClients()).rejects.toThrow('Rate limit exceeded');
      expect(scope.isDone()).toBe(true);
    });

    it('should handle not found errors', async () => {
      const errorResponse = {
        Code: '203',
        Message: 'Client not found',
        ResultData: null,
      };

      const scope = nock(baseUrl)
        .get('/clients/invalid-client-id.json')
        .reply(404, errorResponse);

      await expect(clientsApi.getClientDetails('invalid-client-id')).rejects.toThrow('Client not found');
      expect(scope.isDone()).toBe(true);
    });

    it('should handle validation errors', async () => {
      const errorResponse = {
        Code: '200',
        Message: 'Invalid parameters',
        ResultData: {
          Parameter: 'email',
          Message: 'Invalid email format',
        },
      };

      const scope = nock(baseUrl)
        .post('/lists/list-id/subscribe.json')
        .reply(400, errorResponse);

      await expect(listsApi.addSubscribers({
        listId: 'list-id',
        subscribers: [{ EmailAddress: 'invalid-email' }],
      })).rejects.toThrow('Invalid parameters');
      expect(scope.isDone()).toBe(true);
    });
  });

  describe('API Integration Request Validation', () => {
    beforeEach(() => {
      client.setApiKey(testConstants.VALID_API_KEY);
    });

    it('should validate required parameters', async () => {
      // Test missing clientId
      await expect(clientsApi.getClientLists({} as any)).rejects.toThrow();
    });

    it('should validate parameter types', async () => {
      // Test invalid clientId type
      await expect(clientsApi.getClientLists({ clientId: 123 } as any)).rejects.toThrow();
    });

    it('should validate parameter formats', async () => {
      // Test invalid date format
      await expect(clientsApi.getClientSent({
        clientId: testConstants.VALID_CLIENT_ID,
        sentFromDate: 'invalid-date',
      })).rejects.toThrow();
    });

    it('should validate parameter ranges', async () => {
      // Test invalid pagesize
      await expect(clientsApi.getClientLists({
        clientId: testConstants.VALID_CLIENT_ID,
        pagesize: 0,
      })).rejects.toThrow();
    });
  });
});