# Campaign Monitor MCP - Missing Schema Structures Report

## Overview

This report identifies all missing schema definitions required to complete the Campaign Monitor MCP implementation. While the Lists module has been fully implemented, several other modules still require proper schema definitions for type safety and API compliance.

## 🚨 **Priority 1: Campaigns Module Missing Schemas**

### **1.1 Functions Returning `unknown` Type**

#### **Missing Output Schemas:**
- `CampaignRecipientsOutputSchema` - For `getCampaignRecipients()`
- `CampaignUnsubscribesOutputSchema` - For `getCampaignUnsubscribes()`
- `CampaignSpamComplaintsOutputSchema` - For `getCampaignSpamComplaints()`
- `CampaignEmailClientsOutputSchema` - For `getCampaignEmailClients()`
- `CampaignListsAndSegmentsOutputSchema` - For `getCampaignListsAndSegments()`

#### **Current Implementation Issues:**
```typescript
// src/cm/api/campaigns.ts - Lines 353-376
export async function getCampaignRecipients(input: {
  campaignId: string;
  page?: number;
  pagesize?: number;
  orderfield?: 'email' | 'date';
  orderdirection?: 'asc' | 'desc';
}) {
  // ... implementation ...
  return data; // ❌ Returns 'unknown' instead of typed response
}
```

#### **Required Schema Definitions:**
```typescript
// Missing schemas needed in src/types/campaigns.ts

export const CampaignRecipientsOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Name: z.string().optional(),
    Date: z.string(),
    Opens: z.number(),
    Clicks: z.number(),
    Unsubscribed: z.boolean(),
    Bounced: z.boolean(),
    SpamComplaint: z.boolean(),
  })),
  ResultsOrderedBy: z.enum(['email', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const CampaignUnsubscribesOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Name: z.string().optional(),
    Date: z.string(),
    Reason: z.string().optional(),
  })),
  ResultsOrderedBy: z.enum(['email', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const CampaignSpamComplaintsOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Name: z.string().optional(),
    Date: z.string(),
    Reason: z.string(),
  })),
  ResultsOrderedBy: z.enum(['email', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const CampaignEmailClientsOutputSchema = z.object({
  Clients: z.array(z.object({
    Client: z.string(),
    Version: z.string(),
    Percentage: z.number(),
    Opens: z.number(),
  })),
});

export const CampaignListsAndSegmentsOutputSchema = z.object({
  Lists: z.array(z.object({
    ListID: z.string(),
    Name: z.string(),
  })),
  Segments: z.array(z.object({
    SegmentID: z.string(),
    Name: z.string(),
    ListID: z.string(),
  })),
});
```

### **1.2 Property Name Mapping Issues**

#### **Campaign Monitor API vs Internal Naming:**
- **API**: `CampaignID`, `Name`, `Subject`, `FromName`, `FromEmail`
- **Internal**: `campaignId`, `name`, `subject`, `fromName`, `fromEmail`

#### **Required Updates:**
- Add PascalCase properties to all response schemas
- Ensure both naming conventions are supported
- Update all campaign response schemas to include `CampaignID` and `Name` fields

---

## 🚨 **Priority 2: Templates Module Missing Schemas**

### **2.1 Functions Returning `unknown` Type**

#### **Missing Output Schemas:**
- `TemplatePreviewOutputSchema` - For `getTemplatePreview()`
- `TemplateScreenshotOutputSchema` - For `getTemplateScreenshot()`
- `TemplateStatsOutputSchema` - For `getTemplateStats()`
- `TemplateNameUpdateOutputSchema` - For `updateTemplateName()`
- `TemplateHtmlOutputSchema` - For `getTemplateHtml()`
- `TemplateTextOutputSchema` - For `getTemplateText()`
- `TemplateUsageOutputSchema` - For `getTemplateUsage()`
- `TemplateCloneOutputSchema` - For `cloneTemplate()`
- `TemplateContentUpdateOutputSchema` - For `updateTemplateContent()`

#### **Current Implementation Issues:**
```typescript
// src/cm/api/templates.ts - Lines 106-115
export async function getTemplatePreview(templateId: string) {
  // ... implementation ...
  return data; // ❌ Returns 'unknown' instead of typed response
}
```

