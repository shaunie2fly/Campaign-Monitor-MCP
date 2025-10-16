# Campaign Monitor API – Subscriber & List Endpoints (v3.3)

**Base URL:** `https://api.createsend.com/api/v3.3`

This document pinpoints the exact endpoints, parameters, and response schemas you need to implement the missing functions in `src/cm/api/lists.ts`, define types in `src/types/lists.ts`, and harden error handling in `src/cm/tools/lists.ts`.

---

## 0) Quick orientation & naming rules

* **Path parameters** in official docs use lowercase tokens, e.g. `{listid}`, `{clientid}`.
* **JSON properties** in responses use **PascalCase** (e.g., `ListID`, `Title`, `EmailAddress`, `PageNumber`).
* List stats fields use **PascalCase** like `TotalActiveSubscribers`, `TotalUnsubscribes`, etc.
* Paged list subscriber endpoints all return a **`PagedResult`-style** payload with `Results` and paging/ordering fields.

> Implementation implication: In code, map *path params* from your camelCase variables (e.g. `listId`, `clientId`) to lowercase route tokens; keep **response type names and fields exactly as Campaign Monitor returns** (PascalCase), even if your internal code prefers camelCase—perform mapping at your API boundary if desired.

---

## 1) Subscriber Management Endpoints

### 1.1 Get Active Subscribers

**Endpoint**
`GET /lists/{listid}/active.json`

**Purpose**
Retrieve active subscribers in a list.

**Query Parameters**

* `date` (string, optional, `YYYY-MM-DD`) — return subscribers who became active **on or after** this date.
* `page` (number, optional, default `1`)
* `pagesize` (number, optional, default `1000`, min `10`, max `1000`)
* `orderfield` (enum, optional: `email` | `name` | `date`, default `date`)
* `orderdirection` (enum, optional: `asc` | `desc`, default `asc`)
* `includetrackingpreference` (boolean, optional, default `false`)
* `includesmspreference` (boolean, optional, default `false`)

**Response shape (JSON)**

```ts
interface PagedSubscribersResponse {
  Results: SubscriberRecord[];
  ResultsOrderedBy: 'email' | 'name' | 'date';
  OrderDirection: 'asc' | 'desc';
  PageNumber: number;
  PageSize: number;
  RecordsOnThisPage: number;
  TotalNumberOfRecords: number;
  NumberOfPages: number;
}

interface SubscriberRecord {
  EmailAddress: string;
  Name?: string;
  MobileNumber?: string;
  ListJoinedDate: string; // "YYYY-MM-DD HH:mm:ss"
  Date: string;           // "YYYY-MM-DD HH:mm:ss" (state date)
  State: 'Active' | 'Unconfirmed' | 'Unsubscribed' | 'Bounced' | 'Deleted';
  CustomFields: Array<{ Key: string; Value: string; Clear?: boolean }>;
  ReadsEmailWith?: string; // e.g., "Gmail" | ""
  ConsentToTrack?: 'Yes' | 'No' | '';
  ConsentToSendSms?: 'Yes' | 'No' | 'Unchanged';
}
```

**Notes**

* The filter uses a single `date` parameter; there is **no `addedSince/addedBefore`**. Use `date` for lower-bound filtering.

---

### 1.2 Get Unsubscribed Subscribers

**Endpoint**
`GET /lists/{listid}/unsubscribed.json`

**Purpose**
Retrieve unsubscribed subscribers in a list.

**Query Parameters**

* Same shape and defaults as **Active** (`date`, `page`, `pagesize`, `orderfield`, `orderdirection`, `includetrackingpreference`, `includesmspreference`).

**Response**

* Same `PagedSubscribersResponse` and `SubscriberRecord` structure. `State` will be `Unsubscribed`.

---

### 1.3 Get Bounced Subscribers

**Endpoint**
`GET /lists/{listid}/bounced.json`

**Purpose**
Retrieve bounced subscribers in a list.

**Query Parameters**

* Same as above (`date`, `page`, `pagesize`, `orderfield`, `orderdirection`, `includetrackingpreference`, `includesmspreference`).

**Response**

* Same `PagedSubscribersResponse` and `SubscriberRecord` structure. `State` will be `Bounced`.

---

### 1.4 Add Subscribers (single vs. bulk)

