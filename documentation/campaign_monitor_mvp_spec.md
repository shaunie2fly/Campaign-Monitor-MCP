# Feature Specification: Campaign Monitor MVP

**Constitution Compliance:**
- ✅ Security-First Design: Authentication and PII protection requirements specified
- ✅ Robust Error Handling: Error scenarios and recovery mechanisms defined
- ✅ Observable Operations: Logging and monitoring requirements included
- ✅ Idempotency & Safety: Safety considerations for destructive operations outlined
- ✅ Pagination & Performance: Performance and scalability requirements addressed
- ✅ Extensible Architecture: Design follows established domain patterns

## Overview
Build a Model Context Protocol (MCP) server that provides ergonomic, secure, and reliable access to Campaign Monitor email marketing operations. The MVP enables campaign creation, preview, scheduling/sending, unscheduling/deleting, and post-send reporting for multiple clients/brands through a clean MCP interface.

## Problem Statement
Marketing teams need programmatic access to Campaign Monitor functionality for automated campaign workflows, but existing solutions lack proper error handling, security measures, and integration flexibility. Teams struggle with inconsistent API implementations, poor error recovery, and inadequate logging for production operations.

## Success Criteria
- MCP server successfully connects to Campaign Monitor API using both API key and OAuth authentication
- All MVP tools execute without credential exposure or PII logging
- Error handling covers 100% of documented Campaign Monitor error codes
- Campaign creation, preview, send, and reporting workflows complete end-to-end
- Response times under 2 seconds for discovery operations, under 5 seconds for campaign operations
- 99.9% uptime with proper retry logic and graceful degradation

## User Stories

### Primary User Stories
- **As a** marketing automation developer, **I want to** programmatically create and send email campaigns **so that** I can integrate Campaign Monitor into automated marketing workflows
- **As a** DevOps engineer, **I want to** secure API access with proper credential management **so that** I can maintain security compliance while enabling automation
- **As a** marketing analyst, **I want to** retrieve campaign performance metrics programmatically **so that** I can build automated reporting dashboards

### Secondary User Stories
- **As a** developer, **I want to** preview campaigns before sending **so that** I can validate content and formatting programmatically
- **As a** system administrator, **I want to** monitor MCP operations and errors **so that** I can ensure reliable campaign operations in production

## Functional Requirements

### Core Functionality
- Campaign Monitor API integration with v3.3 endpoints
- Support for both API key and OAuth authentication methods
- Campaign lifecycle management (create → preview → send/schedule → report)
- Multi-client/brand support with proper access controls
- Comprehensive error handling with Campaign Monitor code mapping

### MCP Tool Requirements

### Discovery Tools

#### Tool: cm.list_clients
**Description:** Retrieves all client accounts accessible to the authenticated user

**Input Schema:**
```typescript
interface ListClientsInput {
  // No input required - uses authenticated context
}
```

**Output Schema:**
```typescript
interface ListClientsOutput {
  clients: Array<{
    ClientID: string;
    Name: string;
  }>;
}
```

**Error Conditions:**
- Authentication failed (401): Invalid API key or token
- Rate limit exceeded (429): Too many requests, retry after backoff

#### Tool: cm.client_lists
**Description:** Retrieves all lists for a specific client

**Input Schema:**
```typescript
interface ClientListsInput {
  clientId: string; // Campaign Monitor client ID
}
```

