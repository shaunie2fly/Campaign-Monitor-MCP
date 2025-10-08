# Implementation Plan: [FEATURE_NAME]

**Constitution Check:**
- ✅ Security-First Design: All operations use secure auth and PII protection
- ✅ Robust Error Handling: Uniform error shapes with proper retry logic
- ✅ Observable Operations: Structured logging with metrics and redaction
- ✅ Idempotency & Safety: Safety flags for destructive operations
- ✅ Pagination & Performance: Efficient data access with configurable limits
- ✅ Extensible Architecture: Domain-organized code following existing patterns

## Overview
[Brief description of what this feature accomplishes and why it matters]

## Scope
### Inclusions
- [What will be implemented]
- [API endpoints to be added]
- [MCP tools to be created]

### Exclusions
- [What will NOT be implemented in this iteration]
- [Future enhancements deferred]

## Architecture & Design

### MCP Tools
[List of MCP tools with their signatures]

```typescript
// Tool interfaces
interface [ToolName]Input {
  // Input schema
}

interface [ToolName]Output {
  // Output schema
}
```

### API Integration
- **Campaign Monitor Endpoints:** [List of CM API endpoints]
- **Authentication:** [Auth method requirements]
- **Rate Limiting:** [Rate limit considerations]

### Error Handling Strategy
- **Mapped Error Codes:** [CM error codes to handle]
- **Retry Logic:** [Which errors trigger retries]
- **User-Facing Messages:** [Error message strategy]

## Implementation Tasks

### Phase 1: Core Implementation
- [ ] HTTP client integration
- [ ] Authentication setup
- [ ] Input validation schemas
- [ ] Basic API request/response handling

### Phase 2: MCP Tools
- [ ] Tool registration and interface definitions
- [ ] Implementation of [Tool 1]
- [ ] Implementation of [Tool 2]
- [ ] Error handling integration

### Phase 3: Advanced Features
- [ ] Pagination support
- [ ] Rate limiting and retries
- [ ] Safety flags for destructive operations
- [ ] Comprehensive error mapping

### Phase 4: Testing & Documentation
- [ ] Unit tests for schemas and validation
- [ ] Integration tests with mocked HTTP
- [ ] Error scenario testing
- [ ] Documentation and examples

## Technical Specifications

### Configuration Requirements
```env
# Required environment variables
CM_BASE_URL=https://api.createsend.com/api/v3.3
CM_API_KEY=your_api_key_here
# OR
CM_BEARER_TOKEN=your_bearer_token_here

# Optional configuration
CM_DEFAULT_PAGESIZE=1000
LOG_LEVEL=info
HTTP_TIMEOUT_MS=15000
RETRY_MAX=3
```

### Dependencies
- **Required:** [List of new dependencies]
- **Development:** [List of dev dependencies]

### Code Organization
```
/src/
├── cm/
│   ├── tools/[domain].ts      # Tool implementations
│   └── http.ts               # HTTP client (existing)
├── types/
│   └── [domain].ts           # Zod schemas
└── server.ts                 # MCP server (existing)
```

## Testing Strategy

### Unit Tests
- Schema validation for all inputs/outputs
- Error mapping logic
- Retry mechanism behavior
- Configuration validation

### Integration Tests
- Mock HTTP responses for each API endpoint
- Error scenarios (4xx, 5xx, rate limits)
- Authentication flow testing
- Pagination behavior

### Contract Tests (Optional)
- Sandbox API validation (flag-guarded)
- End-to-end workflow testing
- Performance benchmarks

## Security Considerations

### Input Validation
- All inputs validated via Zod schemas
- Email address format validation
- URL validation for external resources
- Array size limits (e.g., preview recipients ≤15)

### PII Protection
- No logging of API keys or tokens
- Email address redaction in logs
- Message body exclusion from logs
- Request/response sanitization

### Rate Limiting
- Respect Campaign Monitor rate limits
- Exponential backoff for retries
- Request throttling when necessary

## Monitoring & Observability

### Logging
- Request method, path, status, latency
- Error details with CM error codes
- Retry attempts and backoff timing
- PII-redacted request parameters

### Metrics
- Tool invocation counts
- Error rates by type
- Response time percentiles
- Retry frequency and success rates

## Rollout Plan

### Internal Testing
- [ ] Local development with API key
- [ ] Integration test suite execution
- [ ] Error scenario validation
- [ ] Performance testing

### Beta Release
- [ ] Limited user testing
- [ ] Feedback collection and iteration
- [ ] Documentation review
- [ ] Security audit

### General Availability
- [ ] Full release deployment
- [ ] User documentation publication
- [ ] Support process establishment
- [ ] Monitoring dashboard setup

## Acceptance Criteria

1. **Functional Requirements**
   - [ ] All MCP tools function as documented
   - [ ] Error handling covers all documented scenarios
   - [ ] Pagination works for large datasets
   - [ ] Safety flags prevent accidental destructive actions

2. **Non-Functional Requirements**
   - [ ] No credentials or PII logged
   - [ ] Rate limits respected with proper backoff
   - [ ] Response times meet performance targets
   - [ ] Code follows project architectural patterns

3. **Documentation Requirements**
   - [ ] Tool documentation is complete and accurate
   - [ ] Setup instructions include security guidance
   - [ ] Examples demonstrate safe usage patterns
   - [ ] Error scenarios are documented with resolutions

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|---------|------------|
| [Risk 1] | [High/Medium/Low] | [Mitigation strategy] |
| [Risk 2] | [High/Medium/Low] | [Mitigation strategy] |

## Timeline Estimate

- **Phase 1 (Core):** [X] days
- **Phase 2 (Tools):** [X] days
- **Phase 3 (Advanced):** [X] days
- **Phase 4 (Testing):** [X] days
- **Buffer/Polish:** [X] days

**Total Estimated Duration:** [X] days