/**
 * Test utilities and helpers for Campaign Monitor MCP tests
 * Provides common testing patterns, mock data, and helper functions
 */

import { randomBytes } from 'crypto';
import { CampaignMonitorClient } from '../../src/cm/client.js';

/**
 * Generate random string for testing
 */
export function generateRandomString(length: number = 10): string {
  return randomBytes(Math.ceil(length / 2))
    .toString('hex')
    .slice(0, length);
}

/**
 * Generate random email address for testing
 */
export function generateRandomEmail(): string {
  const username = generateRandomString(8);
  const domain = generateRandomString(6);
  return `${username}@${domain}.test`;
}

/**
 * Generate random UUID for testing
 */
export function generateRandomUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = randomBytes(1)[0] % 16;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generate random timestamp
 */
export function generateRandomTimestamp(past: boolean = true): number {
  const now = Date.now();
  const range = past ? -86400000 * 365 : 86400000 * 30; // Past year or future month
  return now + Math.floor(Math.random() * range);
}

/**
 * Mock Campaign Monitor client responses
 */
export const mockCampaignMonitorResponses = {
  // Client responses
  client: {
    ClientID: generateRandomUUID(),
    Name: `Test Client ${generateRandomString(5)}`,
    ApiKey: `test-api-key-${generateRandomString(16)}`,
    AccessLevel: 'Full',
    ContactEmail: generateRandomEmail(),
    CreatedDate: '2023-01-01T00:00:00+00:00',
    ModifiedDate: '2023-12-01T00:00:00+00:00',
    BillingDetails: {
      CurrentPlan: 'Basic',
      Credits: 1000,
      Currency: 'USD',
    },
  },

  clients: {
    Clients: Array.from({ length: 3 }, () => mockCampaignMonitorResponses.client),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 3,
  },

  // Campaign responses
  campaign: {
    CampaignID: generateRandomUUID(),
    Name: `Test Campaign ${generateRandomString(5)}`,
    Subject: `Test Subject ${generateRandomString(8)}`,
    FromName: 'Test Sender',
    FromEmail: generateRandomEmail(),
    ReplyToEmail: generateRandomEmail(),
    HtmlUrl: 'https://example.com/template.html',
    TextUrl: 'https://example.com/template.txt',
    ListIDs: [generateRandomUUID()],
    SegmentIDs: [],
    DateCreated: '2023-12-01T00:00:00+00:00',
    PreviewUrl: 'https://example.com/preview',
    PreviewText: 'Test preview text',
    SentDate: '2023-12-01T01:00:00+00:00',
    TotalRecipients: 100,
    Status: 'Sent',
  },

  campaigns: {
    Campaigns: Array.from({ length: 5 }, () => mockCampaignMonitorResponses.campaign),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 5,
  },

  // List responses
  list: {
    ListID: generateRandomUUID(),
    Name: `Test List ${generateRandomString(5)}`,
    CreatedDate: '2023-01-01T00:00:00+00:00',
    ModifiedDate: '2023-12-01T00:00:00+00:00',
    ClientID: generateRandomUUID(),
    TotalActiveSubscribers: 500,
    TotalUnsubscribed: 10,
    TotalBounced: 5,
    TotalDeleted: 2,
  },

  lists: {
    Lists: Array.from({ length: 3 }, () => mockCampaignMonitorResponses.list),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 3,
  },

  // Subscriber responses
  subscriber: {
    EmailAddress: generateRandomEmail(),
    Name: 'Test Subscriber',
    Date: '2023-12-01T00:00:00+00:00',
    State: 'Active',
    CustomFields: [],
  },

  subscribers: {
    Results: Array.from({ length: 10 }, () => mockCampaignMonitorResponses.subscriber),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 10,
    OrderField: 'date',
    OrderDirection: 'desc',
  },

  // Template responses
  template: {
    TemplateID: generateRandomUUID(),
    Name: `Test Template ${generateRandomString(5)}`,
    PreviewURL: 'https://example.com/preview',
    ScreenshotURL: 'https://example.com/screenshot',
    HtmlURL: 'https://example.com/template.html',
    ZipURL: 'https://example.com/template.zip',
    CreatedDate: '2023-01-01T00:00:00+00:00',
    ClientID: generateRandomUUID(),
  },

  templates: {
    Templates: Array.from({ length: 3 }, () => mockCampaignMonitorResponses.template),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 3,
  },

  // Segment responses
  segment: {
    SegmentID: generateRandomUUID(),
    Name: `Test Segment ${generateRandomString(5)}`,
    CreatedDate: '2023-01-01T00:00:00+00:00',
    ModifiedDate: '2023-12-01T00:00:00+00:00',
    ListID: generateRandomUUID(),
    ActiveSubscribers: 50,
    Rules: [
      {
        Subject: 'EmailAddress',
        Clauses: [
          ['CONTAINS', '@example.com'],
        ],
      },
    ],
  },

  segments: {
    Segments: Array.from({ length: 2 }, () => mockCampaignMonitorResponses.segment),
    NumberOfPages: 1,
    Page: 1,
    PageSize: 1000,
    TotalNumberOfRecords: 2,
  },

  // Campaign summary responses
  campaignSummary: {
    CampaignID: generateRandomUUID(),
    Name: mockCampaignMonitorResponses.campaign.Name,
    Subject: mockCampaignMonitorResponses.campaign.Subject,
    FromName: mockCampaignMonitorResponses.campaign.FromName,
    FromEmail: mockCampaignMonitorResponses.campaign.FromEmail,
    SentDate: '2023-12-01T01:00:00+00:00',
    TotalRecipients: 100,
    TotalOpened: 80,
    TotalClicked: 30,
    TotalBounced: 5,
    TotalUnsubscribed: 2,
    TotalSpamComplaints: 1,
    WebVersionURL: 'https://example.com/web-version',
    WorldviewURL: 'https://example.com/worldview',
  },

  // Error responses
  error: {
    Code: '1',
    Message: 'Invalid API Key',
    ResultData: null,
  },

  rateLimitError: {
    Code: '120',
    Message: 'Rate limit exceeded',
    ResultData: null,
  },
};

