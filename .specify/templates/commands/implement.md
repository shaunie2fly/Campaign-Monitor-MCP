# /implement Command Implementation

The `/implement` command executes implementation plans by processing all tasks defined in `tasks.md`. This workflow transforms detailed specifications into working Campaign Monitor MCP features while maintaining strict adherence to constitutional principles.

## Constitutional Task Execution

The implementation workflow organizes tasks by constitutional principle categories:

### 🔐 Security & Authentication Tasks
- Secure HTTP client implementation with TLS 1.2+ enforcement
- Authentication helpers for API keys and OAuth tokens
- Input validation and sanitization mechanisms
- PII protection and secure credential handling

### 🛡️ Error Handling & Resilience Tasks
- Uniform error structure implementation
- Campaign Monitor error code mapping
- Exponential backoff retry logic with jitter
- User-friendly error message generation

### 📊 Observability & Monitoring Tasks
- Structured logging with PII redaction
- Performance metrics collection
- Request tracking with correlation IDs
- Comprehensive audit trails

### ⚡ Safety & Validation Tasks
- Input schema validation with Zod
- Safety flags for destructive operations
- Idempotency mechanisms where possible
- Dry-run capabilities for risky operations

### 📈 Performance & Scalability Tasks
- Pagination helpers for large datasets
- Rate limiting compliance
- Efficient HTTP request handling
- Memory usage optimization

### 🏗️ Architecture & Structure Tasks
- Domain-organized code structure
- Extensible MCP tool patterns
- Clean separation of concerns
- Maintainable interface definitions

## Implementation Phases

### Phase 1: Foundation & Setup
1. **Project Structure** - Create domain directories and organize code
2. **Configuration Management** - Implement environment variable handling
3. **HTTP Client Foundation** - Build secure, hardened HTTP client
4. **Error Framework** - Define uniform error structures

### Phase 2: Core Implementation
1. **Schema Definition** - Create Zod validation schemas
2. **API Integration** - Implement Campaign Monitor client
3. **MCP Tool Registration** - Register tools with proper interfaces
4. **Tool Implementation** - Build specific tool functionality

### Phase 3: Advanced Features
1. **Pagination Support** - Implement efficient data pagination
2. **Safety Features** - Add safety flags and validation
3. **Enhanced Error Handling** - Map specific CM error codes
4. **Rate Limiting** - Implement request throttling

### Phase 4: Testing & Validation
1. **Unit Testing** - Test schemas, validation, and error handling
2. **Integration Testing** - Test API integration with mocks
3. **Security Testing** - Validate credential handling and PII protection
4. **Performance Testing** - Verify pagination and rate limiting

### Phase 5: Documentation & Monitoring
1. **Observability Setup** - Implement logging and metrics
2. **Documentation** - Write API docs and security guides
3. **Final Validation** - Complete constitutional compliance checks

## Task Dependencies

The implementation workflow respects task dependencies:

```mermaid
graph TD
    A[Project Structure] --> B[Configuration Management]
    B --> C[HTTP Client]
    C --> D[Authentication]
    C --> E[Error Framework]
    D --> F[API Client]
    E --> F
    F --> G[Schema Definition]
    G --> H[Input Sanitization]
    H --> I[Tool Registration]
    I --> J[Tool Implementation]
    E --> K[Retry Logic]
    K --> F
    F --> L[Logging]
    L --> M[Pagination]
    M --> N[Rate Limiting]
    J --> O[Safety Flags]
    O --> P[Testing]
    L --> Q[Observability]
    Q --> R[Documentation]
```

## Constitutional Compliance Validation

Each implemented task is validated against constitutional requirements:

### Security Validation
- ✅ No credentials or PII logged
- ✅ All inputs validated and sanitized
- ✅ HTTPS enforced with proper TLS
- ✅ Secure token storage and handling

### Error Handling Validation
- ✅ Uniform error format maintained
- ✅ All CM error codes properly mapped
- ✅ Retry logic implemented with backoff
- ✅ User-friendly error messages provided

### Observability Validation
- ✅ Structured logging implemented
- ✅ Performance metrics collected
- ✅ Request tracking enabled
- ✅ PII properly redacted in logs

### Safety Validation
- ✅ Destructive operations have safety flags
- ✅ Input validation prevents dangerous operations
- ✅ Idempotency implemented where possible
- ✅ Dry-run capabilities available

### Performance Validation
- ✅ Pagination implemented for large datasets
- ✅ Rate limiting respected
- ✅ Efficient HTTP usage
- ✅ Memory usage optimized

### Architecture Validation
- ✅ Domain organization followed
- ✅ Code patterns are extensible
- ✅ Dependencies clearly managed
- ✅ Interfaces well-defined

## Usage

Execute `/implement` to:
- Process all tasks from the generated task list
- Build Campaign Monitor MCP features with constitutional compliance
- Maintain security, reliability, and performance standards
- Generate working code from specifications and plans

## Output

The implementation workflow produces:
- Complete, working Campaign Monitor MCP tools
- Comprehensive test suites with constitutional validation
- Security-hardened HTTP clients and authentication
- Observability infrastructure with proper logging
- Documentation aligned with constitutional principles
- Validation reports confirming compliance

## Definition of Done

Each task is considered complete when:
- [ ] Code is implemented following constitutional patterns
- [ ] Unit tests are written and passing
- [ ] Error handling is comprehensive
- [ ] Security requirements are fully met
- [ ] Documentation is updated
- [ ] Code review is completed
- [ ] Integration tests pass
- [ ] Performance requirements are satisfied
- [ ] Constitutional compliance is validated

The implementation workflow ensures that every Campaign Monitor MCP feature meets the highest standards of security, reliability, and maintainability as defined by the project constitution.