# Development Guide

This guide covers the complete development workflow for the Campaign Monitor MCP server, including setup, development, testing, and deployment.

## 🚀 Development Setup

### Prerequisites

- **Node.js** 20.0.0 or higher
- **TypeScript** 5.2.2 or higher
- **Git** for version control
- **Campaign Monitor** account with API access

### Initial Setup

```bash
# Clone the repository
git clone https://github.com/campaignmonitor/campaign-monitor-mcp.git
cd campaign-monitor-mcp

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your Campaign Monitor credentials:
# CM_API_KEY=your_api_key_here
# CM_BASE_URL=https://api.createsend.com/api/v3.3

# Install development dependencies
npm install --save-dev
```

### Project Structure

```
campaign-monitor-mcp/
├── .env.example                # Environment template
├── .env                     # Environment variables
├── .gitignore                # Git ignore patterns
├── jest.config.js               # Jest configuration
├── tsconfig.json               # TypeScript configuration
├── tsconfig.json               # TypeScript compilation config
├── package.json              # Package metadata
├── src/                     # Source code
│   ├── cm/                    # Campaign Monitor integration
│   │   ├── client.ts              # Base HTTP client
│   │   ├── auth.ts                # Authentication
│   │   ├── http.ts                # HTTP utilities
│   ├── api/                  # API modules
│   │   ├── clients.ts             # Client operations
│   │   ├── campaigns.ts          # Campaign operations
│   ├── tools/                 # MCP tool handlers
│   │   ├── clients.ts             # Client discovery tools
│   │   ├── campaigns.ts         # Campaign management tools
│   ├── types/                 # Type definitions
│   ├── util/                 # Utility modules
│   ├── server.ts               # Main MCP server
│   └── config.ts               # Configuration exports
├── tests/                    # Test files
│   ├── unit/                # Unit tests
│   ├── integration/           # Integration tests
│   ├── docs/                # Documentation
│   ├── api-reference.md       # API reference
│   ├── development-guide.md     # This guide
│   └── CHANGELOG.md            # Version history
└── dist/                    # Built code
```

## 🔧 Development Workflow

### 1. Environment Setup

Create a `.env` file with your Campaign Monitor credentials:

```bash
# Example configuration
CM_API_KEY=your_api_key_here
CM_BASE_URL=https://api.createsend.com/api/v3.3
LOG_LEVEL=info
CM_DEFAULT_PAGESIZE=1000
HTTP_TIMEOUT_MS=30000
RETRY_MAX=3
```

### 2. Development Mode

```bash
# Start development server
npm run dev

# Or start with nodemon
nodemon --exec "npm run dev"
```

The server will:
- Auto-reload on file changes
- Show structured logs
- Provide hot reloading for fast iteration

### 3. Testing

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

### 4. Linting and Formatting

```bash
# Check code style
npm run lint

# Auto-fix style issues
npm run lint:fix

# Format code
npm run format

# Type checking
npm run type-check
```

### 5. Build

```bash
# Build for production
npm run build

# Clean build artifacts
npm run clean
```

## 🧪 Development Best Practices

### Code Quality

- **TypeScript First**: Write everything in TypeScript with strict types
- **Immutable Patterns**: Prefer `const` over `let` when possible
- **Error Handling**: Use Result types and proper error boundaries
- **Input Validation**: Use Zod schemas for all external inputs
- **Testing**: Maintain 80%+ test coverage

### Security

- **No Credential Logging**: Never log API keys or PII
- **HTTPS Only**: Require HTTPS in production
- **Input Sanitization**: Validate all external inputs
- **Parameter Validation**: Use schema validation

### Performance

- **Connection Pooling**: Reuse HTTP connections when possible
- **Pagination**: Implement proper pagination for large datasets
- **Caching**: Use intelligent caching strategies
- **Rate Limiting**: Respect API rate limits

## 🔧 API Development

### Adding New Endpoints

1. **Create Type Definitions**

```typescript
// types/campaigns.ts
export interface CreateCampaignRequest {
  clientId: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  htmlUrl: string;
  textUrl?: string;
  listIds: string[];
  segmentIds: string[];
}
```

2. **Implement API Function**

```typescript
// src/cm/api/campaigns.ts
export async function createCampaign(request: CreateCampaignRequest): Promise<Campaign> {
  // Implementation here
}
```

3. **Add MCP Tool Handler**

