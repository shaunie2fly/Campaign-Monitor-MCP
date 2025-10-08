# Campaign Monitor API Reference

This document provides a comprehensive reference for all Campaign Monitor API endpoints and their usage patterns within the MCP server.

## Table of Contents

- [Client API](#client-api)
- [Campaign API](#campaign-api)
- [List API](#list-api)
- [Template API](#template-api)
- [Segment API](#segment-api)
- [Report API](#report-api)
- [Error Codes](#error-codes)
- [Rate Limits](#rate-limits)

---

## Client API

### List All Clients

**Endpoint:** `GET /clients.json`

**Description:** Retrieve all client accounts accessible with current authentication.

**Parameters:** None

**Response Example:**
```json
{
  "Clients": [
    {
      "ClientID": "a1b2c3d4-e5f6-7890-1234567890",
      "Name": "Client A",
      "ApiKeys": ["key1", "key2"],
      "AccessLevel": "Full",
      "ContactEmail": "client@example.com"
    }
  ],
  "NumberOfPages": 1,
  "Page": 1,
  "PageSize": 1000,
  "TotalNumberOfRecords": 1
}
```

### Get Client Details

**Endpoint:** `GET /clients/{clientId}.json`

**Description:** Get detailed information about a specific client including API usage statistics and billing information.

**Parameters:**
- `clientId` (string, required): Unique client identifier.

**Response Example:**
```json
{
  "ClientID": "a1b2c3d4-e5f6-7890-1234567890",
  "Name": "Client A",
  "ApiKeys": ["key1", "key2"],
  "AccessLevel": "Full",
  "ContactEmail": "client@example.com",
  "BillingDetails": {
    "CurrentPlan": "Premium",
    "Credits": 50000,
    "Currency": "USD",
  },
  "CreatedAt": "2023-01-01T00:00:00+00:00",
  "ModifiedDate": "2023-12-01T00:00:00+00:00"
}
```

### Get Client Lists

**Endpoint:** `GET /clients/{clientId}/lists.json`

**Description:** Retrieve all email lists for a specific client with pagination support.

**Parameters:**
- `clientId` (string, required): Client identifier.
- `page` (number, optional): Page number (default: 1).
- `pagesize` (number, optional): Page size (default: 1000, max: 1000).
- `orderfield` (string, optional): Field to order by (default: 'name').
- `orderdirection` (enum, optional): Order direction (default: 'asc' or 'desc').

**Response Example:**
```json
{
  "Lists": [
    {
      "ListID": "l1b2c3d4-e5f6-7890-1234567890",
      "Name": "Newsletter List",
      "CreatedDate": "2023-01-01T00:00:00+00:00",
      "TotalActiveSubscribers": 1000,
      "TotalUnsubscribed": 25,
      "TotalBounced": 5,
      "TotalDeleted": 2
    }
  ],
  "NumberOfPages": 1,
  "Page": 1,
  "PageSize": 1000,
  "TotalNumberOfRecords": 1,
  "OrderField": "name",
  "OrderDirection": "asc",
  "DateRerun": "2023-12-01T00:00:00+00:00"
}
```

## Campaign API

### Create Campaign

**Endpoint:** `POST /campaigns/{clientId}.json`

**Description:** Create a new email campaign from HTML content or template.

**Parameters:**
- `clientId` (string, required): Client identifier.
- `name` (string, required): Campaign name.
- `subject` (string, required): Email subject line.
- `fromName` (string, required): Sender name.
- `fromEmail` (string, required): Sender email.
- `replyToEmail` (string, optional): Reply-to email.
- `htmlUrl` (string, required): Campaign HTML URL.
- `textUrl` (string, optional): Plain text content URL.
- `listIds` (array, optional): List IDs to include.
- `segmentIds` (array, optional): Segment IDs to include.
- `scheduledDate` (string, optional): ISO 8601 date-time format for scheduling.
- `confirmationEmail` (string, optional): Email for send confirmation.
- `previewRecipients` (array, optional): Test recipient emails for preview.

**Response Example:**
```json
{
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890",
  "Name": "Monthly Newsletter",
  "Subject": "December 2023 Newsletter",
  "FromName": "Company Name",
  "FromEmail": "newsletter@company.com",
  "HtmlUrl": "https://example.com/newsletter.html",
  "TextUrl": "https://example.com/newsletter.txt",
  "ListIDs": ["l1b2c3d4-e5f6-7890-1234567890"],
  "CreatedDate": "2023-12-01T00:00:00+00:00",
  "Status": "Draft",
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890"
}
```

### Send Campaign

**Endpoint:** `POST /campaigns/{campaignId}/send.json`

**Description:** Send a campaign immediately or schedule for later delivery.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `scheduledDate` (string, optional): ISO 8601 date-time format for scheduling.
- `confirmationEmail` (string, optional): Email for send confirmation.
- `sendDate` (string, optional): ISO 8601 date-time format for immediate sending.

**Response Example:**
```json
{
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890",
  "Status": "Scheduled",
  "ScheduledDate": "2023-12-15T10:00:00+00:00",
  "ConfirmationEmail": "sender@example.com",
  "Recipients": 500,
  "SentDate": "2023-12-01T00:00:00+00:00"
}
```

### Get Campaign Summary

**Endpoint:** `GET /campaigns/{campaignId}/summary.json`

**Description:** Get performance statistics for a sent campaign including opens, clicks, bounces, and unsubscribes.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.

**Response Example:**
```json
{
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890",
  "Name": "Monthly Newsletter",
  "Subject": "December 2023 Newsletter",
  "FromName": "Company Name",
  "FromEmail": "newsletter@company.com",
  "SentDate": "2023-12-01T00:00:00+00:00",
  "TotalRecipients": 500,
  "TotalOpened": 250,
  "TotalClicked": 45,
  "TotalBounced": 8,
  "TotalUnsubscribed": 12,
  "TotalSpamComplaints": 1,
  "Recipients": [
    {
      "EmailAddress": "john@example.com",
      "Date": "2023-12-01T00:00:00+00:00",
      "State": "Active",
      "Opened": true,
      "Clicked": false,
      "Bounced": false,
      "Unsubscribed": false
    }
  ]
}
```

## List API

### Create List

**Endpoint:** `POST /lists/{clientId}.json`

**Description:** Create a new email list with configurable options.

**Parameters:**
- `clientId` (string, required): Client identifier.
- `name` (string, required): List name.
- `confirmedOptIn` (boolean, optional): Whether list requires confirmation.
- `unsubscribeSetting` (string, optional): Unsubscribe behavior.
- `addUnsubscribed` (boolean, optional): Allow unsubscribed users to be re-subscribed.

**Response Example:**
```json
{
  "ListID": "l1b2c3d4-e5f6-7890-1234567890",
  "Name": "Newsletter Subscribers",
  "ConfirmedOptIn": false,
  "UnsubscribeSetting": "All",
  "AddUnsubscribed": false,
  "CreatedDate": "2023-12-01T00:00:00+00:00",
  "ModifiedDate": "2023-12-01T00:00:00:00+00:00",
  "ClientID": "a1b2c3d4-e5f6-7890-1234567890"
}
```

### Add Subscribers

**Endpoint:** `POST /lists/{listId}/subscribe.json`

**Description:** Add new subscribers to a list.

**Parameters:**
- `listId` (string, required): List identifier.
- `subscribers` (array, required): Array of subscriber objects.

**Subscriber Object:**
```json
{
  "EmailAddress": "john@example.com",
  "Name": "John Doe",
  "Date": "2023-12-01T00:00:00+00:00"
}
```

### Unsubscribe Subscribers

**Endpoint:** `POST /lists/{listId}/unsubscribe.json`

**Description:** Unsubscribe specific subscribers from a list.

**Parameters:**
- `listId` (string, required): List identifier.
- `emailAddresses` (array, required): Array of email addresses.

## Template API

### Create Template

**Endpoint:** `POST /templates/{clientId}.json`

**Description:** Create a new email template from HTML content.

**Parameters:**
- `clientId` (string, required): Client identifier.
- `name` (string, required): Template name.
- `htmlUrl` (string, required): Template HTML URL.
- `zipUrl` (string, optional): Template ZIP URL.
- `screenshotUrl` (string, optional): Template screenshot URL.

**Response Example:**
```json
{
  "TemplateID": "t1b2c3d4-e5f6-7890-1234567890",
  "Name": "Welcome Template",
  "HtmlUrl": "https://example.com/template.html",
  "ZipUrl": "https://example.com/template.zip",
  "ScreenshotUrl": "https://example.com/template.png",
  "PreviewURL": "https://preview.createsend.com/api/v3.3/templates/t1b2c3d4-e5f6-7890-1234567890/preview",
  "ClientID": "a1b2c3d4-e5f6-7890-1234567890",
  "CreatedDate": "2023-12-01T00:00:00+00:00"
}
```

### Validate Template

**Endpoint:** `POST /templates/{templateId}/validate.json`

**Description:** Validate template HTML content for compliance and best practices.

**Parameters:**
- `templateId` (string, optional): Template identifier. If not provided, HTML content validation will be performed without a template context.
- `htmlContent` (string, required): HTML content to validate.
- `textContent` (string, optional): Plain text content for fallback.
- `textContentUrl` (string, optional): Plain text content URL.

**Response Example:**
```json
{
  "isValid": true,
  "errors": [],
  "warnings": [
    {
      "message": "Consider adding a text version"
    }
  ]
}
```

### Clone Template

**Endpoint:** `POST /templates/{templateId}/clone.json`

**Description:** Clone an existing template to a new client or name.

**Parameters:**
- `templateId` (string, required): Template identifier.
- `name` (string, required): New template name.
- `clientId` (string, required): Client ID for new template.

**Response Example:**
```json
{
  "TemplateID": "t1b2c3d4-e5f6-7890-1234567890",
  "Name": "Welcome Template Clone",
  "ClientID": "a1b2c3d4-e5f6-7890-1234567890",
  "OriginalTemplateID": "t1b2c3d4-e5f6-7890-1234567890",
  "CreatedDate": "2023-12-01T00:00:00+00:00"
}
```

## Segment API

### Create Segment

**Endpoint:** `POST /segments/{listId}.json`

**Description:** Create a dynamic segment based on rules and conditions.

**Parameters:**
- `listId` (string, required): List identifier.
- `name` (string, required): Segment name.
- `rules` (array, required): Array of rule objects defining segment criteria.

**Rule Object:**
```json
{
  "Subject": "EmailAddress",
  "Clauses": ["CONTAINS", "STARTS_WITH"],
  "Clauses": [
    ["gmail.com", "yahoo.com"]
  ]
}
```

### Test Segment Rules

**Endpoint:** `POST /segments/{segmentId}/test.json`

**Parameters:**
- `segmentId` (string, required): Segment identifier.

**Response Example:**
```json
{
  "TotalActiveSubscribers": 25,
  "MatchedSubscribers": 5,
  "UnmatchedSubscribers": 20,
  "TotalActiveSubscribers": 5,
  "TotalSubscribers": 25,
  "MatchedSubscribers": 5,
  "TotalActiveSubscribers": 5,
  "MatchedSubscribers": 5,
  "UnmatchedSubscribers": 20,
  "TotalActiveSubscribers": 5,
  "MatchedSubscribers": 5,
  "UnmatchedSubscribers": 20,
  "TotalActiveSubscribers": 5,
  "MatchedSubscribers": 5,
  "UnmatchedSubscribers": 20,
  "TotalActiveSubscribers": 5
}
```

### Refresh Segment

**Endpoint:** `PUT /segments/{segmentId}.json`

**Description:** Refresh segment based on current subscriber data.

**Parameters:**
- `segmentId` (string, required): Segment identifier.

**Response Example:**
```json
{
  "SegmentID": "s1b2c3d4-e5f6-7890-1234567890",
  "Name": "Active Subscribers Segment",
  "ActiveSubscribers": 48,
  "TotalActiveSubscribers": 48,
  "TotalActiveSubscribers": 48
}
```

## Report API

### Get Campaign Summary

**Endpoint:** `GET /campaigns/{campaignId}/summary.json`

**Description:** Get performance statistics for a sent campaign.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.

**Response Example:**
```json
{
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890",
  "Name": "Monthly Newsletter",
  "Subject": "December 2023 Newsletter",
  "FromName": "Company Name",
  "FromEmail": "newsletter@company.com",
  "SentDate": "2023-12-01T00:00:00+00:00",
  "TotalRecipients": 500,
  "TotalOpened": 275,
  "TotalClicked": 45,
  "TotalBounced": 12,
  "TotalUnsubscribed: 8,
  "TotalSpamComplaints": 1,
  "WebVersionURL": "https://createsend.com/t/y3pZjR9a8F",
  "WorldviewURL": "https://createsend.com/t/rXx7zB6aWf5",
  "Recipients": [
    {
      "EmailAddress": "user@example.com",
      "Date": "2023-12-01T10:30:00+00:00",
      "State": "Active",
      "Opened": true,
      "Clicked": false,
      "Bounced": false,
      "Unsubscribed": false
    }
  ],
  "Recipients": [
    {
      "EmailAddress": "user2@example.com",
      "Date": "2023-12-01T10:30:00+00:00",
      "State": "Active"
    }
  ]
}
```

### Get Campaign Opens

**Endpoint:** `GET /campaigns/{campaignId}/opens.json`

**Description:** Get detailed open activity for a campaign with pagination support.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `page` (number, optional): Page number (default: 1).
- `pagesize` (number, optional): Page size (default: 1000, max: 1000).
- `orderfield` (string, optional): Field to order by (default: 'date').
- `orderdirection` (string, optional): Sort order direction ('asc' or 'desc', default: 'desc').

**Response Example:**
```json
{
  "Opens": [
    {
      "EmailAddress": "user@example.com",
      "Date": "2023-12-01T10:30:00+00:00",
      "State": "Active",
      "Opened": true,
      "Clicked": false,
      "UserAgent": "Mozilla/5.0 (Macintosh; Intel Mac OS 10.15.7; rv:75.0.0",
      "IPAddress": "192.168.1.1",
      "Country": "US",
      "City": "San Francisco",
      "State": "Active"
    }
  ],
  "NumberOfPages": 2,
  "Page": 1,
  "PageSize": 10,
  "TotalNumberOfRecords": 15,
  "OrderField": "date",
  "OrderDirection": "desc",
  "DateRerun": "2023-12-01T00:00:00+00:00",
  "TotalNumberOfRecords": 15
}
```

### Get Campaign Clicks

**Endpoint:** `GET /campaigns/{campaignId}/clicks.json`

**Description:** Get detailed click activity for a campaign with pagination support.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `page` (number, optional): Page number (default: 1).
- `pagesize` (number, optional): Page size (default: 1000, max: 1000).
- `orderfield` (string, optional): Field to order by (default: 'date').
- `orderdirection` (string, optional): Sort order direction ('asc' or 'desc', default: 'desc').
- `date` (string, optional): Filter clicks from specific date (format: YYYY-MM-DD).

**Response Example:**
```json
{
  "Clicks": [
    {
      "EmailAddress": "user@example.com",
      "Date": "2023-12-01T12:30:00+00:00",
      "UserAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; rv:75.0)",
      "IPAddress": "192.168.1.1",
      "Country": "US",
      "City": "New York",
      "State": "Active",
      "Clicked": true,
      "Link": "https://example.com/click"
    }
  ],
  "NumberOfPages": 3,
  "Page": 1,
  "PageSize": 10,
  "TotalNumberOfRecords": 25,
  "OrderField": "date",
  "OrderDirection": "desc",
  "DateRerun": "2023-12-01T00:00:00+00:00",
  "TotalNumberOfRecords": 25
}
```

### Get Campaign Bounces

**Endpoint:** `GET /campaigns/{campaignId}/bounces.json`

**Description:** Get bounce information for a campaign with pagination support.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `page` (number, optional): Page number (default: 1).
- `pagesize` (number, optional): Page size (default: 1000, max: 1000).
- `orderfield` (string, optional): Field to order by (default: 'date').
- `orderdirection` (string, optional): Sort order direction ('asc' or 'desc', default: 'desc').
- `date` (string, optional): Filter bounces from specific date.

**Response Example:**
```json
{
  "Bounces": [
    {
      "EmailAddress": "user@example.com",
      "Date": "2023-12-01T10:30:00:00+00:00",
      "State": "Bounced",
      "Reason": "Invalid Email",
      "BouncedDate": "2023-12-01T10:30:00:00+00:00"
    }
  ],
  "NumberOfPages": 1,
  "Page": 1,
  "PageSize": 1000,
  "TotalNumberOfRecords": 1,
  "OrderField": "date",
  "OrderDirection": "desc",
  "DateRerun": "2023-12-01T00:00:00+00:00"
}
```

### Get Campaign Unsubscribes

**Endpoint:** `GET /campaigns/{campaignId}/unsubscribes.json`

**Description:** Get unsubscribes for a campaign with pagination support.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `page` (number, optional): Page number (default: 1).
- `pagesize` (number, optional): Page size (default: 1000, max: 1000).
- `orderfield` (string, optional): Field to order by (default: 'date').
- `orderdirection` (string, optional): Sort order direction ('asc' or 'desc', default: 'desc').
- `date` (string, optional): Filter unsubscribes from specific date (format: YYYY-MM-DD).

**Response Example:**
```json
{
  "Unsubscribes": [
    {
      "EmailAddress": "user@example.com",
      "Date": "2023-12-01T10:30:00:00:00",
      "State": "Unsubscribed",
      "Reason": "User requested unsubscribe"
    }
  ],
  "NumberOfPages": 1,
  "Page": 1,
  "PageSize: 1000,
  "TotalNumberOfRecords": 1,
  "OrderField": "date",
  "OrderDirection": "desc",
  "DateRerun": "2023-12-01T00:00:00+00:00"
}
```

## Report API

### Get Campaign Email Client Usage

**Endpoint:** `GET /campaigns/{campaignId}/emailclientusage.json`

**Description:** Get email client usage statistics for a campaign.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.

**Response Example:**
```json
[
  {
    "Client": "Gmail",
    "Version": "Web-based (Chrome 119)",
    "Percentage": 45.5,
    "Clicks": 450,
    "Opens": 225,
    "UniqueClicks": 95
  },
  {
    "Client": "Apple Mail",
    "Version": "iOS Mail 16.0",
    "Percentage": 30.2,
    "Clicks": 302,
    "Opens": 151,
    "UniqueClicks": 27
  },
  {
    "Client": "Outlook",
    "Version": "2019 (macOS)",
    "Percentage": 15.3,
    "Clicks": 152,
    "Opens": 76,
    "UniqueClicks: 15
  }
]
```

### Get Client Aggregate Report

**Endpoint:** `GET /clients/{clientId}/aggregatereport.json`

**Description:** Get aggregate performance report across all campaigns for a client.

**Parameters:**
- `clientId` (string, required): Client identifier.
- `sentAfter` (string, optional): Filter campaigns sent after this date (YYYY-MM-DD).
- `sentBefore` (string, optional): Filter campaigns sent before this date (YYYY-MM-DD).
- `tags` (array, optional): Filter campaigns by tags.

**Response Example:**
```json
{
  "Sent": 500,
  "Delivered": 475,
  "Opened: 237,
  "Clicked": 68,
  "Bounced: 25,
  "Unsubscribed: 12,
  "SpamComplaints: 1,
  "TotalOpened": 0,
  "Clicked": 0,
  "Bounced": 0,
  "Unsubscribed": 0
}
```

### Get Client Dashboard Statistics

**Endpoint:** `GET /clients/{clientId}/dashboard.json`

**Description:** Get dashboard statistics for a client.

**Parameters:**
- `clientId` (string, required): Client identifier.

**Response Example:**
```json
{
  "TotalActiveSubscribers": 10000,
  "TotalUnsubscribed: 500,
  "TotalBounced: 50,
  "TotalDeleted: 10,
  "Lists": 25,
  "Segments": 5,
  "Templates": 3,
  "Campaigns": 50,
  "Growth": {
    "NewSubscribersThisMonth": 150,
    "ActiveSubscribers": 9850,
    "UnsubscribesThisMonth: 25,
    "UnsubscribesLastMonth: 5
  },
  "DashboardStats": {
    "Subscribers": {
      "Active": 9850,
      "Unsubscribed": 500,
      "Bounced": 50,
      "Deleted": 10,
    }
  }
}
```

### Export Campaign Report

**Endpoint:** `POST /campaigns/{campaignId}/export.json`

**Description:** Export campaign data in various formats for offline analysis.

**Parameters:**
- `campaignId` (string, required): Campaign identifier.
- `reportType` (string, required): Report type ('summary', 'opens', 'clicks', 'recipients', 'bounces', 'unsubscribes', 'spam').
- `format` (string, required): Export format ('csv', 'xlsx', 'json').
- `dateFrom` (string, optional): Start date filter.
- `dateTo` (string, optional): End date filter.

**Response Example:**
```json
{
  "ExportID": "export-abc123-def456",
  "Status": "Pending",
  "CreatedAt": "2023-12-01T00:00:00+00:00",
  "ExpiresAt": "2023-12-08T00:00:00:00",
  "ReportType": "summary",
  "Format": "csv",
  "CampaignID": "c1b2c3d4-e5f6-7890-1234567890",
  "DownloadUrl": "https://example.com/export/export.csv"
}
```

### Get Export Job Status

**Endpoint:** `GET /exports/{exportId}.json`

**Description:** Check the status of an export job.

**Parameters:**
- `exportId` (string, required): Export job identifier.

**Response Example:**
```json
{
  "ExportID": "export-abc123-def4-5678-90123-4567890",
  "Status": "Completed",
  "Progress": 100,
  "CreatedAt": "2023-12-01T00:00:00:00+00:00",
  "ExpiresAt": "2023-12-08T00:00:00:00",
  "FileUrl": "https://example.com/export.csv",
  "FileSize: "1024"
}
```

### Download Exported Report

**Endpoint:** `GET /exports/{exportId}/download.json`

**Description:** Download a completed export report file.

**Parameters:**
- `exportId` (string, required): Export job identifier.

**Response Example:**
```json
{
  "ExportID": "export-abc123-def4-5678-90123-4567890",
  "Status": "Completed",
  "Progress": 100,
  "CreatedAt": "2023-12-01T00:00:00:00+00:00",
  "ExpiresAt": "2023-12-08T00:00:00:00",
  "FileUrl": "https://example.com/export.csv",
  "FileSize": "1024"
}
```

## Error Codes

### Common HTTP Errors

| Status | Description | Example | Resolution |
|-------|-------------|------------|
|-------|-------------|------------|
| 400 | Bad Request | Invalid JSON | Check request format | `{"message": "Invalid JSON format"}` |
|-------|-------------|------------|
| 401 | Unauthorized | No API key | Check credentials | `{"message": "Invalid API credentials"}` |
|-------|-------------|------------|
| 429 | Too Many Requests | Rate limit exceeded | `{"message": "Rate limit exceeded"}` |
|-------|-------------|------------|
| 500 | Server Error | Internal Server Error | `{"message": "Internal Server Error"}` |
|-------|-------------|------------|

### Campaign Monitor Specific Errors

| Code | Message | Description | Resolution |
|------|-------------|------------|
| 1 | Invalid API Key | API key invalid | `{"message": "Invalid API key format"}` |
| 120 | Rate Limit | Too many requests | `{"message": "Rate limit exceeded"}` |
| 200 | Server Error | Internal Server Error | `{"message": "Server Error"}` |
| 203 | Not Found | Resource not found | `{"message": "Not found"}` |
| 121 | Invalid List ID | Invalid list ID | `{"message": "Invalid list ID format"}` |
| 200 | Campaign Error | Campaign error | `{"message": "Campaign error"}` |

## Rate Limits

### API Rate Limits

| Category | Limit | Period | Description |
|---------|--------|-------------|
| General API | 120/hr | | General API calls |
| Campaigns | 10/min | Campaign sending |
| Subscriber | 1000/hr | Subscriber operations |
| Export | 5/hr | Export operations |

### Rate Limit Headers

| Header | Description | Value |
|---------|-------------|-------------|
| X-RateLimit-Remaining | Requests remaining this hour |
| X-RateLimit-Reset | Timestamp when limit resets |
| Retry-After | Seconds to wait before retry |

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test suites
npm run test:unit
npm run test:integration
npm run test:mcp-tools
```

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Format code
npm run format

# Type checking
npm run type-check
```

## 📖 Performance Monitoring

The server provides built-in metrics for monitoring:

- **API Performance**: Request count, response times, error rates
- **Tool Execution**: Tool usage patterns, success/failure rates
- **Cache Performance**: Hit ratios and eviction patterns
- **Rate Limiting**: Compliance check and backoff patterns
- **Circuit Breaker**: State changes and recovery times

## 📝 Security

- **PII Protection**: All sensitive data is masked in logs
- **HTTPS Only**: Production environments require HTTPS connections
- **Input Validation**: All parameters validated before processing
- **No Credential Logging**: Credentials never logged or exposed
- **Error Recovery**: Graceful degradation with user-friendly messages

## 🔄 Support

- **Documentation**: [Full Documentation](https://github.com/campaignmonitor/campaign-monitor-mcp/docs)
- **Issues**: [GitHub Issues](https://github.com/campaignmonitor/campaign-monitor-mcp/issues)
- **Discussions**: [GitHub Discussions](https://github.com/campaignmonitor/campaign-monitor-mcp/discussions)
- **Email**: dev@campaignmonitor.com

---

<p align="center">
  <strong>Campaign Monitor MCP Server v1.0.0</strong><br>
  Production-ready MCP server for email marketing automation
</p>