#### **Required Schema Definitions:**
```typescript
// Missing schemas needed in src/types/templates.ts

export const TemplatePreviewOutputSchema = z.object({
  PreviewUrl: z.string().url(),
});

export const TemplateScreenshotOutputSchema = z.object({
  ScreenshotUrl: z.string().url(),
});

export const TemplateStatsOutputSchema = z.object({
  CampaignsUsed: z.number(),
  TotalRecipients: z.number(),
  TotalOpens: z.number(),
  TotalClicks: z.number(),
});

export const TemplateNameUpdateOutputSchema = z.object({
  Name: z.string(),
});

export const TemplateHtmlOutputSchema = z.object({
  Html: z.string(),
});

export const TemplateTextOutputSchema = z.object({
  Text: z.string(),
});

export const TemplateUsageOutputSchema = z.object({
  Campaigns: z.array(z.object({
    CampaignID: z.string(),
    Name: z.string(),
    SentDate: z.string(),
  })),
  CampaignsUsed: z.number(),
});

export const TemplateCloneOutputSchema = z.object({
  TemplateID: z.string(),
  Name: z.string(),
});

export const TemplateContentUpdateOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
```

### **2.2 Property Name Mapping Issues**

#### **Template Monitor API vs Internal Naming:**
- **API**: `TemplateID`, `Name`, `PreviewURL`, `ScreenshotURL`
- **Internal**: `templateId`, `name`, `previewUrl`, `screenshotUrl`

#### **Required Updates:**
- Add PascalCase properties to all response schemas
- Fix template variable array access (`Variables` array, not `.length`)
- Update validation result property access (`IsValid`, `ValidationErrors`)

---

## 🚨 **Priority 3: Clients Module Missing Schemas**

### **3.1 Functions Returning `unknown` Type**

#### **Missing Output Schemas:**
- `ClientDraftsOutputSchema` - For `getClientDrafts()`
- `ClientScheduledOutputSchema` - For `getClientScheduled()`
- `ClientSentOutputSchema` - For `getClientSent()`
- `ClientDetailsOutputSchema` - For `getClientDetails()`
- `ClientDashboardStatsOutputSchema` - For `getClientDashboardStats()`
- `ClientSubscriberStatsOutputSchema` - For `getClientSubscriberStats()`
- `ClientRecentActivityOutputSchema` - For `getClientRecentActivity()`
- `ClientGrowthStatsOutputSchema` - For `getClientGrowthStats()`
- `ClientListStatsOutputSchema` - For `getClientListStats()`

#### **Current Implementation Issues:**
```typescript
// src/cm/api/clients.ts - Lines 91-106
export async function getClientDrafts(input: { clientId: string; page?: number; pagesize?: number }) {
  // ... implementation ...
  return data; // ❌ Returns 'unknown' instead of typed response
}
```

