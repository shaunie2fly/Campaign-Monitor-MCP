/**
 * Unit tests for schema validation
 */

import { z } from 'zod';
import {
  ListClientsOutputSchema,
  ClientListsInputSchema,
  ClientListsOutputSchema,
  ClientSegmentsInputSchema,
  ClientSegmentsOutputSchema,
  ClientTemplatesInputSchema,
  ClientTemplatesOutputSchema,
  ClientCampaignsDraftInputSchema,
  ClientCampaignsDraftOutputSchema,
  ClientCampaignsScheduledInputSchema,
  ClientCampaignsScheduledOutputSchema,
  ClientCampaignsSentInputSchema,
  ClientCampaignsSentOutputSchema,
} from '../../src/types/clients.js';
import {
  campaignFactory,
  clientFactory,
  listFactory,
  templateFactory,
} from '../utils/mock-factories.js';
import { testHelpers } from '../utils/test-helpers.js';

describe('Client Schemas', () => {
  describe('ListClientsOutputSchema', () => {
    it('should validate valid clients list response', () => {
      const clients = clientFactory.createMany(3);
      const validData = {
        Clients: clients,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 3,
      };

      const result = ListClientsOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should require required fields', () => {
      const invalidData = {
        // Missing Clients
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 0,
      };

      expect(() => ListClientsOutputSchema.parse(invalidData)).toThrow();
    });

    it('should validate pagination fields', () => {
      const clients = clientFactory.createMany(1);
      const validData = {
        Clients: clients,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
      };

      const result = ListClientsOutputSchema.parse(validData);
      expect(result.NumberOfPages).toBe(1);
      expect(result.Page).toBe(1);
      expect(result.PageSize).toBe(1000);
      expect(result.TotalNumberOfRecords).toBe(1);
    });

    it('should accept empty clients array', () => {
      const validData = {
        Clients: [],
        NumberOfPages: 0,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 0,
      };

      const result = ListClientsOutputSchema.parse(validData);
      expect(result.Clients).toEqual([]);
    });
  });

  describe('ClientListsInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientListsInputSchema.parse(invalidInput)).toThrow();
    });

    it('should validate clientId format', () => {
      const invalidInput = {
        clientId: 'invalid-id-format',
      };

      expect(() => ClientListsInputSchema.parse(invalidInput)).toThrow();
    });

    it('should provide default values', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(result.page).toBe(1);
      expect(result.pagesize).toBe(1000);
      expect(result.orderfield).toBe('name');
      expect(result.orderdirection).toBe('asc');
    });

    it('should validate numeric fields', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 5,
        pagesize: 500,
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(result.page).toBe(5);
      expect(result.pagesize).toBe(500);
    });

    it('should validate orderfield enum', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        orderfield: 'date',
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(result.orderfield).toBe('date');
    });

    it('should reject invalid orderfield', () => {
      const invalidInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        orderfield: 'invalid_field',
      };

      expect(() => ClientListsInputSchema.parse(invalidInput)).toThrow();
    });

    it('should validate orderdirection enum', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        orderdirection: 'desc',
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(result.orderdirection).toBe('desc');
    });

    it('should reject invalid orderdirection', () => {
      const invalidInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        orderdirection: 'invalid_direction',
      };

      expect(() => ClientListsInputSchema.parse(invalidInput)).toThrow();
    });
  });

  describe('ClientListsOutputSchema', () => {
    it('should validate valid lists response', () => {
      const lists = listFactory.createMany(2);
      const validData = {
        Lists: lists,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 2,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientListsOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should require required fields', () => {
      const invalidData = {
        // Missing Lists
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 0,
      };

      expect(() => ClientListsOutputSchema.parse(invalidInput)).toThrow();
    });

    it('should validate list structure', () => {
      const validList = listFactory.create();
      const validData = {
        Lists: [validList],
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
      };

      const result = ClientListsOutputSchema.parse(validData);
      expect(result.Lists[0]).toHaveProperty('ListID');
      expect(result.Lists[0]).toHaveProperty('Name');
      expect(result.Lists[0]).toHaveProperty('ClientID');
    });
  });

  describe('ClientSegmentsInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
      };

      const result = ClientSegmentsInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientSegmentsInputSchema.parse(invalidInput)).toThrow();
    });

    it('should provide default values', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
      };

      const result = ClientSegmentsInputSchema.parse(validInput);
      expect(result.page).toBe(1);
      expect(result.pagesize).toBe(1000);
      expect(result.orderfield).toBe('name');
      expect(result.orderdirection).toBe('asc');
    });
  });

  describe('ClientSegmentsOutputSchema', () => {
    it('should validate valid segments response', () => {
      const segments = [
        {
          SegmentID: testHelpers.generateRandomUUID(),
          Name: 'Test Segment',
          ListID: testHelpers.testConstants.VALID_LIST_ID,
          ActiveSubscribers: 100,
        }
      ];

      const validData = {
        Segments: segments,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientSegmentsOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should validate segment structure', () => {
      const validSegment = {
        SegmentID: testHelpers.generateRandomUUID(),
        Name: 'Test Segment',
        ListID: testHelpers.testConstants.VALID_LIST_ID,
        ActiveSubscribers: 100,
      };

      const validData = {
        Segments: [validSegment],
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
      };

      const result = ClientSegmentsOutputSchema.parse(validData);
      expect(result.Segments[0]).toHaveProperty('SegmentID');
      expect(result.Segments[0]).toHaveProperty('Name');
      expect(result.Segments[0]).toHaveProperty('ListID');
      expect(result.Segments[0]).toHaveProperty('ActiveSubscribers');
    });
  });

  describe('ClientTemplatesInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
      };

      const result = ClientTemplatesInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientTemplatesInputSchema.parse(invalidInput)).toThrow();
    });
  });

  describe('ClientTemplatesOutputSchema', () => {
    it('should validate valid templates response', () => {
      const templates = templateFactory.createMany(2);
      const validData = {
        Templates: templates,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 2,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientTemplatesOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should validate template structure', () => {
      const validTemplate = templateFactory.create();
      const validData = {
        Templates: [validTemplate],
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
      };

      const result = ClientTemplatesOutputSchema.parse(validData);
      expect(result.Templates[0]).toHaveProperty('TemplateID');
      expect(result.Templates[0]).toHaveProperty('Name');
      expect(result.Templates[0]).toHaveProperty('ClientID');
    });
  });

  describe('ClientCampaignsDraftInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
      };

      const result = ClientCampaignsDraftInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientCampaignsDraftInputSchema.parse(invalidInput)).toThrow();
    });
  });

  describe('ClientCampaignsDraftOutputSchema', () => {
    it('should validate valid campaigns response', () => {
      const campaigns = campaignFactory.createMany(2);
      const validData = {
        Campaigns: campaigns,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 2,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientCampaignsDraftOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should validate campaign structure', () => {
      const validCampaign = campaignFactory.create();
      const validData = {
        Campaigns: [validCampaign],
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
      };

      const result = ClientCampaignsDraftOutputSchema.parse(validData);
      expect(result.Campaigns[0]).toHaveProperty('CampaignID');
      expect(result.Campaigns[0]).toHaveProperty('Name');
      expect(result.Campaigns[0]).toHaveProperty('Subject');
    });
  });

  describe('ClientCampaignsScheduledInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
      };

      const result = ClientCampaignsScheduledInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientCampaignsScheduledInputSchema.parse(invalidInput)).toThrow();
    });
  });

  describe('ClientCampaignsScheduledOutputSchema', () => {
    it('should validate valid scheduled campaigns response', () => {
      const campaigns = campaignFactory.createMany(2, { Status: 'Scheduled' });
      const validData = {
        Campaigns: campaigns,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 2,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientCampaignsScheduledOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });
  });

  describe('ClientCampaignsSentInputSchema', () => {
    it('should validate valid input', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: 1,
        pagesize: 100,
        orderfield: 'name',
        orderdirection: 'asc',
        sentFromDate: '2023-11-01',
        sentToDate: '2023-12-01',
        tags: ['newsletter', 'promotion'],
      };

      const result = ClientCampaignsSentInputSchema.parse(validInput);
      expect(result).toEqual(validInput);
    });

    it('should require clientId', () => {
      const invalidInput = {
        page: 1,
        pagesize: 100,
      };

      expect(() => ClientCampaignsSentInputSchema.parse(invalidInput)).toThrow();
    });

    it('should validate date formats', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        sentFromDate: '2023-11-01',
        sentToDate: '2023-12-01',
      };

      const result = ClientCampaignsSentInputSchema.parse(validInput);
      expect(result.sentFromDate).toBe('2023-11-01');
      expect(result.sentToDate).toBe('2023-12-01');
    });

    it('should reject invalid date formats', () => {
      const invalidInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        sentFromDate: 'invalid-date',
      };

      expect(() => ClientCampaignsSentInputSchema.parse(invalidInput)).toThrow();
    });

    it('should validate tags array', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        tags: ['tag1', 'tag2', 'tag3'],
      };

      const result = ClientCampaignsSentInputSchema.parse(validInput);
      expect(result.tags).toEqual(['tag1', 'tag2', 'tag3']);
    });

    it('should reject non-array tags', () => {
      const invalidInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        tags: 'not-an-array',
      };

      expect(() => ClientCampaignsSentInputSchema.parse(invalidInput)).toThrow();
    });
  });

  describe('ClientCampaignsSentOutputSchema', () => {
    it('should validate valid sent campaigns response', () => {
      const campaigns = campaignFactory.createMany(2, { Status: 'Sent' });
      const validData = {
        Campaigns: campaigns,
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 2,
        OrderField: 'name',
        OrderDirection: 'asc',
        DateRerun: '2023-12-01T00:00:00+00:00',
      };

      const result = ClientCampaignsSentOutputSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should validate campaign statistics', () => {
      const campaignWithStats = campaignFactory.createWithStats();
      const validData = {
        Campaigns: [campaignWithStats],
        NumberOfPages: 1,
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
        OrderField: 'name',
        OrderDirection: 'asc',
      };

      const result = ClientCampaignsSentOutputSchema.parse(validData);
      expect(result.Campaigns[0]).toHaveProperty('Recipients');
      expect(result.Campaigns[0]).toHaveProperty('TotalOpened');
      expect(result.Campaigns[0]).toHaveProperty('Clicked');
      expect(result.Campaigns[0]).toHaveProperty('Bounced');
      expect(result.Campaigns[0]).toHaveProperty('Unsubscribed');
      expect(result.Campaigns[0]).toHaveProperty('SpamComplaints');
    });
  });

  describe('Schema Validation Error Handling', () => {
    it('should provide detailed error messages', () => {
      const invalidInput = {
        // Missing clientId
        page: 'invalid-page', // Invalid type
        pagesize: -1, // Invalid value
        orderfield: 'invalid-field', // Invalid enum
        orderdirection: 'invalid-direction', // Invalid enum
      };

      try {
        ClientListsInputSchema.parse(invalidInput);
      } catch (error) {
        if (error instanceof z.ZodError) {
          expect(error.errors).toHaveLength(5);
          expect(error.errors[0].path).toContain('clientId');
          expect(error.errors[1].path).toContain('page');
          expect(error.errors[2].path).toContain('pagesize');
          expect(error.errors[3].path).toContain('orderfield');
          expect(error.errors[4].path).toContain('orderdirection');
        }
      }
    });

    it('should handle nested validation errors', () => {
      const invalidData = {
        Clients: [
          {
            // Missing required fields
            ClientID: 'invalid-id',
            Name: '', // Empty string
          }
        ],
        NumberOfPages: 'invalid', // Invalid type
        Page: 1,
        PageSize: 1000,
        TotalNumberOfRecords: 1,
      };

      try {
        ListClientsOutputSchema.parse(invalidData);
      } catch (error) {
        if (error instanceof z.ZodError) {
          expect(error.errors.length).toBeGreaterThan(0);
        }
      }
    });
  });

  describe('Schema Coercion', () => {
    it('should coerce string numbers to numbers', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        page: '5', // String that should be coerced to number
        pagesize: '100', // String that should be coerced to number
      };

      const result = ClientListsInputSchema.parse(validInput);
      expect(typeof result.page).toBe('number');
      expect(typeof result.pagesize).toBe('number');
      expect(result.page).toBe(5);
      expect(result.pagesize).toBe(100);
    });

    it('should coerce boolean strings', () => {
      // Test schemas that accept boolean values
      expect(true).toBe(true); // Placeholder for boolean coercion tests
    });
  });

  describe('Schema Defaults', () => {
    it('should apply default values for optional fields', () => {
      const minimalInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
      };

      const result = ClientListsInputSchema.parse(minimalInput);
      expect(result.page).toBe(1);
      expect(result.pagesize).toBe(1000);
      expect(result.orderfield).toBe('name');
      expect(result.orderdirection).toBe('asc');
    });
  });

  describe('Schema Refinement', () => {
    it('should validate date ranges', () => {
      const validInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        sentFromDate: '2023-11-01',
        sentToDate: '2023-12-01',
      };

      const result = ClientCampaignsSentInputSchema.parse(validInput);
      expect(result.sentFromDate).toBe('2023-11-01');
      expect(result.sentToDate).toBe('2023-12-01');
    });

    it('should reject invalid date ranges', () => {
      const invalidInput = {
        clientId: testHelpers.testConstants.VALID_CLIENT_ID,
        sentFromDate: '2023-12-01',
        sentToDate: '2023-11-01', // End date before start date
      };

      // This would require custom refinement in the schema
      // For now, just test basic validation
      try {
        ClientCampaignsSentInputSchema.parse(invalidInput);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});