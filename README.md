# Campaign Monitor MCP Server

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5.2.2-blue.svg" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-20.0.0+-green.svg" alt="Node.js">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License">
  <img src="https://img.shields.io/badge/Coverage-80%25-brightgreen.svg" alt="Coverage">
  <img src="https://img.shields.io/badge/MCP-1.0.0-purple.svg" alt="MCP">
</p>

A production-ready **Model Context Protocol (MCP)** server for [Campaign Monitor](https://www.campaignmonitor.com/) email marketing operations. This server provides 71 comprehensive MCP tools for managing email campaigns, lists, subscribers, segments, templates, and analytics with enterprise-grade reliability, security, and performance features.

## ✨ Features

### 🚀 Core Capabilities
- **71 MCP Tools** covering all Campaign Monitor operations
- **Client Discovery** - Multi-account management
- **Campaign Lifecycle** - Create, send, schedule, and analyze campaigns
- **List Management** - Subscriber management with validation
- **Segment Management** - Dynamic segment creation and testing
- **Template Management** - Template operations with validation
- **Comprehensive Reporting** - Campaign analytics and client metrics

### 🛡️ Advanced Features
- **Rate Limiting** - Intelligent throttling with Campaign Monitor API limits
- **Circuit Breaker** - Automatic failure recovery and protection
- **Idempotency** - Safe operation retry and duplicate prevention
- **Response Caching** - Intelligent caching with multiple strategies
- **Safety Flags** - Operation validation and protection
- **Error Recovery** - Comprehensive error handling with retry logic

### 🔒 Security & Reliability
- **PII Redaction** - Automatic sensitive data masking in logs
- **TLS Enforcement** - Secure HTTP connections
- **Input Validation** - Comprehensive parameter validation
- **Error Handling** - Graceful degradation and recovery
- **Observability** - Structured logging with correlation tracking
- **Testing** - 80%+ code coverage with comprehensive test suite

## 🚀 Quick Start

### Prerequisites
- **Node.js** 20.0.0 or higher
- **Campaign Monitor** account with API credentials
- **TypeScript** (included)

### Installation

```bash
# Clone the repository
git clone https://github.com/campaignmonitor/campaign-monitor-mcp.git
cd campaign-monitor-mcp

# Install dependencies
npm install

# Build the project
npm run build
```

### Configuration

Create a `.env` file in the root directory:

```bash
# Campaign Monitor API Credentials
CM_API_KEY=your-api-key-here
# OR
CM_BEARER_TOKEN=your-bearer-token-here

# Optional: Custom Configuration
CM_BASE_URL=https://api.createsend.com/api/v3.3
LOG_LEVEL=info
CM_DEFAULT_PAGESIZE=1000
HTTP_TIMEOUT_MS=30000
RETRY_MAX=3
```

### Usage

#### Development Mode
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

#### Docker (Recommended)
```bash
# Build Docker image
npm run docker:build

# Run with Docker
npm run docker:run
```

#### Direct MCP Usage
```bash
# Install as global CLI
npm install -g ./dist/

# Run the MCP server
campaign-monitor-mcp
```

## 📚 MCP Tools Reference

### Client Discovery Tools (8 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.list_clients` | List all accessible client accounts | None |
| `cm.client_lists` | Get lists for a specific client | `clientId`, pagination |
| `cm.client_segments` | Get segments for a specific client | `clientId`, pagination |
| `cm.client_templates` | Get templates for a specific client | `clientId`, pagination |
| `cm.client_campaigns_draft` | Get draft campaigns | `clientId`, pagination |
| `cm.client_campaigns_scheduled` | Get scheduled campaigns | `clientId`, pagination |
| `cm.client_campaigns_sent` | Get sent campaigns with filtering | `clientId`, filters, pagination |
| `cm.client_details` | Get detailed client information | `clientId` |

### Campaign Management Tools (13 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.create_campaign` | Create new email campaign | Campaign details |
| `cm.get_campaign` | Get campaign details | `campaignId` |
| `cm.update_campaign` | Update existing campaign | `campaignId`, campaign details |
| `cm.delete_campaign` | Delete draft campaign | `campaignId` |
| `cm.send_campaign` | Send or schedule campaign | `campaignId`, send options |
| `cm.unschedule_campaign` | Unschedule campaign | `campaignId` |
| `cm.send_preview` | Send preview to test recipients | `campaignId`, preview recipients |
| `cm.get_campaign_summary` | Get campaign statistics | `campaignId` |
| `cm.get_campaign_opens` | Get open activity details | `campaignId`, pagination |
| `cm.get_campaign_clicks` | Get click activity details | `campaignId`, pagination |
| `cm.get_campaign_bounces` | Get bounce information | `campaignId`, pagination |
| `cm.get_campaign_recipients` | Get recipient activity | `campaignId`, pagination |
| `cm.get_campaign_lists_segments` | Get lists/segments used | `campaignId` |

### List Management Tools (10 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.create_list` | Create new email list | List details |
| `cm.get_list` | Get list details | `listId` |
| `cm.update_list` | Update existing list | `listId`, list details |
| `cm.delete_list` | Delete list | `listId` |
| `cm.get_active_subscribers` | Get active subscribers | `listId`, pagination, filters |
| `cm.get_unsubscribed_subscribers` | Get unsubscribed subscribers | `listId`, pagination, filters |
| `cm.get_bounced_subscribers` | Get bounced subscribers | `listId`, pagination, filters |
| `cm.add_subscribers` | Add new subscribers | `listId`, subscribers |
| `cm.unsubscribe_subscribers` | Unsubscribe subscribers | `listId`, email addresses |
| `cm.validate_emails` | Validate email addresses | Email addresses |

### Segment Management Tools (9 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.create_segment` | Create rule-based segment | `listId`, segment details |
| `cm.get_segment` | Get segment details | `segmentId` |
| `cm.update_segment` | Update existing segment | `segmentId`, segment details |
| `cm.delete_segment` | Delete segment | `segmentId` |
| `cm.get_segment_subscribers` | Get segment subscribers | `segmentId`, pagination |
| `cm.get_segment_rules` | Get segment rules | `segmentId` |
| `cm.test_segment_rules` | Test segment rules | `segmentId` |
| `cm.get_segment_stats` | Get segment statistics | `segmentId` |
| `cm.refresh_segment` | Refresh segment based on rules | `segmentId` |

### Template Management Tools (15 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.create_template` | Create new template | Template details |
| `cm.get_template` | Get template details | `templateId` |
| `cm.update_template` | Update existing template | `templateId`, template details |
| `cm.delete_template` | Delete template | `templateId` |
| `cm.get_template_preview` | Get preview URL | `templateId` |
| `cm.get_template_screenshot` | Get screenshot URL | `templateId` |
| `cm.get_template_content_variables` | Get template variables | `templateId` |
| `cm.validate_template` | Validate template HTML | `templateId`, HTML content |
| `cm.clone_template` | Clone existing template | `templateId`, clone details |
| `cm.get_template_stats` | Get usage statistics | `templateId` |
| `cm.update_template_name` | Update template name | `templateId`, name |
| `cm.get_template_html` | Get HTML content | `templateId` |
| `cm.get_template_text` | Get text content | `templateId` |
| `cm.get_template_usage` | Get campaign usage | `templateId` |
| `cm.update_template_content` | Update template content | `templateId`, content |

### Reporting Tools (16 tools)
| Tool | Description | Parameters |
|------|-------------|------------|
| `cm.get_campaign_recipients` | Get recipient activity | `campaignId`, pagination |
| `cm.get_campaign_email_clients` | Get email client statistics | `campaignId` |
| `cm.get_campaign_lists_segments` | Get lists/segments used | `campaignId` |
| `cm.get_campaign_spam_complaints` | Get spam complaints | `campaignId`, pagination |
| `cm.get_campaign_unsubscribes` | Get unsubscribes | `campaignId`, pagination |
| `cm.get_client_campaigns_summary` | Get campaigns summary | `clientId`, filters, pagination |
| `cm.get_client_aggregate_report` | Get aggregate report | `clientId`, date range |
| `cm.get_client_dashboard_stats` | Get dashboard statistics | `clientId` |
| `cm.get_client_subscriber_stats` | Get subscriber statistics | `clientId` |
| `cm.get_client_recent_activity` | Get recent activity | `clientId`, limit |
| `cm.get_client_growth_stats` | Get growth statistics | `clientId` |
| `cm.get_client_list_stats` | Get list statistics | `clientId` |
| `cm.export_campaign_report` | Export campaign data | `campaignId`, export options |
| `cm.get_export_job_status` | Check export status | `exportId` |
| `cm.download_exported_report` | Download completed export | `exportId` |
| `cm.get_client_api_usage` | Get API usage statistics | `clientId`, date range |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `CM_API_KEY` | Campaign Monitor API key | - | ✅* |
| `CM_BEARER_TOKEN` | Campaign Monitor bearer token | - | ✅* |
| `CM_BASE_URL` | Campaign Monitor API base URL | `https://api.createsend.com/api/v3.3` | ❌ |
| `LOG_LEVEL` | Logging level (`error`, `warn`, `info`, `debug`) | `info` | ❌ |
| `CM_DEFAULT_PAGESIZE` | Default pagination size | `1000` | ❌ |
| `HTTP_TIMEOUT_MS` | HTTP request timeout | `30000` | ❌ |
| `RETRY_MAX` | Maximum retry attempts | `3` | ❌ |

*One of `CM_API_KEY` or `CM_BEARER_TOKEN` is required.

### Advanced Configuration

The server can be configured programmatically by modifying the configuration object before starting:

```typescript
import { CampaignMonitorMCPServer } from './dist/server.js';

const server = new CampaignMonitorMCPServer();

// Custom configuration
server.updateConfig({
  rateLimitConfig: {
    maxRetries: 5,
    baseDelayMs: 500,
  },
  cacheConfig: {
    defaultTtlMs: 10 * 60 * 1000, // 10 minutes
  },
  safetyConfig: {
    maxSubscribersPerOperation: 50000,
    requireDestructiveConfirmation: true,
  }
});

await server.start();
```

## 🧪 Development

### Setup

```bash
# Clone the repository
git clone https://github.com/campaignmonitor/campaign-monitor-mcp.git
cd campaign-monitor-mcp

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your API credentials

# Start development server
npm run dev
```

### Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run specific test suites
npm run test:unit
npm run test:integration
npm run test:api
npm run test:mcp-tools
```

### Linting and Formatting

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check

# Type checking
npm run type-check
```

### Build

```bash
# Build for production
npm run build

# Clean build artifacts
npm run clean
```

## 🐳 Architecture

### Project Structure

```
src/
├── cm/                    # Campaign Monitor integration
│   ├── client.ts          # Base HTTP client
│   ├── auth.ts            # Authentication helpers
│   ├── http.ts            # HTTP utilities
│   ├── retry.ts           # Retry logic
│   ├── api/               # API modules
│   │   ├── clients.ts      # Client operations
│   │   ├── campaigns.ts    # Campaign operations
│   │   ├── lists.ts        # List operations
│   │   ├── segments.ts     # Segment operations
│   │   ├── templates.ts    # Template operations
│   │   └── reports.ts      # Reporting operations
│   └── tools/             # MCP tool handlers
│       ├── clients.ts     # Client discovery tools
│       ├── campaigns.ts   # Campaign management tools
│       ├── lists.ts       # List management tools
│       ├── segments.ts    # Segment management tools
│       ├── templates.ts   # Template management tools
│       └── reports.ts     # Reporting tools
├── types/                 # TypeScript type definitions
│   ├── clients.ts        # Client-related types
│   ├── campaigns.ts      # Campaign-related types
│   ├── lists.ts          # List-related types
│   ├── segments.ts       # Segment-related types
│   ├── templates.ts      # Template-related types
│   ├── reports.ts        # Reporting-related types
│   └── errors.ts         # Error type definitions
├── util/                 # Utility modules
│   ├── config.ts         # Configuration management
│   ├── logger.ts         # Structured logging
│   ├── sanitize.ts       # Input sanitization
│   ├── pagination.ts     # Pagination helpers
│   ├── ratelimit.ts      # Rate limiting
│   ├── safety.ts         # Safety checks
│   ├── idempotency.ts    # Idempotency management
│   ├── cache.ts          # Response caching
│   └── errorrecovery.ts  # Error recovery
├── server.ts             # Main MCP server
└── config.ts             # Configuration exports
```

### Design Principles

1. **Security First**: All operations prioritize security with PII redaction, TLS enforcement, and input validation
2. **Robust Error Handling**: Comprehensive error recovery with circuit breakers and retry logic
3. **High Performance**: Intelligent caching, rate limiting, and connection pooling
4. **Observability**: Structured logging with correlation tracking and comprehensive metrics
5. **Type Safety**: Full TypeScript coverage with Zod validation
6. **Constitutional Governance**: Built-in compliance with defined principles and governance

### MCP Integration

The server implements the Model Context Protocol specification with:

- **Tool Registration**: Dynamic tool discovery and registration
- **Request Validation**: Comprehensive parameter validation using Zod schemas
- **Response Formatting**: Standardized MCP response format with resources
- **Error Handling**: Graceful error responses with user-friendly messages
- **Resource Generation**: Proper MIME types and URI encoding

## 📊 Monitoring and Observability

### Logging

The server provides structured logging with:

- **PII Redaction**: Automatic masking of sensitive information
- **Correlation Tracking**: Request/response correlation IDs
- **Multiple Log Levels**: Error, warn, info, debug with configuration
- **Structured Output**: JSON format for log aggregation
- **Context Enrichment**: Rich context with operation details

### Metrics

Built-in metrics for:

- **API Requests**: Request count, response times, error rates
- **Tool Execution**: Tool usage patterns, success/failure rates
- **Rate Limiting**: Rate limit compliance and backoff patterns
- **Cache Performance**: Hit ratios, eviction patterns
- **Circuit Breaker**: State changes and recovery times

### Health Checks

```typescript
// Example: Health check endpoint implementation
import { healthCheck } from './dist/util/health-check';

const status = await healthCheck();
console.log({
  status: status.isHealthy ? 'healthy' : 'unhealthy',
  checks: status.checks,
  timestamp: new Date().toISOString(),
});
```

## 🔒 Security

### Authentication

- **API Key Authentication**: Standard Campaign Monitor API key
- **Bearer Token Support**: OAuth 2.0 bearer token authentication
- **Credential Validation**: Proper format and validation of credentials
- **Secure Storage**: Credentials never logged or exposed

### Data Protection

- **PII Redaction**: Automatic masking of email addresses, API keys, tokens
- **TLS Enforcement**: HTTPS required in production environments
- **Input Validation**: Comprehensive parameter validation and sanitization
- **Safe Defaults**: Secure defaults for all configuration options

### Safety Features

- **Operation Validation**: Pre-execution safety checks
- **Rate Limiting**: Compliance with Campaign Monitor API limits
- **Circuit Breaker**: Automatic failure protection
- **Idempotency**: Safe operation retry without side effects

## 📈 Performance

### Caching

Multiple caching strategies:

- **Client Data Cache**: 15-minute TTL for client information
- **Campaign Data Cache**: 5-minute TTL for campaign data
- **API Response Cache**: 2-minute TTL for API responses
- **Statistics Cache**: 30-second TTL for analytics data

### Rate Limiting

Campaign Monitor API compliance:

- **General API**: 120 requests per hour
- **Campaign Sending**: 10 requests per minute
- **Subscriber Operations**: 1,000 requests per hour
- **Export Operations**: 5 requests per hour

### Connection Pooling

- **Keep-Alive Connections**: Persistent HTTP connections
- **Request Batching**: Efficient use of API connections
- **Timeout Management**: Configurable timeouts per operation type

## 🐛 Docker Support

### Dockerfile

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

USER nodejs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node dist/health-check.js

CMD ["node", "dist/server.js"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  campaign-monitor-mcp:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - CM_API_KEY=${CM_API_KEY}
      - LOG_LEVEL=info
    restart: unless-stopped
    volumes:
      - ./logs:/app/logs
    healthcheck:
      test: ["CMD", "node", "dist/health-check.js"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Quality

- **TypeScript**: All code must be typed
- **ESLint**: Code must pass linting with zero warnings
- **Prettier**: Code must be properly formatted
- **Tests**: All tests must pass with 80%+ coverage
- **Documentation**: Changes must be documented

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Full Documentation](https://github.com/campaignmonitor/campaign-monitor-mcp/docs)
- **Issues**: [GitHub Issues](https://github.com/campaignmonitor/campaign-monitor-mcp/issues)
- **Discussions**: [GitHub Discussions](https://github.com/campaignmonitor/campaign-monitor-mcp/discussions)
- **Email**: dev@campaignmonitor.com

## 📖 References

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Campaign Monitor API Documentation](https://www.campaignmonitor.com/api/v3/)
- [Campaign Monitor Developer Center](https://www.campaignmonitor.com/developers/)
- [MCP SDK for TypeScript](https://github.com/modelcontextprotocol/sdk)

---

<p align="center">
  <strong>Campaign Monitor MCP Server v1.0.0</strong><br>
  Production-ready MCP server for email marketing automation
</p>