#### **Required Schema Definitions:**
```typescript
// Missing schemas needed in src/types/clients.ts

export const ClientDraftsOutputSchema = z.object({
  Campaigns: z.array(z.object({
    CampaignID: z.string(),
    Name: z.string(),
    Subject: z.string(),
    FromName: z.string(),
    FromEmail: z.string(),
    CreatedDate: z.string(),
  })),
  NumberOfPages: z.number(),
  Page: z.number(),
  PageSize: z.number(),
  TotalNumberOfRecords: z.number(),
  OrderField: z.string(),
  OrderDirection: z.string(),
  DateRerun: z.string(),
});

export const ClientScheduledOutputSchema = z.object({
  Campaigns: z.array(z.object({
    CampaignID: z.string(),
    Name: z.string(),
    Subject: z.string(),
    FromName: z.string(),
    FromEmail: z.string(),
    ScheduledDate: z.string(),
  })),
  NumberOfPages: z.number(),
  Page: z.number(),
  PageSize: z.number(),
  TotalNumberOfRecords: z.number(),
  OrderField: z.string(),
  OrderDirection: z.string(),
  DateRerun: z.string(),
});

export const ClientSentOutputSchema = z.object({
  Campaigns: z.array(z.object({
    CampaignID: z.string(),
    Name: z.string(),
    Subject: z.string(),
    FromName: z.string(),
    FromEmail: z.string(),
    SentDate: z.string(),
    TotalRecipients: z.number(),
  })),
  NumberOfPages: z.number(),
  Page: z.number(),
  PageSize: z.number(),
  TotalNumberOfRecords: z.number(),
  OrderField: z.string(),
  OrderDirection: z.string(),
  DateRerun: z.string(),
});

export const ClientDetailsOutputSchema = z.object({
  ClientID: z.string(),
  Name: z.string(),
  ApiKey: z.string().optional(),
  ContactEmail: z.string().optional(),
  ContactName: z.string().optional(),
  BillingCountry: z.string().optional(),
  BillingCurrency: z.string().optional(),
  BillingPeriod: z.string().optional(),
  DeliveryMethod: z.string().optional(),
  EnableClientReporting: z.boolean().optional(),
  AccessLevel: z.string().optional(),
});

export const ClientDashboardStatsOutputSchema = z.object({
  Campaigns: z.object({
    Draft: z.number(),
    Scheduled: z.number(),
    Sent: z.number(),
  }),
  Lists: z.object({
    Total: z.number(),
    Active: z.number(),
  }),
  Subscribers: z.object({
    Total: z.number(),
    Active: z.number(),
    Unsubscribed: z.number(),
    Bounced: z.number(),
    Deleted: z.number(),
  }),
});

export const ClientSubscriberStatsOutputSchema = z.object({
  TotalActiveSubscribers: z.number(),
  TotalUnsubscribes: z.number(),
  TotalDeleted: z.number(),
  TotalBounces: z.number(),
  NewActiveSubscribersToday: z.number(),
  NewActiveSubscribersYesterday: z.number(),
  NewActiveSubscribersThisWeek: z.number(),
  NewActiveSubscribersThisMonth: z.number(),
  NewActiveSubscribersThisYear: z.number(),
});

export const ClientRecentActivityOutputSchema = z.object({
  Activities: z.array(z.object({
    Type: z.string(),
    Name: z.string(),
    Date: z.string(),
    Details: z.string().optional(),
  })),
});

export const ClientGrowthStatsOutputSchema = z.object({
  DailyStats: z.array(z.object({
    Date: z.string(),
    NewSubscribers: z.number(),
    TotalSubscribers: z.number(),
  })),
  WeeklyStats: z.array(z.object({
    Week: z.string(),
    NewSubscribers: z.number(),
    TotalSubscribers: z.number(),
  })),
  MonthlyStats: z.array(z.object({
    Month: z.string(),
    NewSubscribers: z.number(),
    TotalSubscribers: z.number(),
  })),
});

export const ClientListStatsOutputSchema = z.object({
  Lists: z.array(z.object({
    ListID: z.string(),
    Name: z.string(),
    TotalActiveSubscribers: z.number(),
    TotalUnsubscribes: z.number(),
    TotalDeleted: z.number(),
    TotalBounces: z.number(),
  })),
});
```

---

## 🚨 **Priority 4: Segments Module Missing Schemas**

### **4.1 Functions Returning `unknown` Type**

#### **Missing Output Schemas:**
- `SegmentDetailsOutputSchema` - For `getSegmentDetails()`
- `SegmentActiveSubscribersOutputSchema` - For `getSegmentActiveSubscribers()`
- `SegmentCreateOutputSchema` - For `createSegment()`
- `SegmentUpdateOutputSchema` - For `updateSegment()`
- `SegmentDeleteOutputSchema` - For `deleteSegment()`
- `SegmentStatsOutputSchema` - For `getSegmentStats()`
- `SegmentAddSubscribersOutputSchema` - For `addSubscribersToSegment()`
- `SegmentRemoveSubscribersOutputSchema` - For `removeSubscribersFromSegment()`

#### **Current Implementation Issues:**
```typescript
// src/cm/api/segments.ts - Lines 35-44
export async function getSegmentDetails(segmentId: string) {
  // ... implementation ...
  return data; // ❌ Returns 'unknown' instead of typed response
}
```