There are **two** different endpoints:

**A) Add a single subscriber**
`POST /subscribers/{listid}.json`

* Adds or updates a single subscriber. The body accepts the typical subscriber fields plus `Resubscribe`, `RestartSubscriptionBasedAutoresponders`, `ConsentToTrack`, `ConsentToSendSms`.
* Returns `201 Created` with `{ EmailAddress: string }` on success.

**B) Import many subscribers (bulk)**
`POST /subscribers/{listid}/import.json`

* Accepts an array of subscribers and bulk options.

**Bulk request body (JSON)**

```ts
interface ImportManySubscribersRequest {
  Subscribers: Array<{
    EmailAddress: string;
    Name?: string;
    MobileNumber?: string;
    CustomFields?: Array<{ Key: string; Value: string; Clear?: boolean }>;
    ConsentToTrack?: 'Yes' | 'No' | 'Unchanged';
    ConsentToSendSms?: 'Yes' | 'No' | 'Unchanged';
  }>;
  Resubscribe?: boolean; // default false
  QueueSubscriptionBasedAutoResponders?: boolean; // default false
  RestartSubscriptionBasedAutoresponders?: boolean; // default false
}
```

**Bulk success (201) response (all imported)**

```ts
interface ImportManySubscribers201 {
  FailureDetails: Array<never>; // empty array when all succeed
  TotalUniqueEmailsSubmitted: number;
  TotalExistingSubscribers: number; // count of existing
  TotalNewSubscribers: number;       // count of newly added
  DuplicateEmailsInSubmission: string[]; // array of duplicate emails
}
```

**Bulk partial-failure (400) response**

```ts
interface ImportManySubscribers400 {
  ResultData: {
    TotalUniqueEmailsSubmitted: number;
    TotalExistingSubscribers: number;
    TotalNewSubscribers: number;
    DuplicateEmailsInSubmission: string[];
    FailureDetails: Array<{
      EmailAddress: string;
      Code: number;   // e.g., 1 for invalid email, etc.
      Message: string;
    }>;
  };
  Code: number;      // e.g., 210 "Subscriber Import had some failures"
  Message: string;
}
```

**Notes**

* The commonly used option names are exactly: `Resubscribe`, `QueueSubscriptionBasedAutoResponders`, `RestartSubscriptionBasedAutoresponders`.
* Per-request batch size limit is **1000 subscribers**; otherwise error code `209`.

> Implementation implication: If your code previously tried `POST /lists/{listId}/subscribers.json` for bulk, **switch to** `POST /subscribers/{listid}/import.json`.

---

### 1.5 Unsubscribe Subscribers

**Endpoint (single)**
`POST /subscribers/{listid}/unsubscribe.json`

**Body**

```json
{ "EmailAddress": "[email protected]" }
```

**Response**
`200 OK` with **no JSON body**.

**Bulk alternative (client level)**
To mass-remove from all lists (or to mirror a “bulk unsubscribe” workflow), use **Client** endpoint: `POST /clients/{clientid}/suppressions.json` with `EmailAddresses: string[]`. This affects the **suppression list** rather than list-specific “Unsubscribed” status, depending on the list’s unsubscribe setting.

> Implementation implication: If you need to bulk-unsubscribe within a single list only, loop over the single-item `unsubscribe` endpoint—or use suppression at client level if your unsubscribe model is **AllClientLists**.

---

### 1.6 Validate Email Addresses

There is **no first-party “validate emails” endpoint** in the v3.3 API. Email validity feedback is exposed via:

* Per-subscriber add/update/import responses (e.g., failure `Code: 1` "Invalid Email Address").
* Optional third-party validation (e.g., BriteVerify integration) outside this API.

> Implementation implication: Remove/disable `POST /lists/validate-emails.json`—it’s not an official endpoint. If you want a validation tool, create a separate integration or preflight check.

---

## 2) List Management Endpoints (verification)

These are present and as you noted, already implemented:

* **Create List** — `POST /lists/{clientid}.json` → returns new `ListID` string on `201 Created`.
* **Get List Details** — `GET /lists/{listid}.json` → `{ ConfirmedOptIn, Title, UnsubscribePage, UnsubscribeSetting, ListID, ConfirmationSuccessPage }`.
* **Update List** — `PUT /lists/{listid}.json` → `200 OK` (body contains your updated fields in request; no special object returned).
* **Delete List** — `DELETE /lists/{listid}.json` → `200 OK`.

