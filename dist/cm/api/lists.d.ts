/**
 * Campaign Monitor list API integration
 * Handles all list-related API operations
 */
/**
 * Create a new list
 */
export declare function createList(input: {
    clientId: string;
    name: string;
    unsubscribeSetting: 'AllClientLists' | 'ThisListOnly';
    confirmationSuccessPage?: string;
}): Promise<{
    ListID: string;
}>;
/**
 * Get detailed information about a list
 */
export declare function getListDetails(listId: string): Promise<{
    Name: string;
    ListID: string;
    CreatedDate: string;
    TotalActiveSubscribers: number;
    UnsubscribePage: string;
    ModifiedDate: string;
    ConfirmationSuccessPage?: string | undefined;
}>;
/**
 * Get list statistics
 */
export declare function getListStats(listId: string): Promise<{
    TotalActiveSubscribers: number;
    TotalUnsubscribes: number;
    TotalDeleted: number;
    TotalBounces: number;
}>;
/**
 * Get custom fields for a list
 */
export declare function getListCustomFields(listId: string): Promise<{
    customFields: {
        Name: string;
        Key: string;
        DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
        VisibleInPreferenceCenter: boolean;
        FieldOptions?: string[] | undefined;
    }[];
}>;
/**
 * Create a custom field for a list
 */
export declare function createCustomField(listId: string, input: {
    name: string;
    dataType: 'Text' | 'Number' | 'MultiOptionSingle' | 'MultiOptionMany' | 'Date' | 'Boolean';
    fieldOptions?: string[];
    visibleInPreferenceCenter?: boolean;
}): Promise<unknown>;
/**
 * Update a custom field for a list
 */
export declare function updateCustomField(listId: string, fieldId: string, input: {
    name?: string;
    fieldOptions?: string[];
    visibleInPreferenceCenter?: boolean;
}): Promise<unknown>;
/**
 * Delete a custom field from a list
 */
export declare function deleteCustomField(listId: string, fieldId: string): Promise<unknown>;
/**
 * Get active subscribers for a list
 */