#### **Required Schema Definitions:**
```typescript
// Missing schemas needed in src/types/segments.ts

export const SegmentDetailsOutputSchema = z.object({
  SegmentID: z.string(),
  Name: z.string(),
  ListID: z.string(),
  TotalActiveSubscribers: z.number(),
  Rules: z.array(SegmentRuleSchema),
  CreatedDate: z.string(),
  ModifiedDate: z.string(),
});

export const SegmentActiveSubscribersOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Name: z.string().optional(),
    Date: z.string(),
    State: z.enum(['Active', 'Unsubscribed', 'Bounced', 'Deleted']),
  })),
  ResultsOrderedBy: z.enum(['email', 'name', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const SegmentCreateOutputSchema = z.object({
  SegmentID: z.string(),
});

export const SegmentUpdateOutputSchema = z.object({
  SegmentID: z.string(),
  Name: z.string(),
});

export const SegmentDeleteOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

export const SegmentStatsOutputSchema = z.object({
  TotalActiveSubscribers: z.number(),
  NewActiveSubscribersToday: z.number(),
  NewActiveSubscribersLast30Days: z.number(),
});

export const SegmentAddSubscribersOutputSchema = z.object({
  TotalAdded: z.number(),
  TotalExisting: z.number(),
  DuplicateEmails: z.array(z.string()),
  FailureDetails: z.array(z.object({
    EmailAddress: z.string(),
    ErrorCode: z.number(),
    ErrorMessage: z.string(),
  })),
});

export const SegmentRemoveSubscribersOutputSchema = z.object({
  TotalRemoved: z.number(),
  FailureDetails: z.array(z.object({
    EmailAddress: z.string(),
    ErrorCode: z.number(),
    ErrorMessage: z.string(),
  })),
});
```

### **4.2 Missing Input Schemas**

#### **Required Input Schemas:**
- `CreateSegmentInputSchema` - For `createSegment()` (exists but needs `clientId` field)
- `UpdateSegmentInputSchema` - For `updateSegment()` (exists but needs proper structure)
- `SegmentSubscribersInputSchema` - For subscriber management functions

---

## 🚨 **Priority 5: Reports Module Missing Schemas**

### **5.1 Functions Returning `unknown` Type**

#### **Missing Output Schemas:**
- `CampaignSpamComplaintsOutputSchema` - For `getCampaignSpamComplaints()`
- `CampaignUnsubscribesOutputSchema` - For `getCampaignUnsubscribes()`
- `ClientDashboardStatsOutputSchema` - For `getClientDashboardStats()`
- `ClientSubscriberStatsOutputSchema` - For `getClientSubscriberStats()`
- `ClientRecentActivityOutputSchema` - For `getClientRecentActivity()`
- `ClientGrowthStatsOutputSchema` - For `getClientGrowthStats()`
- `ClientListStatsOutputSchema` - For `getClientListStats()`
- `ExportJobStatusOutputSchema` - For `getExportJobStatus()`
- `DownloadExportedReportOutputSchema` - For `downloadExportedReport()`
- `ClientApiUsageOutputSchema` - For `getClientApiUsage()`

#### **Current Implementation Issues:**
```typescript
// src/cm/api/reports.ts - Lines 81-109
export async function getCampaignSpamComplaints(input: {
  campaignId: string;
  // ... other params
}) {
  // ... implementation ...
  return data; // ❌ Returns 'unknown' instead of typed response
}
```