For reference, **List Stats** endpoint (useful for field name mapping) is:
`GET /lists/{listid}/stats.json` → fields include `TotalActiveSubscribers`, `TotalUnsubscribes`, `TotalDeleted`, `TotalBounces`, and period-based counters (`NewActiveSubscribersToday`, etc.).

---

## 3) Response Schema Details (centralized)

### 3.1 Paged Subscribers (Active/Unsubscribed/Bounced)

```ts
export interface PagedSubscribersResponse {
  Results: SubscriberRecord[];
  ResultsOrderedBy: 'email' | 'name' | 'date';
  OrderDirection: 'asc' | 'desc';
  PageNumber: number;
  PageSize: number;
  RecordsOnThisPage: number;
  TotalNumberOfRecords: number;
  NumberOfPages: number;
}

export interface SubscriberRecord {
  EmailAddress: string;
  Name?: string;
  MobileNumber?: string;
  ListJoinedDate: string; // YYYY-MM-DD HH:mm:ss
  Date: string;           // YYYY-MM-DD HH:mm:ss (state date)
  State: 'Active' | 'Unconfirmed' | 'Unsubscribed' | 'Bounced' | 'Deleted';
  CustomFields: Array<{ Key: string; Value: string; Clear?: boolean }>;
  ReadsEmailWith?: string;
  ConsentToTrack?: 'Yes' | 'No' | '';
  ConsentToSendSms?: 'Yes' | 'No' | 'Unchanged';
}
```

### 3.2 Import (Bulk Add) Responses

```ts
export interface ImportManySubscribers201 {
  FailureDetails: [];
  TotalUniqueEmailsSubmitted: number;
  TotalExistingSubscribers: number;
  TotalNewSubscribers: number;
  DuplicateEmailsInSubmission: string[];
}

export interface ImportManySubscribers400 {
  ResultData: {
    TotalUniqueEmailsSubmitted: number;
    TotalExistingSubscribers: number;
    TotalNewSubscribers: number;
    DuplicateEmailsInSubmission: string[];
    FailureDetails: Array<{
      EmailAddress: string;
      Code: number;
      Message: string;
    }>;
  };
  Code: number;    // 210 indicates partial failures
  Message: string; // "Subscriber Import had some failures"
}
```

### 3.3 Unsubscribe Response

* **Single unsubscribe**: `200 OK` with **no body**.
* If you implement **client suppression** bulk workflow, define your own types for its response if you consume it (separate from list unsubscribe).

### 3.4 Email Validation Response

* **Not applicable**; there is no native endpoint. If you later add a third-party validator, define `EmailValidationResult` in that integration module only.

---

## 4) Property Name Mapping Clarification

* **Path tokens**: `listid`, `clientid` (all lowercase in URLs). In your code, you’ll likely pass `listId`/`clientId` variables that format into these tokens.
* **Response fields** (keep exact casing):

  * List objects: `ListID`, `Title`, `UnsubscribePage`, `UnsubscribeSetting`, `ConfirmedOptIn`, `ConfirmationSuccessPage`.
  * List stats: `TotalActiveSubscribers`, `TotalUnsubscribes`, `TotalDeleted`, `TotalBounces`, etc.
    *Not* `ActiveSubscribers`.
  * Paged results: `Results`, `ResultsOrderedBy`, `OrderDirection`, `PageNumber`, `PageSize`, `RecordsOnThisPage`, `TotalNumberOfRecords`, `NumberOfPages`.
  * Subscriber: `EmailAddress`, `Name`, `MobileNumber`, `ListJoinedDate`, `Date`, `State`, `CustomFields`, `ReadsEmailWith`, `ConsentToTrack`, `ConsentToSendSms`.

> Implementation implication: Avoid normalizing casing inside your transport types. Map to your internal casing only at your boundary layer to preserve fidelity with the API.

---

## 5) Error Responses & Handling

### 5.1 Generic error envelope

Most non-2xx responses include:

```json
{ "Code": number, "Message": string }
```

### 5.2 Common HTTP statuses to handle

