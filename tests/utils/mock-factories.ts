/**
 * Mock data factories for Campaign Monitor MCP tests
 * Provides realistic test data for all API entities
 */

import { faker } from '@faker-js/faker';
import {
  generateRandomUUID,
  generateRandomEmail,
  generateRandomTimestamp,
} from './test-helpers.js';

/**
 * Factory for creating mock client data
 */
export const clientFactory = {
  create(overrides: Partial<any> = {}) {
    return {
      ClientID: overrides.ClientID || generateRandomUUID(),
      Name: overrides.Name || faker.company.name(),
      ApiKey: overrides.ApiKey || `api-key-${faker.string.alphanumeric(32)}`,
      AccessLevel: overrides.AccessLevel || faker.helpers.arrayElement(['Full', 'Restricted', 'ReadOnly']),
      ContactEmail: overrides.ContactEmail || faker.internet.email(),
      CreatedDate: overrides.CreatedDate || faker.date.past().toISOString(),
      ModifiedDate: overrides.ModifiedDate || faker.date.recent().toISOString(),
      BillingDetails: {
        CurrentPlan: faker.helpers.arrayElement(['Basic', 'Premium', 'Enterprise']),
        Credits: faker.number.int({ min: 100, max: 10000 }),
        Currency: faker.helpers.arrayElement(['USD', 'EUR', 'GBP', 'AUD']),
        ...overrides.BillingDetails,
      },
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },
};

/**
 * Factory for creating mock campaign data
 */
export const campaignFactory = {
  create(overrides: Partial<any> = {}) {
    const campaignId = overrides.CampaignID || generateRandomUUID();
    return {
      CampaignID: campaignId,
      Name: overrides.Name || faker.commerce.productName(),
      Subject: overrides.Subject || faker.lorem.sentence(),
      FromName: overrides.FromName || faker.person.fullName(),
      FromEmail: overrides.FromEmail || faker.internet.email(),
      ReplyToEmail: overrides.ReplyToEmail || faker.internet.email(),
      HtmlUrl: overrides.HtmlUrl || faker.internet.url(),
      TextUrl: overrides.TextUrl || faker.internet.url(),
      ListIDs: overrides.ListIDs || [generateRandomUUID()],
      SegmentIDs: overrides.SegmentIDs || [],
      DateCreated: overrides.DateCreated || faker.date.past().toISOString(),
      PreviewUrl: overrides.PreviewUrl || `${faker.internet.url()}/preview/${campaignId}`,
      PreviewText: overrides.PreviewText || faker.lorem.paragraph(),
      SentDate: overrides.SentDate || faker.date.recent().toISOString(),
      TotalRecipients: overrides.TotalRecipients || faker.number.int({ min: 10, max: 10000 }),
      Status: overrides.Status || faker.helpers.arrayElement(['Draft', 'Scheduled', 'Sent', 'Paused']),
      CampaignType: overrides.CampaignType || 'Regular',
      Clicks: overrides.Clicks || faker.number.int({ min: 0, max: 1000 }),
      Opens: overrides.Opens || faker.number.int({ min: 0, max: 5000 }),
      Bounced: overrides.Bounced || faker.number.int({ min: 0, max: 100 }),
      Unsubscribed: overrides.Unsubscribed || faker.number.int({ min: 0, max: 50 }),
      SpamComplaints: overrides.SpamComplaints || faker.number.int({ min: 0, max: 10 }),
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },

  createWithStats(overrides: Partial<any> = {}) {
    const base = this.create(overrides);
    return {
      ...base,
      WebVersionURL: `${faker.internet.url()}/web/${base.CampaignID}`,
      WorldviewURL: `${faker.internet.url()}/worldview/${base.CampaignID}`,
      Forwards: faker.number.int({ min: 0, max: 100 }),
      Likes: faker.number.int({ min: 0, max: 500 }),
      WebVersionURL: `${faker.internet.url()}/web/${base.CampaignID}`,
      WorldviewURL: `${faker.internet.url()}/worldview/${base.CampaignID}`,
      ...overrides,
    };
  },
};

/**
 * Factory for creating mock list data
 */
export const listFactory = {
  create(overrides: Partial<any> = {}) {
    return {
      ListID: overrides.ListID || generateRandomUUID(),
      Name: overrides.Name || faker.commerce.department(),
      CreatedDate: overrides.CreatedDate || faker.date.past().toISOString(),
      ModifiedDate: overrides.ModifiedDate || faker.date.recent().toISOString(),
      ClientID: overrides.ClientID || generateRandomUUID(),
      TotalActiveSubscribers: overrides.TotalActiveSubscribers || faker.number.int({ min: 0, max: 50000 }),
      TotalUnsubscribed: overrides.TotalUnsubscribed || faker.number.int({ min: 0, max: 1000 }),
      TotalBounced: overrides.TotalBounced || faker.number.int({ min: 0, max: 500 }),
      TotalDeleted: overrides.TotalDeleted || faker.number.int({ min: 0, max: 100 }),
      ConfirmedOptIn: overrides.ConfirmedOptIn ?? faker.datatype.boolean(),
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },
};

/**
 * Factory for creating mock subscriber data
 */
export const subscriberFactory = {
  create(overrides: Partial<any> = {}) {
    return {
      EmailAddress: overrides.EmailAddress || faker.internet.email(),
      Name: overrides.Name || faker.person.fullName(),
      Date: overrides.Date || faker.date.recent().toISOString(),
      State: overrides.State || faker.helpers.arrayElement(['Active', 'Unsubscribed', 'Bounced', 'Deleted']),
      CustomFields: overrides.CustomFields || [],
      ReadEmails: overrides.ReadEmails || faker.number.int({ min: 0, max: 100 }),
      ClickedLinks: overrides.ClickedLinks || faker.number.int({ min: 0, max: 50 }),
      Unsubscribed: overrides.Unsubscribed || faker.datatype.boolean(),
      Bounced: overrides.Bounced || faker.datatype.boolean(),
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },

  createWithCustomFields(overrides: Partial<any> = {}) {
    const base = this.create(overrides);
    return {
      ...base,
      CustomFields: [
        {
          Key: 'FirstName',
          Value: faker.person.firstName(),
        },
        {
          Key: 'LastName',
          Value: faker.person.lastName(),
        },
        {
          Key: 'Company',
          Value: faker.company.name(),
        },
        ...overrides.CustomFields,
      ],
      ...overrides,
    };
  },
};

/**
 * Factory for creating mock template data
 */
export const templateFactory = {
  create(overrides: Partial<any> = {}) {
    const templateId = overrides.TemplateID || generateRandomUUID();
    return {
      TemplateID: templateId,
      Name: overrides.Name || faker.commerce.productName(),
      PreviewURL: overrides.PreviewURL || `${faker.internet.url()}/preview/${templateId}`,
      ScreenshotURL: overrides.ScreenshotURL || `${faker.internet.url()}/screenshot/${templateId}`,
      HtmlURL: overrides.HtmlURL || faker.internet.url(),
      ZipURL: overrides.ZipURL || `${faker.internet.url()}/download/${templateId}.zip`,
      CreatedDate: overrides.CreatedDate || faker.date.past().toISOString(),
      ClientID: overrides.ClientID || generateRandomUUID(),
      Description: overrides.Description || faker.lorem.paragraph(),
      PreviewText: overrides.PreviewText || faker.lorem.sentences(2).join(' '),
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },
};

/**
 * Factory for creating mock segment data
 */
export const segmentFactory = {
  create(overrides: Partial<any> = {}) {
    return {
      SegmentID: overrides.SegmentID || generateRandomUUID(),
      Name: overrides.Name || faker.commerce.productAdjective(),
      CreatedDate: overrides.CreatedDate || faker.date.past().toISOString(),
      ModifiedDate: overrides.ModifiedDate || faker.date.recent().toISOString(),
      ListID: overrides.ListID || generateRandomUUID(),
      ActiveSubscribers: overrides.ActiveSubscribers || faker.number.int({ min: 0, max: 5000 }),
      Rules: overrides.Rules || [
        {
          Subject: faker.helpers.arrayElement(['EmailAddress', 'Name', 'Date', 'CustomField']),
          Clauses: [
            [faker.helpers.arrayElement(['EQUALS', 'NOT_EQUALS', 'CONTAINS', 'NOT_CONTAINS', 'STARTS_WITH', 'ENDS_WITH']),
             faker.lorem.word()],
          ],
        },
      ],
      ...overrides,
    };
  },

  createMany(count: number, overrides: Partial<any> = {}) {
    return Array.from({ length: count }, () => this.create(overrides));
  },
};

/**
 * Factory for creating mock campaign activity data
 */
export const campaignActivityFactory = {
  createOpen(overrides: Partial<any> = {}) {
    return {
      EmailAddress: overrides.EmailAddress || faker.internet.email(),
      Date: overrides.Date || faker.date.recent().toISOString(),
      IPAddress: overrides.IPAddress || faker.internet.ip(),
      UserAgent: overrides.UserAgent || faker.internet.userAgent(),
      Country: overrides.Country || faker.location.countryCode(),
      City: overrides.City || faker.location.city(),
      Latitude: overrides.Latitude || faker.location.latitude(),
      Longitude: overrides.Longitude || faker.location.longitude(),
      ...overrides,
    };
  },

  createClick(overrides: Partial<any> = {}) {
    return {
      EmailAddress: overrides.EmailAddress || faker.internet.email(),
      Date: overrides.Date || faker.date.recent().toISOString(),
      URL: overrides.URL || faker.internet.url(),
      IPAddress: overrides.IPAddress || faker.internet.ip(),
      UserAgent: overrides.UserAgent || faker.internet.userAgent(),
      Country: overrides.Country || faker.location.countryCode(),
      City: overrides.City || faker.location.city(),
      Latitude: overrides.Latitude || faker.location.latitude(),
      Longitude: overrides.Longitude || faker.location.longitude(),
      ...overrides,
    };
  },

  createBounce(overrides: Partial<any> = {}) {
    return {
      EmailAddress: overrides.EmailAddress || faker.internet.email(),
      Date: overrides.Date || faker.date.recent().toISOString(),
      BounceType: overrides.BounceType || faker.helpers.arrayElement(['Hard', 'Soft']),
      Reason: overrides.Reason || faker.lorem.sentence(),
      ...overrides,
    };
  },

  createUnsubscribe(overrides: Partial<any> = {}) {
    return {
      EmailAddress: overrides.EmailAddress || faker.internet.email(),
      Date: overrides.Date || faker.date.recent().toISOString(),
      IPAddress: overrides.IPAddress || faker.internet.ip(),
      Reason: overrides.Reason || faker.lorem.sentence(),
      ...overrides,
    };
  },
};

/**
 * Factory for creating mock API responses
 */
export const apiResponseFactory = {
  createPaginatedResponse(data: any[], page: number = 1, pageSize: number = 1000) {
    return {
      Results: data,
      NumberOfPages: Math.ceil(data.length / pageSize),
      Page: page,
      PageSize: pageSize,
      TotalNumberOfRecords: data.length,
      OrderField: 'date',
      OrderDirection: 'desc',
    };
  },

  createSuccessResponse(data: any) {
    return {
      success: true,
      data,
      message: 'Operation completed successfully',
    };
  },

  createErrorResponse(message: string, code: string = 'ERROR') {
    return {
      success: false,
      error: {
        Code: code,
        Message: message,
        ResultData: null,
      },
    };
  },

  createRateLimitResponse() {
    return {
      success: false,
      error: {
        Code: '120',
        Message: 'Rate limit exceeded',
        ResultData: null,
      },
      headers: {
        'Retry-After': '60',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': (Date.now() + 60000).toString(),
      },
    };
  },
};

/**
 * Factory for creating mock MCP tool responses
 */
export const mcpResponseFactory = {
  createSuccess(text: string, resource?: any) {
    const response: any = {
      content: [
        {
          type: 'text',
          text,
        },
      ],
    };

    if (resource) {
      response.content.push({
        type: 'resource',
        resource: {
          uri: `data:text/plain;charset=utf-8,${resource.type}: ` + JSON.stringify(resource.data, null, 2),
          mimeType: 'text/plain',
        },
      });
    }

    return response;
  },

  createError(text: string) {
    return {
      content: [
        {
          type: 'text',
          text,
        },
      ],
      isError: true,
    };
  },

  createPaginated(text: string, data: any[], pagination: any) {
    return {
      content: [
        {
          type: 'text',
          text,
        },
        {
          type: 'resource',
          resource: {
            uri: `data:text/plain;charset=utf-8,Data: ` + JSON.stringify(data, null, 2),
            mimeType: 'text/plain',
          },
        },
        {
          type: 'resource',
          resource: {
            uri: `data:text/plain;charset=utf-8,Pagination: ` + JSON.stringify(pagination, null, 2),
            mimeType: 'text/plain',
          },
        },
      ],
    };
  },
};