```typescript
// src/cm/tools/campaigns.ts
export function getCampaignTools() {
  return {
    'cm.create_campaign': {
      description: 'Create new email campaign',
      inputSchema: CreateCampaignInputSchema,
      handler: async (request: any) => {
        // Implementation here
      }
    }
  };
}
```

4. **Register Tool**

```typescript
// src/server.ts
const campaignTools = getCampaignTools();
server.setRequestHandler('cm.create_campaign', campaignTools['cm.create_campaign'].handler);
```

### Error Handling Patterns

```typescript
// src/util/errorrecovery.ts
export class ErrorRecoveryManager {
  async execute<T>(
    operationName: string,
    fn: () => Promise<T>,
    options: RetryOptions
  ): Promise<T> {
    // Error recovery logic here
  }
}
```

## 🐛 Deployment

### Docker Deployment

#### Build Image

```bash
npm run docker:build
```

#### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  campaign-monitor-mcp:
    image: campaign-monitor-mcp:latest
    environment:
      - CM_API_KEY=${CM_API_KEY}
      - CM_BASE_URL=${CM_BASE_URL}
      - LOG_LEVEL=${LOG_LEVEL}
    ports:
      - "3000:3000"
    volumes:
      - ./logs:/app/logs
    restart: unless-stopped
```

#### Environment Configuration

**Production Environment Variables:**
- `CM_API_KEY`: Campaign Monitor API key
- `CM_BASE_URL`: API base URL
- `LOG_LEVEL`: Logging level
- `CM_DEFAULT_PAGESIZE`: Default pagination size
- `HTTP_TIMEOUT_MS`: Request timeout
- `RETRY_MAX`: Maximum retries

### Health Check

The server includes built-in health checking via `dist/health-check.js`. Add to `Dockerfile`:

```dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node dist/health-check.js
```

### Production Considerations

- Use `NODE_ENV=production`
- Set `LOG_LEVEL=error` for production
- Use process managers like PM2 or Kubernetes
- Implement horizontal pod autoscaling
- Set resource limits appropriately

## 🔍 Advanced Development

### Custom Configuration

```typescript
// src/config.ts
export const config = {
  cmBaseURL: process.env.CM_BASE_URL || 'https://api.createsend.com/api/v3.3',
  rateLimitConfig: {
    maxRetries: 5,
    baseDelayMs: 1000,
    jitterFactor: 0.1,
  }
};
```

### Custom Error Recovery

```typescript
// src/util/errorrecovery.ts
export const errorRecoveryManager = new ErrorRecoveryManager({
  retryConfig: {
    maxRetries: 5,
    baseDelayMs: 1000,
    maxDelayMs: 30000,
    jitterFactor: 0.1,
    circuitBreakerThreshold: 5,
    circuitBreakerTimeoutMs: 60000,
  },
  cacheConfig: {
    defaultTtlMs: 5 * 60 * 1000, // 5 minutes
    maxEntries: 1000,
    evictionStrategy: 'lru',
  },
  safetyConfig: {
    maxSubscribersPerOperation: 10000,
    requireDestructiveConfirmation: true,
    requireMarketingConsent: true,
  }
});
```

## 📊 Observability

### Structured Logging

```typescript
// src/util/logger.ts
const logger = logger.createChild();

// With correlation tracking
const childLogger = logger.createChild('my-operation-id');

// With context enrichment
logger.info('User created successfully', {
  context: { userId: '123', clientId: 'client-1' },
});
```

### Metrics Collection

```typescript
// Built-in metrics include:
// - API request/response metrics
// - Tool execution metrics
// - Cache performance metrics
// - Error recovery metrics
```

## 📋 Contributing

### Development Workflow

1. **Fork** the repository
2. **Create Feature Branch**: `git checkout -b feature/your-feature-name`
3. **Make Changes**: Code, test, and commit your changes
4. **Push**: Push your changes and open a Pull Request
5. **Review**: Code review process

### Code Quality Standards

- **TypeScript**: Use strict mode with proper typing
- **Testing**: 80%+ coverage requirement
- **ESLint**: Zero warnings requirement
- **Prettier**: Consistent code formatting
- **Documentation**: Document all changes

### Security Review

- **No PII**: Verify no sensitive data is logged
- **Input Validation**: All inputs must be validated
- **HTTPS**: Enforce secure connections
- **Credentials**: Never expose authentication

---

<p align="center">
  <strong>Campaign Monitor MCP Server v1.0.0</strong><br>
  <em>Production-ready MCP server for email marketing automation</em>
</p>