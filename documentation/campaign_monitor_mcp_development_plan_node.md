# Campaign Monitor MCP — Development Implementation Plan (Node.js)

## 0) Goal & Scope
Build a Model Context Protocol (MCP) server that manages Campaign Monitor (CM) email operations for multiple clients/brands: campaign creation, preview, scheduling/sending, unscheduling/deleting, and post‑send reporting. Phase 2 adds list/segment, templates, journeys, webhooks, and transactional.

**Primary outcomes**
- Ergonomic MCP tools that map cleanly to CM’s v3.3 REST endpoints.
- Robust auth (API key or OAuth), pagination, rate‑limit friendly retries, and structured errors.
- Testable, observable Node.js/TypeScript service that’s easy to extend.

---

## 1) Architecture
- **Runtime**: Node.js 20+, TypeScript.
- **Interface**: MCP over stdio (via `@modelcontextprotocol/sdk`).
- **HTTP**: native `fetch` with hardened defaults (timeouts, TLS 1.2+).
- **Config**: environment variables:
  - `CM_BASE_URL` (default `https://api.createsend.com/api/v3.3`)
  - `CM_API_KEY` (Basic auth) *or* `CM_BEARER_TOKEN` (OAuth access token)
  - `CM_DEFAULT_PAGESIZE` (e.g. 1000)
  - `LOG_LEVEL`, `HTTP_TIMEOUT_MS` (e.g. 15000), `RETRY_MAX` (e.g. 3)
- **Project structure**
  - `/src/server.ts` – MCP bootstrap and tool registration
  - `/src/cm/http.ts` – HTTP client, auth headers, error parsing, retry
  - `/src/cm/tools/*.ts` – tool implementations by domain (campaigns, clients, lists, templates, reports, webhooks)
  - `/src/types/*.ts` – zod schemas for inputs/outputs
  - `/src/util/paginate.ts` – pagination helpers
  - `/test/**` – integration tests (Nock or MSW for HTTP mocking)

**Non‑goals in v1**: UI, journey editing (read/report only), full subscriber CRUD (basic read), complex template editing (create/update via API is included, but no visual editor).

---

## 2) Authentication & Security
- **Modes**
  - *API key (Basic)*: username=`API_KEY`, password dummy value. Store per‑user or per‑workspace in your secrets vault.
  - *OAuth (Bearer)*: store access/refresh tokens; add token refresh hook (future).
- **Secret management**: pull from environment in dev; use platform secrets in prod.
- **Least privilege**: request minimal OAuth scopes (manage campaigns, lists as needed).
- **Transport**: enforce TLS1.2+; set `fetch` to reject insecure protocols.
- **PII hygiene**: avoid logging email addresses or message bodies; use hashed identifiers where possible.

---

## 3) Data & Error Model
- **Uniform error shape (tool failure payload)**
  ```ts
  type McpError = {
    httpStatus: number;
    code?: number;          // CM numeric code when present
    message: string;        // CM message or synthesized summary
    endpoint: string;
    requestId?: string;     // from response headers if exposed
    retryable: boolean;
  };
  ```
- **Date/time**: CM expects `YYYY-MM-DD HH:MM` in *client timezone* for scheduling and activity filters. Tools accept plain strings and pass through.
- **Pagination**: expose `page`, `pagesize`, `orderfield`, `orderdirection`, and optional `date` filter where CM supports them. Defaults: `page=1`, `pagesize=1000`.

---

## 4) MVP Tool Surface (Phase 1)
All tools return JSON content for straightforward consumption by MCP clients.

### Discovery
- `cm.list_clients()` → list client accounts.
- `cm.client_lists({ clientId })` → lists for a client.
- `cm.client_segments({ clientId })` → segments for a client.
- `cm.client_templates({ clientId })` → templates for a client.
- `cm.client_campaigns_draft({ clientId })` → draft campaigns.
- `cm.client_campaigns_scheduled({ clientId })` → scheduled campaigns.
- `cm.client_campaigns_sent({ clientId, sentFromDate?, sentToDate?, tags?, page?, pagesize?, orderdirection? })` → sent campaigns.

### Campaign creation & lifecycle
- `cm.create_campaign_draft({ clientId, name, subject, fromName, fromEmail, replyTo, htmlUrl, textUrl?, listIds?, segmentIds?, inlineCss? })` → returns `{ campaignId }`. Requires at least one list or segment.
- `cm.create_campaign_from_template({ clientId, name, subject, fromName, fromEmail, replyTo, templateId, templateContent, listIds?, segmentIds? })` → `{ campaignId }`.
- `cm.preview_campaign({ campaignId, recipients[] })` → test sends to up to 15 addresses.
- `cm.send_campaign({ campaignId, confirmationEmail, sendDate="Immediately" })` → schedule or send now.
- `cm.unschedule_campaign({ campaignId })`
- `cm.delete_campaign({ campaignId })`

