<!--
Sync Impact Report
Version change: 0.0.0 → 1.0.0
List of modified principles: N/A (initial creation)
Added sections:
- All sections (initial creation)
Removed sections: N/A
Templates requiring updates:
- ⚠ plan-template.md (to be created)
- ⚠ spec-template.md (to be created)
- ⚠ tasks-template.md (to be created)
- ⚠ commands/constitution.md (to be created)
Follow-up TODOs: N/A
-->

# Campaign Monitor MCP Constitution

**Constitution Version:** 1.0.0
**Ratification Date:** 2025-10-07
**Last Amended Date:** 2025-10-07

## Project Identity

**Project Name:** Campaign Monitor MCP
**Mission:** Build a Model Context Protocol (MCP) server that provides ergonomic, secure, and reliable access to Campaign Monitor email marketing operations for multiple clients/brands.

## Guiding Principles

### 1. Security-First Design
All operations MUST prioritize API key and OAuth token security, enforce TLS 1.2+ connections, and implement strict PII hygiene. No credentials or email content SHALL be logged. All inputs MUST be validated and sanitized.

**Rationale:** The system handles sensitive email marketing data and API credentials. Security breaches could compromise client data and brand reputation.

### 2. Robust Error Handling
Every API interaction MUST implement uniform error shapes with proper HTTP status mapping, Campaign Monitor error code preservation, and explicit retryability flags. Rate limiting (429) and server errors (5xx) MUST trigger exponential backoff with jitter.

**Rationale:** Campaign Monitor API has specific error codes and rate limits. Consistent error handling enables reliable client integrations and proper debugging.

### 3. Observable Operations
All MCP tool calls MUST emit structured logs with request method, path, status, latency, and attempt count. Metrics SHALL be tracked for tool calls, errors by code, retry counts, and p95 latencies. PII MUST be redacted from logs.

**Rationale:** Production operations require visibility into system performance, error rates, and usage patterns for troubleshooting and optimization.

### 4. Idempotency & Safety
Where possible, operations SHOULD be designed for idempotency. Destructive operations (send, delete, unschedule) MUST include optional safety flags for dry-run validation before execution.

**Rationale:** Email campaigns can have significant business impact. Safety mechanisms prevent accidental sends or deletions during development and operations.

### 5. Pagination & Performance
All list operations MUST support pagination with configurable page sizes (max 1000). Implementations SHOULD default to reasonable page sizes and provide utilities for clients to paginate through large datasets efficiently.

**Rationale:** Campaign Monitor APIs can return large datasets (campaigns, subscribers, reports). Proper pagination prevents memory issues and timeouts.

### 6. Extensible Architecture
The codebase MUST be organized by domain (campaigns, clients, lists, templates, reports) with clear separation of concerns. New API endpoints SHOULD be easily added following existing patterns.

**Rationale:** Campaign Monitor v3.3 API has extensive functionality. A structured approach enables manageable growth and maintenance.

## Governance

### Amendment Procedure
1. **Proposal:** Any principle change MUST be documented with rationale and impact analysis.
2. **Review:** Changes MUST be reviewed against existing implementation patterns and test coverage.
3. **Version Update:** Constitution version MUST follow semantic versioning:
   - MAJOR: Backward-incompatible governance or principle redefinitions
   - MINOR: New principle additions or material guidance expansions
   - PATCH: Clarifications, wording fixes, non-semantic refinements

### Compliance Review
- All code changes MUST be reviewed against constitution principles
- Test coverage MUST validate error handling, security constraints, and pagination behavior
- Documentation updates MUST align with observable operations and safety principles

### Template Synchronization
This constitution serves as the source of truth for project templates. Any principle changes MUST propagate to:
- Plan templates (constitution checks)
- Specification templates (scope/requirements alignment)
- Task templates (principle-driven categorization)
- Command templates (updated references)

## Technical Mandates

### Language & Runtime
- **Primary:** Node.js 20+ with TypeScript
- **Interface:** MCP over stdio via `@modelcontextprotocol/sdk`
- **HTTP:** Native `fetch` with hardened defaults
- **Validation:** Zod schemas for all inputs/outputs

### Configuration
All configuration MUST be via environment variables:
- `CM_BASE_URL`: Campaign Monitor API endpoint
- `CM_API_KEY` OR `CM_BEARER_TOKEN`: Authentication (exclusive)
- `CM_DEFAULT_PAGESIZE`: Pagination default (≤1000)
- `LOG_LEVEL`: Logging verbosity
- `HTTP_TIMEOUT_MS`: Request timeout (default 15000)
- `RETRY_MAX`: Maximum retry attempts (default 3)

### Testing Requirements
- **Unit Tests:** Schema validation, error mapping, retry logic
- **Integration Tests:** Mocked HTTP interactions for all endpoints
- **Contract Tests:** Optional sandbox API validation with flag guards
- **Security Tests:** Credential handling, PII redaction, input validation

### Documentation Standards
- All MCP tools MUST have clear input/output documentation
- Error scenarios MUST be documented with resolution guidance
- Setup instructions MUST include security configuration
- Examples MUST demonstrate safe operation patterns