* **400 Bad Request** — validation failures. Many endpoints enumerate specific numeric codes (e.g., import `209`, `210`, `212`; subscriber `1`, `203`, etc.).
* **401 Unauthorized** — missing/invalid auth (API key or OAuth).
* **403 Forbidden** — authenticated but not authorized.
* **404 Not Found** — resource does not exist (bad `listid`, `clientid`, etc.).
* **429 Too Many Requests** — **documented for Transactional** APIs; check for `Retry-After` header and back off. (Not typically observed on list endpoints, but keep a generic handler.)
* **500 Server Error** — transient server problems; retry with backoff.

### 5.3 Endpoint-specific 400 codes (non-exhaustive examples)

* **Active/Unsubscribed/Bounced**: `5` (invalid date), `800` (invalid page), `801` (invalid page size), `802` (invalid order field), `803` (invalid order direction).
* **Add/Update Subscriber**: `1` (invalid email), `203` (subscriber not in list – when updating), `214/215` (consent to track), `220/221` (mobile number related).
* **Bulk Import**: `209` (batch too large >1000), `210` (partial failures), `212` (no subscribers provided), plus consent/mobile codes above.

> Implementation tip: Surface both the HTTP status and the `{ Code, Message }` payload to callers; for 400s with `ResultData`, bubble that structure up the stack so UIs and logs can show per-email failures.

---

## 6) Implementation Checklist

* **Add 6 functions** in `src/cm/api/lists.ts`:

  1. `getActiveSubscribers(listId, opts)` → `GET /lists/{listid}/active.json`
  2. `getUnsubscribedSubscribers(listId, opts)` → `GET /lists/{listid}/unsubscribed.json`
  3. `getBouncedSubscribers(listId, opts)` → `GET /lists/{listid}/bounced.json`
  4. `importSubscribers(listId, body)` → `POST /subscribers/{listid}/import.json`
  5. `unsubscribeSubscriber(listId, email)` → `POST /subscribers/{listid}/unsubscribe.json`
  6. *(no native email validation endpoint)* — remove or implement in a separate integration module.

* **Add 4 types** in `src/types/lists.ts`:

  * `SubscriberRecord`
  * `PagedSubscribersResponse`
  * `ImportManySubscribers201`
  * `ImportManySubscribers400`

  *(If you also integrate client-level suppressions, add dedicated types there—do not conflate with list unsubscribe.)*

* **Property mapping**: Keep PascalCase field names on the wire; map at your boundary. Ensure your list/stats types match official names exactly (e.g., `TotalActiveSubscribers`).

* **Errors**: Centralize an HTTP-error parser that extracts `{ status, Code, Message, ResultData? }` and safely includes `Retry-After` semantics for 429.

---

## 7) Request/Response Examples (ready to paste into tests)

**Get Active (page 1, 500 per page, newest first)**

```
GET /api/v3.3/lists/{listid}/active.json?date=2024-01-01&page=1&pagesize=500&orderfield=date&orderdirection=desc
```

**Bulk Import (resubscribe + restart)**

```json
{
  "Subscribers": [
    {
      "EmailAddress": "[email protected]",
      "Name": "Jane",
      "CustomFields": [{ "Key": "age", "Value": "42" }],
      "ConsentToTrack": "Yes"
    },
    { "EmailAddress": "[email protected]", "ConsentToTrack": "Unchanged" }
  ],
  "Resubscribe": true,
  "QueueSubscriptionBasedAutoResponders": false,
  "RestartSubscriptionBasedAutoresponders": true
}
```

**Unsubscribe (single)**

```json
{ "EmailAddress": "[email protected]" }
```

---

## 8) Gotchas & guardrails

* `pagesize` must be **10–1000**; default is **1000**.
* `orderfield` limited to `email|name|date`; reject/guard anything else.
* When bulk-importing, normalize/validate **E.164** mobile numbers; the API strips whitespace/separators but still enforces validity.
* Treat `ConsentToTrack` & `ConsentToSendSms` as tri-state: `'Yes'|'No'|'Unchanged'` (empty string can appear for `ConsentToTrack` in reads from list queries).
* Bulk import returns **201** only if *all* succeed; **400 with `ResultData`** when any fail—do not treat 201 and 400 the same.
* There is **no** native email-validation endpoint; prefer import/update feedback or external validation.

---

### End of document