### Reporting
- `cm.campaign_summary({ campaignId })`
- `cm.campaign_recipients({ campaignId, page?, pagesize?, orderfield?, orderdirection? })`
- `cm.campaign_opens({ campaignId, page?, pagesize?, orderfield?, orderdirection?, date? })`
- `cm.campaign_clicks({ campaignId, page?, pagesize?, orderfield?, orderdirection?, date? })`
- `cm.campaign_unsubs({ campaignId, page?, pagesize?, orderfield?, orderdirection?, date? })`
- `cm.campaign_bounces({ campaignId, page?, pagesize?, orderfield?, orderdirection?, date? })`
- `cm.campaign_spam({ campaignId, page?, pagesize?, orderfield?, orderdirection?, date? })`
- `cm.campaign_clients({ campaignId })` → email client usage
- `cm.campaign_lists_and_segments({ campaignId })`

---

## 5) API → Tool Mapping (reference)
- **Clients**
  - GET `/clients.json` → `cm.list_clients`
  - GET `/clients/{clientid}/lists.json` → `cm.client_lists`
  - GET `/clients/{clientid}/segments.json` → `cm.client_segments`
  - GET `/clients/{clientid}/templates.json` → `cm.client_templates`
  - GET `/clients/{clientid}/drafts.json` → `cm.client_campaigns_draft`
  - GET `/clients/{clientid}/scheduled.json` → `cm.client_campaigns_scheduled`
  - GET `/clients/{clientid}/campaigns.json?sentFromDate&sentToDate&tags&page&pagesize&orderdirection` → `cm.client_campaigns_sent`
- **Campaigns**
  - POST `/campaigns/{clientid}.json` → `cm.create_campaign_draft`
  - POST `/campaigns/{clientid}/fromtemplate.json` → `cm.create_campaign_from_template`
  - POST `/campaigns/{campaignid}/send.json` → `cm.send_campaign`
  - POST `/campaigns/{campaignid}/sendpreview.json` → `cm.preview_campaign`
  - POST `/campaigns/{campaignid}/unschedule.json` → `cm.unschedule_campaign`
  - DELETE `/campaigns/{campaignid}.json` → `cm.delete_campaign`
  - GET `/campaigns/{campaignid}/summary.json` → `cm.campaign_summary`
  - GET `/campaigns/{campaignid}/recipients.json?...` → `cm.campaign_recipients`
  - GET `/campaigns/{campaignid}/opens.json?...` → `cm.campaign_opens`
  - GET `/campaigns/{campaignid}/clicks.json?...` → `cm.campaign_clicks`
  - GET `/campaigns/{campaignid}/unsubscribes.json?...` → `cm.campaign_unsubs`
  - GET `/campaigns/{campaignid}/bounces.json?...` → `cm.campaign_bounces`
  - GET `/campaigns/{campaignid}/spam.json?...` → `cm.campaign_spam`
  - GET `/campaigns/{campaignid}/emailclientusage.json` → `cm.campaign_clients`
  - GET `/campaigns/{campaignid}/listsandsegments.json` → `cm.campaign_lists_and_segments`

---

## 6) Implementation Details

### 6.1 HTTP client
- Add `User-Agent: mcp-campaign-monitor/1.0`.
- Default headers: `Content-Type: application/json`, Authorization via helper.
- Timeouts and abort controller for in‑flight cancellation.
- Automatic JSON parsing; 204 → `null`.
- Map non‑2xx → `McpError` with `retryable` for 429/5xx.
- Backoff: exponential jitter for 429/503 with `Retry-After` support.

### 6.2 Auth header helper
- If `CM_BEARER_TOKEN` is set → `Authorization: Bearer <token>`.
- Else if `CM_API_KEY` is set → `Authorization: Basic base64("<key>:x")`.
- Else throw at startup with actionable error.

### 6.3 Zod input validation
- Validate emails, URLs, arrays; refine rule: require at least one of `listIds` or `segmentIds` when creating drafts.
- For preview: 1..15 recipients.

### 6.4 Pagination helpers
- Utility to build query string with optional params and sane defaults.
- Never exceed `pagesize=1000`.

### 6.5 Date handling
- Accept ISO-like strings. Do not mutate; CM expects client‑timezone strings.
- Provide optional convenience: pass `"Immediately"` for `sendDate`.

### 6.6 Idempotency & safety
- Delete and send/unschedule are *not* idempotent in CM; implement optional `safety` flag to print a dry‑run request body in logs before execution (disabled by default).

---

## 7) Testing Strategy
- **Unit**: schema validation, error mapping, retry logic.
- **Integration (mocked)**: Nock/MSW fixtures for each endpoint (2xx, 4xx, 5xx, 429).
- **Contract smoke**: flag‑guarded tests that hit CM sandbox creds (if available) to:
  1) create a draft → preview → send immediately to a seed list of test addresses;
  2) fetch summary/opens/clicks;
  3) unschedule path (with a future `sendDate`).
- **Webhooks (Phase 2)**: run a local receiver and use CM’s webhook *test* endpoint to validate payload.

**Fixtures to include**
- Error codes such as `315 Lists or Segments Required`, `333 No Test Campaigns Available`, `340 Recipient Lists Empty`, and unschedule `341 Campaign is not scheduled`.

---

