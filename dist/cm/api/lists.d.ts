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
    listId: string;
}>;
/**
 * Get detailed information about a list
 */
export declare function getListDetails(listId: string): Promise<{
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    CreatedDate: string;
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
 * Get subscribers for a list
 */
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
        State: "Active" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string | number | boolean;
        }[] | undefined;
    }[];
    ResultsOrderedBy: string;
    OrderDirection: string;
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