/**
 * Mock HTTP responses for different scenarios
 */
export const mockHttpResponses = {
  success: {
    status: 200,
    statusText: 'OK',
    headers: {
      'content-type': 'application/json',
      'x-rate-limit-remaining': '119',
      'x-rate-limit-reset': '1640995200',
    },
    data: mockCampaignMonitorResponses.clients,
  },

  created: {
    status: 201,
    statusText: 'Created',
    headers: {
      'content-type': 'application/json',
      'location': '/api/v3/clients/123',
    },
    data: mockCampaignMonitorResponses.client,
  },

  badRequest: {
    status: 400,
    statusText: 'Bad Request',
    headers: {
      'content-type': 'application/json',
    },
    data: mockCampaignMonitorResponses.error,
  },

  unauthorized: {
    status: 401,
    statusText: 'Unauthorized',
    headers: {
      'content-type': 'application/json',
    },
    data: {
      Code: '40',
      Message: 'Unauthorized',
      ResultData: null,
    },
  },

  rateLimited: {
    status: 429,
    statusText: 'Too Many Requests',
    headers: {
      'content-type': 'application/json',
      'retry-after': '60',
    },
    data: mockCampaignMonitorResponses.rateLimitError,
  },

  serverError: {
    status: 500,
    statusText: 'Internal Server Error',
    headers: {
      'content-type': 'application/json',
    },
    data: {
      Code: '200',
      Message: 'Internal Server Error',
      ResultData: null,
    },
  },

  networkError: new Error('Network error'),
  timeoutError: new Error('Request timeout'),
};

/**
 * Test data generators for different scenarios
 */