## 8) Observability
- **Logging**: request method+path, status, latency, attempt; redact PII. Toggle via `LOG_LEVEL`.
- **Metrics**: counters for tool calls, errors by code, retry counts, p95 latency.
- **Tracing**: optional `x-request-id` propagation from CM if present.

---

## 9) Security Checklist
- Don’t log API keys/tokens or email content.
- Validate and sanitize all tool inputs.
- Enforce HTTPS only; no redirects to non‑TLS.
- Store secrets in vault; rotate regularly.
- For webhooks (Phase 2), restrict receiver to known IPs or add an HMAC verification layer in front of the receiver (if CM does not sign, terminate behind your own gateway that signs/validates internally).

---

## 10) Phase 2 (Enhancements)
- **Lists & Subscribers (CRUD)**: create list, custom fields, import subscribers, read actives/unsubs/bounces.
- **Webhooks**: subscribe to `Subscribe`, `Deactivate`, `Update`; add MCP tools to list/create/activate/deactivate/test webhooks.
- **Templates (CRUD)**: create/update/delete, copy.
- **Journeys (read/report)**: list journeys, journey email recipients/opens/clicks/bounces/unsubs; copy journey.
- **Transactional**: smart/classic email listing, send smart email, stats, message timeline.
- **Tags**: set & query campaign tags (v3.3 addition).
- **OAuth app**: full flow, refresh tokens, per‑user token store, consent screens.

---

## 11) Developer Ergonomics
- `npm run dev` with ts-node or `tsc -w` + nodemon.
- `.env.example` with all env keys.
- `scripts/seed.ts` to create a test list and template in a dev client.
- E2E recipe docs: run through “create draft → preview → send → report”.

---

## 12) Acceptance Criteria (MVP)
1. **Auth**: Server refuses to start without `CM_API_KEY` or `CM_BEARER_TOKEN`.
2. **Discovery**: Can enumerate clients, lists, segments, templates for a valid account.
3. **Create & Send**: Can create a draft (URL or template), preview to ≤15 recipients, send immediately or schedule.
4. **Control**: Can unschedule a scheduled campaign and delete drafts/sent campaigns.
5. **Reporting**: Can fetch summary, recipients, opens, clicks, bounces, unsubs, spam, email client usage, lists/segments.
6. **Resilience**: 429/5xx retries with backoff; clear `McpError` surfaces CM codes/messages.
7. **Docs**: README explains setup, tools, and examples; tests cover happy & error paths.

---

## 13) Rollout Plan
- **Internal alpha** using API key on a dedicated CM client with seed lists.
- **Beta** with OAuth for a small cohort; enable diagnostic logs.
- **GA** after webhook integration and transactional endpoints, with dashboards for success/error rates.

---

## 14) Work Breakdown (2–3 week MVP)
- **Day 1–2**: project scaffolding, HTTP client, auth, error model, logging.
- **Day 3–5**: campaigns (create from URL/template, preview, send, unschedule, delete).
- **Day 6–7**: discovery (clients, lists, segments, templates) + client campaign listings (draft/scheduled/sent).
- **Day 8–9**: reporting tools (summary, recipients, opens/clicks/unsubs/bounces/spam, client usage, lists/segments).
- **Day 10**: tests, examples, README, hardening (timeouts/retries).
- **Buffer**: polish, docs, acceptance pass.

---

## 15) Example MCP Tool Contracts (inputs)

```ts
// send
{ campaignId: string; confirmationEmail: string; sendDate?: string /* "Immediately" | "YYYY-MM-DD HH:MM" */ }

// create draft from URL
{ clientId: string; name: string; subject: string; fromName: string; fromEmail: string; replyTo: string; htmlUrl: string; textUrl?: string; listIds?: string[]; segmentIds?: string[]; inlineCss?: boolean }

// create draft from template
{ clientId: string; name: string; subject: string; fromName: string; fromEmail: string; replyTo: string; templateId: string; templateContent: Record<string, unknown>; listIds?: string[]; segmentIds?: string[] }

// activity query
{ campaignId: string; page?: number; pagesize?: number; orderfield?: "email"|"list"|"date"; orderdirection?: "asc"|"desc"; date?: string }
```

---

## 16) Known Edge Cases to Defend
- Sending without recipients → `Lists or Segments Required` / `Recipient Lists Empty`.
- Preview to more than 15 recipients → hard fail.
- Scheduling in the past → `Delivery Date Cannot be in the Past`.
- Unschedule a non‑scheduled campaign → `Campaign is not scheduled`.
- Empty lists/segments → send errors even if draft creation succeeded.
- Test sends quota exceeded → `No Test Campaigns Available` / rate‑limit style errors.

---

## 17) Future Ideas
- **Command bundles**: a single MCP tool that orchestrates create→preview→schedule with guardrails and sanity checks.
- **Dry‑run validator**: fetch template, validate merge tags against provided content before create.
- **CSV assist**: MCP tool to ingest a CSV and create/import a test list on the fly in dev.
- **Analytics stitching**: enrich CM reporting with UTM analytics side‑car (BigQuery or Snowflake).