#### **Required Schema Definitions:**
```typescript
// Missing schemas needed in src/types/reports.ts

export const CampaignSpamComplaintsOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Date: z.string(),
    Reason: z.string(),
  })),
  ResultsOrderedBy: z.enum(['email', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const CampaignUnsubscribesOutputSchema = z.object({
  Results: z.array(z.object({
    EmailAddress: z.string(),
    Date: z.string(),
    Reason: z.string().optional(),
  })),
  ResultsOrderedBy: z.enum(['email', 'date']),
  OrderDirection: z.enum(['asc', 'desc']),
  PageNumber: z.number(),
  PageSize: z.number(),
  RecordsOnThisPage: z.number(),
  TotalNumberOfRecords: z.number(),
  NumberOfPages: z.number(),
});

export const ExportJobStatusOutputSchema = z.object({
  ExportID: z.string(),
  Status: z.enum(['Pending', 'Processing', 'Completed', 'Failed']),
  Progress: z.number(),
  DownloadUrl: z.string().url().optional(),
  ExpiresAt: z.string().optional(),
  ErrorMessage: z.string().optional(),
});

export const DownloadExportedReportOutputSchema = z.object({
  DownloadUrl: z.string().url(),
  FileSize: z.number(),
  FileType: z.string(),
  ExpiresAt: z.string(),
});

export const ClientApiUsageOutputSchema = z.object({
  TotalApiCalls: z.number(),
  DateRange: z.object({
    From: z.string(),
    To: z.string(),
  }),
  DailyUsage: z.array(z.object({
    Date: z.string(),
    ApiCalls: z.number(),
  })),
});
```

---

## 📋 **Implementation Priority Matrix**

| Module | Missing Schemas | TypeScript Errors | Priority | Estimated Effort |
|--------|----------------|-------------------|----------|------------------|
| Campaigns | 5 output schemas | ~10 errors | 1 | 2-3 hours |
| Templates | 9 output schemas | ~25 errors | 2 | 3-4 hours |
| Clients | 9 output schemas | ~10 errors | 3 | 2-3 hours |
| Segments | 8 output/input schemas | ~32 errors | 4 | 2-3 hours |
| Reports | 10 output schemas | ~50 errors | 5 | 3-4 hours |

---

## 🔧 **Recommended Implementation Strategy**

### **Phase 1: Campaigns Module (Highest Impact)**
1. Add missing output schemas to `src/types/campaigns.ts`
2. Update API functions to use proper return types
3. Fix property name mappings
4. Test campaign operations

### **Phase 2: Templates Module**
1. Add missing output schemas to `src/types/templates.ts`
2. Fix template variable array access patterns
3. Update validation result property access
4. Test template operations

### **Phase 3: Clients & Segments Modules**
1. Add missing schemas to `src/types/clients.ts` and `src/types/segments.ts`
2. Update API functions to use proper return types
3. Fix function parameter signatures
4. Test client and segment operations

### **Phase 4: Reports Module**
1. Add missing schemas to `src/types/reports.ts`
2. Update reporting functions to use proper return types
3. Test reporting operations

### **Phase 5: Final Integration**
1. Run comprehensive TypeScript compilation check
2. End-to-end testing of all modules
3. Update documentation
4. Performance testing

---

## 🎯 **Success Criteria**

### **TypeScript Compilation**
- [ ] Zero TypeScript compilation errors across all modules
- [ ] All API functions properly typed
- [ ] All response schemas properly defined

### **API Compliance**
- [ ] All response schemas match Campaign Monitor API v3.3 specifications
- [ ] Proper property name mapping (PascalCase for API responses)
- [ ] Correct pagination and error handling structures

### **Code Quality**
- [ ] Consistent error handling patterns across all modules
- [ ] Proper input validation with Zod schemas
- [ ] Comprehensive JSDoc documentation

---

## 📝 **Notes for Implementation**

### **Property Naming Convention Strategy**
- **API Responses**: Use Campaign Monitor's PascalCase (`CampaignID`, `Name`, etc.)
- **Internal Code**: Use camelCase (`campaignId`, `name`, etc.)
- **Mapping**: Perform mapping at API boundaries to preserve fidelity

### **Error Handling Pattern**
- All API functions should return typed responses
- Error responses should follow Campaign Monitor's `{ Code, Message }` format
- Include proper error type discrimination for partial failures

### **Pagination Pattern**
- All paginated responses should use Campaign Monitor's pagination structure
- Include `Results`, `PageNumber`, `PageSize`, `TotalNumberOfRecords`, `NumberOfPages`
- Support `ResultsOrderedBy` and `OrderDirection` for consistent sorting

---

**Report Generated**: October 8, 2025  
**Next Review**: After implementing Priority 1 (Campaigns Module)