export const testDataGenerators = {
  /**
   * Generate test client data
   */
  client(overrides: Partial<typeof mockCampaignMonitorResponses.client> = {}) {
    return {
      ...mockCampaignMonitorResponses.client,
      ...overrides,
    };
  },

  /**
   * Generate test campaign data
   */
  campaign(overrides: Partial<typeof mockCampaignMonitorResponses.campaign> = {}) {
    return {
      ...mockCampaignMonitorResponses.campaign,
      ...overrides,
    };
  },

  /**
   * Generate test list data
   */
  list(overrides: Partial<typeof mockCampaignMonitorResponses.list> = {}) {
    return {
      ...mockCampaignMonitorResponses.list,
      ...overrides,
    };
  },

  /**
   * Generate test subscriber data
   */
  subscriber(overrides: Partial<typeof mockCampaignMonitorResponses.subscriber> = {}) {
    return {
      ...mockCampaignMonitorResponses.subscriber,
      ...overrides,
    };
  },

  /**
   * Generate test template data
   */
  template(overrides: Partial<typeof mockCampaignMonitorResponses.template> = {}) {
    return {
      ...mockCampaignMonitorResponses.template,
      ...overrides,
    };
  },

  /**
   * Generate test segment data
   */
  segment(overrides: Partial<typeof mockCampaignMonitorResponses.segment> = {}) {
    return {
      ...mockCampaignMonitorResponses.segment,
      ...overrides,
    };
  },

  /**
   * Generate array of test items
   */
  array<T>(
    generator: () => T,
    count: number
  ): T[] {
    return Array.from({ length: count }, generator);
  },
};

/**
 * Test helper functions
 */
export const testHelpers = {
  /**
   * Wait for specified time (for async testing)
   */
  async wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * Create a mock fetch function
   */
  createMockFetch(response: any, shouldFail: boolean = false) {
    return jest.fn().mockImplementation(() => {
      if (shouldFail) {
        return Promise.reject(response);
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(response),
        text: () => Promise.resolve(JSON.stringify(response)),
      });
    });
  },

  /**
   * Create a mock Campaign Monitor client
   */
  createMockClient(overrides: Partial<CampaignMonitorClient> = {}) {
    const client = new CampaignMonitorClient();
    Object.assign(client, overrides);
    return client;
  },

  /**
   * Assert that an object matches a schema structure
   */
  expectObjectToMatchSchema(obj: any, schema: Record<string, any>) {
    expect(obj).toBeDefined();
    expect(typeof obj).toBe('object');

    for (const [key, type] of Object.entries(schema)) {
      expect(obj).toHaveProperty(key);

      if (typeof type === 'string') {
        expect(typeof obj[key]).toBe(type);
      } else if (Array.isArray(type)) {
        expect(Array.isArray(obj[key])).toBe(true);
      } else if (typeof type === 'object') {
        this.expectObjectToMatchSchema(obj[key], type);
      }
    }
  },

  /**
   * Create a spy for console methods
   */
  spyOnConsole(method: 'log' | 'warn' | 'error' | 'info' | 'debug' = 'log') {
    return jest.spyOn(console, method).mockImplementation();
  },

  /**
   * Restore console spies
   */
  restoreConsoleSpies() {
    jest.restoreAllMocks();
  },

  /**
   * Mock environment variables
   */
  mockEnv(vars: Record<string, string>) {
    const originalEnv = { ...process.env };

    for (const [key, value] of Object.entries(vars)) {
      process.env[key] = value;
    }

    return () => {
      process.env = originalEnv;
    };
  },

  /**
   * Validate API response structure
   */
  validateApiResponse(response: any, expectedFields: string[]) {
    expect(response).toBeDefined();
    expect(typeof response).toBe('object');

    for (const field of expectedFields) {
      expect(response).toHaveProperty(field);
    }

    return true;
  },

  /**
   * Create test error
   */
  createTestError(
    message: string,
    code?: string,
    statusCode?: number
  ): Error & { code?: string; statusCode?: number } {
    const error = new Error(message) as any;
    if (code) error.code = code;
    if (statusCode) error.statusCode = statusCode;
    return error;
  },
};

/**
 * Test constants
 */
export const testConstants = {
  VALID_API_KEY: 'test-api-key-12345',
  VALID_CLIENT_ID: 'test-client-id-12345',
  VALID_CAMPAIGN_ID: 'test-campaign-id-12345',
  VALID_LIST_ID: 'test-list-id-12345',
  VALID_TEMPLATE_ID: 'test-template-id-12345',
  VALID_SEGMENT_ID: 'test-segment-id-12345',
  VALID_EMAIL: 'test@example.com',
  CAMPAIGN_MONITOR_BASE_URL: 'https://api.createsend.com/api/v3.3',
  TEST_TIMEOUT: 30000,
  SHORT_TIMEOUT: 5000,
  PAGINATION_PAGE_SIZE: 50,
  RATE_LIMIT_REQUESTS: 120,
  RATE_LIMIT_WINDOW: 3600000, // 1 hour in milliseconds
};