**Output Schema:**
```typescript
interface ClientListsOutput {
  lists: Array<{
    ListID: string;
    Name: string;
    ActiveSubscribers: number;
  }>;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

#### Tool: cm.client_segments
**Description:** Retrieves all segments for a specific client

**Input Schema:**
```typescript
interface ClientSegmentsInput {
  clientId: string; // Campaign Monitor client ID
}
```

**Output Schema:**
```typescript
interface ClientSegmentsOutput {
  segments: Array<{
    SegmentID: string;
    Name: string;
    ActiveSubscribers: number;
    ListID: string;
  }>;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

#### Tool: cm.client_templates
**Description:** Retrieves all templates for a specific client

**Input Schema:**
```typescript
interface ClientTemplatesInput {
  clientId: string; // Campaign Monitor client ID
}
```

**Output Schema:**
```typescript
interface ClientTemplatesOutput {
  templates: Array<{
    TemplateID: string;
    Name: string;
    PreviewURL: string;
    ScreenshotURL: string;
  }>;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

#### Tool: cm.client_campaigns_draft
**Description:** Retrieves all draft campaigns for a specific client

**Input Schema:**
```typescript
interface ClientCampaignsDraftInput {
  clientId: string; // Campaign Monitor client ID
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
}
```

**Output Schema:**
```typescript
interface ClientCampaignsDraftOutput {
  campaigns: Array<{
    CampaignID: string;
    Name: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    CreatedDate: string;
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

#### Tool: cm.client_campaigns_scheduled
**Description:** Retrieves all scheduled campaigns for a specific client

**Input Schema:**
```typescript
interface ClientCampaignsScheduledInput {
  clientId: string; // Campaign Monitor client ID
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
}
```

**Output Schema:**
```typescript
interface ClientCampaignsScheduledOutput {
  campaigns: Array<{
    CampaignID: string;
    Name: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    ScheduledDate: string;
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

#### Tool: cm.client_campaigns_sent
**Description:** Retrieves all sent campaigns for a specific client with optional filtering

**Input Schema:**
```typescript
interface ClientCampaignsSentInput {
  clientId: string; // Campaign Monitor client ID
  sentFromDate?: string; // Filter sent campaigns from date (YYYY-MM-DD)
  sentToDate?: string; // Filter sent campaigns to date (YYYY-MM-DD)
  tags?: string[]; // Filter by campaign tags
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
  orderdirection?: 'asc' | 'desc'; // Sort order (default: desc)
}
```

**Output Schema:**
```typescript
interface ClientCampaignsSentOutput {
  campaigns: Array<{
    CampaignID: string;
    Name: string;
    Subject: string;
    FromName: string;
    FromEmail: string;
    SentDate: string;
    TotalRecipients: number;
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Client not found (404): Invalid client ID
- Invalid date format: Date filters must be YYYY-MM-DD
- Authentication failed (401): Invalid credentials
- Rate limit exceeded (429): Too many requests

### Campaign Creation Tools

#### Tool: cm.create_campaign_draft
**Description:** Creates a new draft campaign from HTML content

**Input Schema:**
```typescript
interface CreateCampaignDraftInput {
  clientId: string; // Campaign Monitor client ID
  name: string; // Campaign name (max 100 chars)
  subject: string; // Email subject line (max 150 chars)
  fromName: string; // From name (max 100 chars)
  fromEmail: string; // Valid email address
  replyTo: string; // Reply-to email address (optional)
  htmlUrl: string; // URL to HTML content
  textUrl?: string; // URL to text content (optional)
  listIds?: string[]; // Target list IDs (optional)
  segmentIds?: string[]; // Target segment IDs (optional)
  inlineCss?: boolean; // CSS inlining flag (default: false)
}
```

**Output Schema:**
```typescript
interface CreateCampaignDraftOutput {
  campaignId: string; // Newly created campaign ID
}
```

**Error Conditions:**
- Lists or Segments Required (315): Must specify at least one list or segment
- Invalid email format: Email address validation failed
- URL validation failed: HTML/text URLs must be accessible
- Authentication failed (401): Invalid credentials

#### Tool: cm.create_campaign_from_template
**Description:** Creates a new draft campaign from an existing template

**Input Schema:**
```typescript
interface CreateCampaignFromTemplateInput {
  clientId: string; // Campaign Monitor client ID
  name: string; // Campaign name (max 100 chars)
  subject: string; // Email subject line (max 150 chars)
  fromName: string; // From name (max 100 chars)
  fromEmail: string; // Valid email address
  replyTo: string; // Reply-to email address (optional)
  templateId: string; // Template ID to use
  templateContent: Record<string, unknown>; // Template content replacements
  listIds?: string[]; // Target list IDs (optional)
  segmentIds?: string[]; // Target segment IDs (optional)
}
```

**Output Schema:**
```typescript
interface CreateCampaignFromTemplateOutput {
  campaignId: string; // Newly created campaign ID
}
```

**Error Conditions:**
- Lists or Segments Required (315): Must specify at least one list or segment
- Template not found: Invalid template ID
- Invalid email format: Email address validation failed
- Authentication failed (401): Invalid credentials

### Campaign Management Tools

#### Tool: cm.preview_campaign
**Description:** Sends test preview emails to specified recipients

**Input Schema:**
```typescript
interface PreviewCampaignInput {
  campaignId: string; // Campaign ID to preview
  recipients: string[]; // Array of email addresses (1-15 recipients)
}
```

**Output Schema:**
```typescript
interface PreviewCampaignOutput {
  success: boolean;
  message: string;
}
```

**Error Conditions:**
- No Test Campaigns Available (333): Test quota exceeded
- Recipient Lists Empty (340): Invalid or empty recipient list
- Campaign not found: Invalid campaign ID
- Rate limit exceeded (429): Too many preview requests

#### Tool: cm.send_campaign
**Description:** Sends campaign immediately or schedules for future delivery

**Input Schema:**
```typescript
interface SendCampaignInput {
  campaignId: string; // Campaign ID to send
  confirmationEmail: string; // Email for send confirmation
  sendDate?: string; // "Immediately" or "YYYY-MM-DD HH:MM" format
}
```

**Output Schema:**
```typescript
interface SendCampaignOutput {
  success: boolean;
  scheduledDate?: string; // For scheduled sends
  message: string;
}
```

**Error Conditions:**
- Delivery Date Cannot be in the Past: Scheduled date must be future
- Lists or Segments Required (315): Campaign has no recipients
- Campaign already sent: Cannot send already sent campaign
- Authentication failed (401): Invalid credentials

#### Tool: cm.unschedule_campaign
**Description:** Removes scheduled campaign from queue

**Input Schema:**
```typescript
interface UnscheduleCampaignInput {
  campaignId: string; // Campaign ID to unschedule
}
```

**Output Schema:**
```typescript
interface UnscheduleCampaignOutput {
  success: boolean;
  message: string;
}
```

**Error Conditions:**
- Campaign is not scheduled (341): Cannot unschedule non-scheduled campaign
- Campaign already sent: Cannot unschedule sent campaign
- Authentication failed (401): Invalid credentials

#### Tool: cm.delete_campaign
**Description:** Deletes draft or sent campaign

**Input Schema:**
```typescript
interface DeleteCampaignInput {
  campaignId: string; // Campaign ID to delete
}
```

**Output Schema:**
```typescript
interface DeleteCampaignOutput {
  success: boolean;
  message: string;
}
```

**Error Conditions:**
- Campaign not found: Invalid campaign ID
- Cannot delete sent campaign: Sent campaigns cannot be deleted
- Authentication failed (401): Invalid credentials

### Campaign Reporting Tools

#### Tool: cm.campaign_summary
**Description:** Retrieves comprehensive campaign performance metrics

**Input Schema:**
```typescript
interface CampaignSummaryInput {
  campaignId: string; // Campaign ID to analyze
}
```

**Output Schema:**
```typescript
interface CampaignSummaryOutput {
  recipients: number;
  totalOpened: number;
  clicks: number;
  unsubscribed: number;
  bounced: number;
  uniqueOpened: number;
  mentions: number;
  forwards: number;
  likes: number;
  webVersionURL: string;
  worldviewURL: string;
  spamComplaints: number;
}
```

**Error Conditions:**
- Campaign not found: Invalid campaign ID
- Campaign not sent: No data available for unsent campaigns
- Authentication failed (401): Invalid credentials

#### Tool: cm.campaign_opens
**Description:** Retrieves detailed open activity for a campaign

**Input Schema:**
```typescript
interface CampaignOpensInput {
  campaignId: string; // Campaign ID to analyze
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
  orderfield?: 'email' | 'date'; // Sort field (default: date)
  orderdirection?: 'asc' | 'desc'; // Sort order (default: desc)
  date?: string; // Filter by date (YYYY-MM-DD)
}
```

**Output Schema:**
```typescript
interface CampaignOpensOutput {
  opens: Array<{
    Email: string;
    Date: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Campaign not found: Invalid campaign ID
- Campaign not sent: No data available for unsent campaigns
- Authentication failed (401): Invalid credentials

#### Tool: cm.campaign_clicks
**Description:** Retrieves detailed click activity for a campaign

**Input Schema:**
```typescript
interface CampaignClicksInput {
  campaignId: string; // Campaign ID to analyze
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
  orderfield?: 'email' | 'date'; // Sort field (default: date)
  orderdirection?: 'asc' | 'desc'; // Sort order (default: desc)
  date?: string; // Filter by date (YYYY-MM-DD)
}
```

**Output Schema:**
```typescript
interface CampaignClicksOutput {
  clicks: Array<{
    Email: string;
    Date: string;
    URL: string;
    IP: string;
    Country: string;
    City: string;
    Latitude: string;
    Longitude: string;
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Campaign not found: Invalid campaign ID
- Campaign not sent: No data available for unsent campaigns
- Authentication failed (401): Invalid credentials

#### Tool: cm.campaign_bounces
**Description:** Retrieves bounce information for a campaign

**Input Schema:**
```typescript
interface CampaignBouncesInput {
  campaignId: string; // Campaign ID to analyze
  page?: number; // Page number (default: 1)
  pagesize?: number; // Page size (max 1000, default: 1000)
  orderfield?: 'email' | 'date'; // Sort field (default: date)
  orderdirection?: 'asc' | 'desc'; // Sort order (default: desc)
  date?: string; // Filter by date (YYYY-MM-DD)
}
```

**Output Schema:**
```typescript
interface CampaignBouncesOutput {
  bounces: Array<{
    Email: string;
    Date: string;
    Reason: string;
    BounceType: 'Hard' | 'Soft';
  }>;
  numberOfPages: number;
  numberOfResults: number;
}
```

**Error Conditions:**
- Campaign not found: Invalid campaign ID
- Campaign not sent: No data available for unsent campaigns
- Authentication failed (401): Invalid credentials

## API Integration Requirements

### Campaign Monitor API Endpoints

#### Discovery Endpoints
- **Endpoint:** GET /clients.json
  - **Purpose:** Retrieve accessible client accounts
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 429, 500

- **Endpoint:** GET /clients/{clientid}/lists.json
  - **Purpose:** Retrieve all lists for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /clients/{clientid}/segments.json
  - **Purpose:** Retrieve all segments for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /clients/{clientid}/templates.json
  - **Purpose:** Retrieve all templates for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /clients/{clientid}/drafts.json
  - **Purpose:** Retrieve all draft campaigns for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /clients/{clientid}/scheduled.json
  - **Purpose:** Retrieve all scheduled campaigns for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /clients/{clientid}/campaigns.json
  - **Purpose:** Retrieve all sent campaigns for a specific client
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

#### Campaign Management Endpoints
- **Endpoint:** POST /campaigns/{clientid}.json
  - **Purpose:** Create new draft campaign from HTML content
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 315, 401, 429, 500

- **Endpoint:** POST /campaigns/{clientid}/fromtemplate.json
  - **Purpose:** Create new draft campaign from existing template
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 315, 401, 404, 429, 500

- **Endpoint:** POST /campaigns/{campaignid}/sendpreview.json
  - **Purpose:** Send test preview emails (max 15 recipients)
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Additional Limits:** Maximum 15 preview recipients per request, daily preview quota
  - **Error Codes:** 333, 340, 401, 404, 429, 500

- **Endpoint:** POST /campaigns/{campaignid}/send.json
  - **Purpose:** Send campaign immediately or schedule for future delivery
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 315, 401, 404, 429, 500

- **Endpoint:** POST /campaigns/{campaignid}/unschedule.json
  - **Purpose:** Remove scheduled campaign from queue
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 341, 401, 404, 429, 500

- **Endpoint:** DELETE /campaigns/{campaignid}.json
  - **Purpose:** Delete draft or sent campaign
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 120 requests per hour, 10 requests per minute
  - **Error Codes:** 401, 404, 429, 500

#### Campaign Reporting Endpoints
- **Endpoint:** GET /campaigns/{campaignid}/summary.json
  - **Purpose:** Retrieve campaign performance summary
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 360 requests per hour, 30 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /campaigns/{campaignid}/opens.json
  - **Purpose:** Retrieve detailed open activity for a campaign
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 360 requests per hour, 30 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /campaigns/{campaignid}/clicks.json
  - **Purpose:** Retrieve detailed click activity for a campaign
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 360 requests per hour, 30 requests per minute
  - **Error Codes:** 401, 404, 429, 500

- **Endpoint:** GET /campaigns/{campaignid}/bounces.json
  - **Purpose:** Retrieve bounce information for a campaign
  - **Authentication:** API key or OAuth Bearer token
  - **Rate Limits:** 360 requests per hour, 30 requests per minute
  - **Error Codes:** 401, 404, 429, 500

### Data Mapping
- **Campaign Monitor ClientID → MCP clientId:** String identifier mapping
- **Campaign Monitor CampaignID → MCP campaignId:** String identifier mapping
- **CM API error codes → MCP error messages:** Structured error mapping with user guidance
- **CM date formats → MCP ISO dates:** Format conversion for sendDate parameters

## Security Requirements

### Authentication & Authorization
- Support for API key authentication (Basic auth with API key as username)
- Support for OAuth 2.0 Bearer token authentication
- Secure credential storage in environment variables only
- Least privilege principle: request minimal OAuth scopes
- Authentication validation on server startup

### Data Protection
- No logging of API keys, OAuth tokens, or email content
- Email address redaction in all log outputs
- Message body exclusion from logs and error responses
- Input sanitization for all user-provided data
- TLS 1.2+ enforcement for all HTTP connections

### Input Validation
- Email address format validation using regex patterns
- URL accessibility validation for HTML/text content
- Array size limits (1-15 recipients for preview)
- String length validation (name, subject, fromName fields)
- Required field validation with clear error messages

## Performance Requirements

### Response Time
- Discovery operations (list_clients): < 2 seconds
- Campaign creation: < 5 seconds
- Preview sending: < 10 seconds
- Campaign reporting: < 3 seconds
- API timeout configuration: 15 seconds default

### Throughput
- Support for multiple concurrent MCP connections
- Rate limiting compliance with Campaign Monitor API limits
- Efficient HTTP connection reuse and pooling
- Memory usage < 100MB for typical operations

### Scalability
- Pagination support for large datasets (page size max 1000)
- Efficient handling of large email lists via segment targeting
- Graceful degradation under high load conditions
- Resource cleanup for completed operations

## Error Handling Requirements

### Error Response Format
```typescript
interface McpError {
  httpStatus: number;
  code?: number;          // CM numeric code when present
  message: string;        // CM message or synthesized summary
  endpoint: string;
  requestId?: string;     // from response headers if exposed
  retryable: boolean;
}
```

### Specific Error Scenarios
- **Lists or Segments Required (315):** Campaign must have at least one target list or segment before sending
  - **User Action:** Add listIds or segmentIds to campaign creation request
  - **Recovery:** Use cm.client_lists() or cm.client_segments() to find valid targets
- **No Test Campaigns Available (333):** Daily test email quota exceeded, wait until next day
  - **User Action:** Wait until next day to send more test previews
  - **Recovery:** Use scheduled send with future date if immediate testing needed
- **Recipient Lists Empty (340):** Invalid email addresses or empty recipient array
  - **User Action:** Validate email addresses and ensure at least one recipient
  - **Recovery:** Check email format and remove invalid addresses
- **Delivery Date Cannot be in the Past:** Scheduled campaign dates must be in the future
  - **User Action:** Use current or future date/time for scheduling
  - **Recovery:** Use "Immediately" or valid future timestamp
- **Campaign is not scheduled (341):** Cannot unschedule a campaign that isn't scheduled
  - **User Action:** Check campaign status before attempting unschedule
  - **Recovery:** Use cm.client_campaigns_scheduled() to verify status
- **Rate Limiting (429):** Too many requests, implement exponential backoff with jitter
  - **User Action:** Reduce request frequency and implement proper throttling
  - **Recovery:** Automatic retry with increasing delays

### Network and Infrastructure Error Recovery
- **Connection Timeout:** Request to Campaign Monitor API timed out
  - **User Action:** Check network connectivity and increase timeout if needed
  - **Recovery:** Automatic retry up to 3 times with increasing timeout
- **DNS Resolution Failed:** Cannot resolve Campaign Monitor API hostname
  - **User Action:** Check DNS configuration and network settings
  - **Recovery:** Fail fast with clear error message
- **TLS Certificate Error:** HTTPS certificate validation failed
  - **User Action:** Check system time and certificate store
  - **Recovery:** Fail with security warning, no retry

### Authentication and Authorization Error Recovery
- **Invalid API Key (401):** API key is incorrect or revoked
  - **User Action:** Verify API key in Campaign Monitor account settings
  - **Recovery:** No automatic retry, requires credential update
- **Expired OAuth Token (401):** Bearer token has expired
  - **User Action:** Refresh OAuth token using refresh flow
  - **Recovery:** Future enhancement: automatic token refresh
- **Insufficient Permissions (403):** Account lacks required permissions
  - **User Action:** Contact account admin to grant necessary permissions
  - **Recovery:** No automatic retry, requires permission escalation

### Partial Success and State Validation
- **Campaign Creation Race Condition:** Multiple requests creating same campaign
  - **User Action:** Use unique campaign names and deduplication logic
  - **Recovery:** Check for existing campaigns before creation
- **Campaign State Mismatch:** Campaign status changed during operation
  - **User Action:** Verify current campaign state before operations
  - **Recovery:** Refresh campaign state and retry with updated information
- **List/Segment Deleted:** Target list or segment no longer exists
  - **User Action:** Use cm.client_lists() or cm.client_segments() to get current targets
  - **Recovery:** Update campaign with valid list/segment IDs

### Retry Logic
- **Automatic Retry Conditions:**
  - HTTP status codes: 429 (rate limit), 500-599 (server errors)
  - Network timeouts and connection failures
  - Temporary DNS resolution issues
- **Retry Strategy:**
  - Exponential backoff with jitter: initial 1s, max 30s
  - Maximum 3 retry attempts per request
  - Respect Retry-After headers when provided by Campaign Monitor
  - Circuit breaker pattern: disable retries after consecutive failures
- **No-Retry Conditions:**
  - Authentication errors (401, 403): require credential updates
  - Validation errors (400, 422): require input correction
  - Not found errors (404): require resource verification
  - Client errors (4xx except 429): indicate user input issues

### Error Recovery Examples

**Example 1: Rate Limit Recovery**
```
Initial Request: 429 Too Many Requests
Retry 1 (1s): 429 Too Many Requests
Retry 2 (3s): 200 Success
Total Wait Time: 4 seconds
```

**Example 2: Network Timeout Recovery**
```
Initial Request: Connection Timeout (15s)
Retry 1 (2s): Connection Timeout (15s)
Retry 2 (6s): Connection Timeout (15s)
Final Result: Failure - Network connectivity issue
User Action: Check network connection
```

**Example 3: Validation Error Recovery**
```
Request: cm.create_campaign_draft with invalid email
Response: 400 Bad Request - Invalid email format
User Action: Validate email addresses
Recovery: Correct email format and retry
```

## Integration Requirements

### System Dependencies
- Node.js 20+ runtime environment
- Campaign Monitor API v3.3 access
- MCP client applications supporting stdio interface
- Git for version control (development workflow)

### Configuration
- **Required:** CM_BASE_URL, CM_API_KEY or CM_BEARER_TOKEN
- **Optional:** CM_DEFAULT_PAGESIZE (default: 1000), LOG_LEVEL (default: info)
- **Optional:** HTTP_TIMEOUT_MS (default: 15000), RETRY_MAX (default: 3)
- Environment variable validation on startup with clear error messages

### Configuration Examples

#### .env.example
```env
# Campaign Monitor API Configuration
CM_BASE_URL=https://api.createsend.com/api/v3.3

# Authentication (choose one)
CM_API_KEY=your_api_key_here
# OR
CM_BEARER_TOKEN=your_bearer_token_here

# Optional Configuration
CM_DEFAULT_PAGESIZE=1000
LOG_LEVEL=info
HTTP_TIMEOUT_MS=15000
RETRY_MAX=3

# MCP Server Configuration
MCP_SERVER_NAME=campaign-monitor-mcp
MCP_SERVER_VERSION=1.0.0
```

#### Authentication Setup Examples

**API Key Authentication:**
```bash
export CM_API_KEY="your_api_key_here"
export CM_BASE_URL="https://api.createsend.com/api/v3.3"
```

**OAuth Bearer Token Authentication:**
```bash
export CM_BEARER_TOKEN="your_oauth_access_token_here"
export CM_BASE_URL="https://api.createsend.com/api/v3.3"
```

**Production Configuration:**
```bash
export CM_API_KEY="${CM_API_KEY}"  # From secure vault
export CM_DEFAULT_PAGESIZE=500
export LOG_LEVEL=warn
export HTTP_TIMEOUT_MS=10000
export RETRY_MAX=5
```

### Integration Examples

#### MCP Tool Call Examples

**List Available Clients:**
```json
{
  "tool": "cm.list_clients",
  "arguments": {}
}
```

**Create Campaign from HTML:**
```json
{
  "tool": "cm.create_campaign_draft",
  "arguments": {
    "clientId": "client123",
    "name": "Weekly Newsletter",
    "subject": "This Week's Updates",
    "fromName": "Marketing Team",
    "fromEmail": "marketing@company.com",
    "replyTo": "support@company.com",
    "htmlUrl": "https://cdn.company.com/newsletters/weekly.html",
    "listIds": ["list456", "list789"]
  }
}
```

**Create Campaign from Template:**
```json
{
  "tool": "cm.create_campaign_from_template",
  "arguments": {
    "clientId": "client123",
    "name": "Promotional Campaign",
    "subject": "Special Offer Inside",
    "fromName": "Sales Team",
    "fromEmail": "sales@company.com",
    "templateId": "template123",
    "templateContent": {
      "headline": "Special Offer Just for You",
      "discount_code": "SAVE20",
      "expiry_date": "2025-01-31"
    },
    "segmentIds": ["segment456"]
  }
}
```

**Send Campaign Immediately:**
```json
{
  "tool": "cm.send_campaign",
  "arguments": {
    "campaignId": "campaign789",
    "confirmationEmail": "manager@company.com"
  }
}
```

**Schedule Campaign for Future:**
```json
{
  "tool": "cm.send_campaign",
  "arguments": {
    "campaignId": "campaign789",
    "confirmationEmail": "manager@company.com",
    "sendDate": "2025-01-15 09:00"
  }
}
```

**Get Campaign Performance:**
```json
{
  "tool": "cm.campaign_summary",
  "arguments": {
    "campaignId": "campaign789"
  }
}
```

## Testing Requirements

### Unit Testing
- 100% coverage for schema validation functions
- All error mapping and retry logic scenarios
- Authentication and credential handling
- Input sanitization and validation rules

### Integration Testing
- Mock HTTP responses for all Campaign Monitor endpoints
- Error scenario testing (4xx, 5xx, rate limits)
- Authentication flow testing with invalid credentials
- End-to-end workflow testing with mocked API

### Security Testing
- Credential exposure verification in logs and memory
- PII redaction testing across all operations
- Input validation fuzzing for malicious inputs
- TLS certificate validation testing

## Monitoring & Observability

### Logging Requirements
- Structured JSON logging with correlation IDs
- Request method, path, status, latency for all API calls
- Error details with Campaign Monitor error codes
- Retry attempts and backoff timing
- No credentials or PII in any log entries

### Metrics
- Tool invocation counts by operation type
- Error rates by Campaign Monitor error code
- Response time percentiles (p50, p95, p99)
- Retry frequency and success rates
- Active connection counts and resource usage

### Alerting
- Authentication failure rate > 5% triggers alert
- Error rate > 10% over 5 minutes triggers alert
- Response time p95 > 10 seconds triggers alert
- Memory usage > 200MB triggers alert

## User Experience Requirements

### Documentation
- Complete API documentation with examples for all MCP tools
- Setup and configuration guide with security best practices
- Troubleshooting guide for common error scenarios
- Integration examples for popular programming languages

### Error Messages
- User-friendly error messages with actionable guidance
- Clear indication of retryable vs non-retryable errors
- Consistent error message format across all operations
- Recovery instructions for common failure scenarios

## Constraints & Assumptions

### Technical Constraints
- Campaign Monitor API v3.3 compatibility only
- Node.js 20+ runtime requirement
- Stdio-based MCP communication only
- No persistent local storage of campaign data

### Business Constraints
- Must maintain Campaign Monitor API compliance
- No modification of Campaign Monitor data without explicit commands
- Rate limiting must be strictly enforced
- No bulk operations that could overwhelm API limits

### Assumptions
- Campaign Monitor API credentials are properly configured and valid
- Target email lists and segments exist in Campaign Monitor
- HTML/text content URLs are publicly accessible during campaign creation
- MCP clients have sufficient privileges for requested operations

## Dependencies

### Internal Dependencies
- Project constitution for security and architectural guidance
- Template system for consistent development patterns
- Error handling framework for reliable operations

### External Dependencies
- Campaign Monitor API v3.3 endpoints
- Node.js runtime and npm ecosystem
- @modelcontextprotocol/sdk for MCP implementation
- Campaign Monitor account with valid credentials

## Out of Scope

### Explicitly Excluded
- Visual campaign editor or template creation UI
- Journey automation workflows (read-only only)
- Full subscriber CRUD operations
- Complex template editing capabilities
- Bulk campaign operations
- Real-time webhook processing

### Future Considerations
- Lists & Subscribers management (CRUD operations)
- Webhook subscription and processing
- Template management and editing
- Journey automation capabilities
- Transactional email support
- Advanced analytics and reporting

## Acceptance Testing

### Test Scenarios
1. **Authentication Flow:** Server startup with valid/invalid credentials
2. **Campaign Creation:** Create draft campaign with HTML content
3. **Campaign Preview:** Send test previews to multiple recipients
4. **Campaign Sending:** Send immediately and schedule for future delivery
5. **Campaign Reporting:** Retrieve comprehensive performance metrics
6. **Error Recovery:** Handle rate limits and API errors gracefully

### Success Metrics
- All MCP tools respond within specified time limits
- Zero credential or PII exposure in logs or memory
- 100% Campaign Monitor error code coverage
- Successful end-to-end campaign workflow completion
- No security vulnerabilities in credential handling
- Consistent error message quality and recovery guidance

## Risks & Mitigations

### Technical Risks
| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|-------------------|
| Campaign Monitor API changes | Medium | High | Implement flexible error handling and API version monitoring |
| Rate limit violations | Medium | Medium | Strict rate limiting with exponential backoff |
| Memory leaks in long-running processes | Low | Medium | Resource monitoring and cleanup procedures |
| Authentication token expiration | High | Low | Automatic token refresh and validation |

### Business Risks
| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|-------------------|
| Campaign Monitor service outage | Low | High | Graceful degradation and clear error communication |
| API quota exceeded | Medium | Medium | Request throttling and usage monitoring |
| Accidental campaign sends | Low | High | Safety flags and confirmation requirements |
| Data privacy violations | Low | High | Strict PII protection and audit logging |

## Glossary

- **MCP:** Model Context Protocol - standardized interface for AI tool integration
- **Campaign Monitor:** Email marketing platform providing v3.3 REST API
- **OAuth 2.0:** Authorization framework for secure API access
- **PII:** Personally Identifiable Information - requires special protection
- **Rate Limiting:** API request throttling to prevent service abuse
- **Exponential Backoff:** Retry strategy with increasing delays

## References

- [Campaign Monitor API v3.3 Documentation](https://www.campaignmonitor.com/api/v3.3/)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/)
- [Project Constitution](../.specify/memory/constitution.md)
- [Campaign Monitor MCP Development Plan](./campaign_monitor_mcp_development_plan_node.md)