export declare function getActiveSubscribers(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
    includetrackingpreference?: boolean;
    includesmspreference?: boolean;
}): Promise<{
    Results: {
        Date: string;
        EmailAddress: string;
        ListJoinedDate: string;
        State: "Active" | "Unconfirmed" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ReadsEmailWith?: string | undefined;
        ConsentToTrack?: "" | "Yes" | "No" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    ResultsOrderedBy: "date" | "name" | "email";
    OrderDirection: "asc" | "desc";
    PageNumber: number;
    PageSize: number;
    RecordsOnThisPage: number;
    TotalNumberOfRecords: number;
    NumberOfPages: number;
}>;
/**
 * Get unsubscribed subscribers for a list
 */
export declare function getUnsubscribedSubscribers(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
    includetrackingpreference?: boolean;
    includesmspreference?: boolean;
}): Promise<{
    Results: {
        Date: string;
        EmailAddress: string;
        ListJoinedDate: string;
        State: "Active" | "Unconfirmed" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ReadsEmailWith?: string | undefined;
        ConsentToTrack?: "" | "Yes" | "No" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    ResultsOrderedBy: "date" | "name" | "email";
    OrderDirection: "asc" | "desc";
    PageNumber: number;
    PageSize: number;
    RecordsOnThisPage: number;
    TotalNumberOfRecords: number;
    NumberOfPages: number;
}>;
/**
 * Get bounced subscribers for a list
 */
export declare function getBouncedSubscribers(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
    date?: string;
    includetrackingpreference?: boolean;
    includesmspreference?: boolean;
}): Promise<{
    Results: {
        Date: string;
        EmailAddress: string;
        ListJoinedDate: string;
        State: "Active" | "Unconfirmed" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ReadsEmailWith?: string | undefined;
        ConsentToTrack?: "" | "Yes" | "No" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    ResultsOrderedBy: "date" | "name" | "email";
    OrderDirection: "asc" | "desc";
    PageNumber: number;
    PageSize: number;
    RecordsOnThisPage: number;
    TotalNumberOfRecords: number;
    NumberOfPages: number;
}>;
/**
 * Add subscribers to a list (bulk import)
 */
export declare function addSubscribers(input: {
    listId: string;
    subscribers: Array<{
        EmailAddress: string;
        Name?: string;
        MobileNumber?: string;
        CustomFields?: Array<{
            Key: string;
            Value: string;
            Clear?: boolean;
        }>;
        ConsentToTrack?: 'Yes' | 'No' | 'Unchanged';
        ConsentToSendSms?: 'Yes' | 'No' | 'Unchanged';
    }>;
    Resubscribe?: boolean;
    QueueSubscriptionBasedAutoResponders?: boolean;
    RestartSubscriptionBasedAutoresponders?: boolean;
}): Promise<{
    FailureDetails: any[];
    TotalUniqueEmailsSubmitted: number;
    TotalExistingSubscribers: number;
    TotalNewSubscribers: number;
    DuplicateEmailsInSubmission: string[];
} | {
    Code: number;
    Message: string;
    ResultData: {
        FailureDetails: {
            Code: number;
            Message: string;
            EmailAddress: string;
        }[];
        TotalUniqueEmailsSubmitted: number;
        TotalExistingSubscribers: number;
        TotalNewSubscribers: number;
        DuplicateEmailsInSubmission: string[];
    };
}>;
/**
 * Unsubscribe a single subscriber from a list
 */
export declare function unsubscribeSubscribers(input: {
    listId: string;
    emailAddress: string;
}): Promise<{
    success: boolean;
}>;
/**
 * Validate email addresses (placeholder - no native endpoint)
 * Note: This is not a native Campaign Monitor API endpoint
 * This would need to be implemented with a third-party service
 */
export declare function validateEmailAddresses(input: {
    emailAddresses: string[];
}): Promise<void>;
export declare function getListSubscribers(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
    addedSince?: string;
}): Promise<{
    Results: {
        Date: string;
        EmailAddress: string;
        ListJoinedDate: string;
        State: "Active" | "Unconfirmed" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ReadsEmailWith?: string | undefined;
        ConsentToTrack?: "" | "Yes" | "No" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    ResultsOrderedBy: "date" | "name" | "email";
    OrderDirection: "asc" | "desc";
    PageNumber: number;
    PageSize: number;
    RecordsOnThisPage: number;
    TotalNumberOfRecords: number;
    NumberOfPages: number;
}>;
/**
 * Get unsubscribed subscribers for a list
 */
export declare function getListUnsubscribed(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
}): Promise<unknown>;
/**
 * Get bounced subscribers for a list
 */
export declare function getListBounced(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
}): Promise<unknown>;
/**
 * Get deleted subscribers for a list
 */
export declare function getListDeleted(input: {
    listId: string;
    page?: number;
    pagesize?: number;
    orderfield?: 'email' | 'name' | 'date';
    orderdirection?: 'asc' | 'desc';
}): Promise<unknown>;
/**
 * Delete a list
 */
export declare function deleteList(listId: string): Promise<unknown>;
/**
 * Update list details
 */
export declare function updateList(listId: string, input: {
    name?: string;
    unsubscribeSetting?: 'AllClientLists' | 'ThisListOnly';
    confirmationSuccessPage?: string;
}): Promise<unknown>;
/**
 * Import subscribers to a list
 */
export declare function importSubscribers(input: {
    listId: string;
    subscribers: Array<{
        emailAddress: string;
        name?: string;
        customFields?: Record<string, string>;
    }>;
    resubscribe?: boolean;
    queueSubscriptionBasedAutoresponders?: boolean;
    restartSubscriptionBasedAutoresponders?: boolean;
}): Promise<unknown>;
//# sourceMappingURL=lists.d.ts.map