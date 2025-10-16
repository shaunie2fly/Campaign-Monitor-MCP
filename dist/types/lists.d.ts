/**
 * Zod validation schemas for list operations
 * Campaign Monitor MCP list domain schemas
 */
import { z } from 'zod';
/**
 * List structure
 */
export declare const ListSchema: z.ZodObject<{
    ListID: z.ZodString;
    Name: z.ZodString;
    TotalActiveSubscribers: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    TotalActiveSubscribers: number;
}, {
    Name: string;
    ListID: string;
    TotalActiveSubscribers: number;
}>;
/**
 * List creation input schema
 */
export declare const CreateListInputSchema: z.ZodObject<{
    clientId: z.ZodString;
    name: z.ZodString;
    unsubscribeSetting: z.ZodEnum<["AllClientLists", "ThisListOnly"]>;
    confirmationSuccessPage: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    name: string;
    unsubscribeSetting: "AllClientLists" | "ThisListOnly";
    confirmationSuccessPage?: string | undefined;
}, {
    clientId: string;
    name: string;
    unsubscribeSetting: "AllClientLists" | "ThisListOnly";
    confirmationSuccessPage?: string | undefined;
}>;
/**
 * List creation output schema
 */
export declare const CreateListOutputSchema: z.ZodObject<{
    ListID: z.ZodString;
}, "strip", z.ZodTypeAny, {
    ListID: string;
}, {
    ListID: string;
}>;
/**
 * List details output schema
 */
export declare const ListDetailsOutputSchema: z.ZodObject<{
    ListID: z.ZodString;
    Name: z.ZodString;
    TotalActiveSubscribers: z.ZodNumber;
} & {
    UnsubscribePage: z.ZodString;
    ConfirmationSuccessPage: z.ZodOptional<z.ZodString>;
    CreatedDate: z.ZodString;
    ModifiedDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    CreatedDate: string;
    TotalActiveSubscribers: number;
    UnsubscribePage: string;
    ModifiedDate: string;
    ConfirmationSuccessPage?: string | undefined;
}, {
    Name: string;
    ListID: string;
    CreatedDate: string;
    TotalActiveSubscribers: number;
    UnsubscribePage: string;
    ModifiedDate: string;
    ConfirmationSuccessPage?: string | undefined;
}>;
/**
 * List statistics schema
 */
export declare const ListStatsSchema: z.ZodObject<{
    TotalActiveSubscribers: z.ZodNumber;
    TotalUnsubscribes: z.ZodNumber;
    TotalDeleted: z.ZodNumber;
    TotalBounces: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    TotalActiveSubscribers: number;
    TotalUnsubscribes: number;
    TotalDeleted: number;
    TotalBounces: number;
}, {
    TotalActiveSubscribers: number;
    TotalUnsubscribes: number;
    TotalDeleted: number;
    TotalBounces: number;
}>;
/**
 * Custom field schema
 */
export declare const CustomFieldSchema: z.ZodObject<{
    Key: z.ZodString;
    Name: z.ZodString;
    DataType: z.ZodEnum<["Text", "Number", "MultiOptionSingle", "MultiOptionMany", "Date", "Boolean"]>;
    FieldOptions: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    VisibleInPreferenceCenter: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    Name: string;
    Key: string;
    DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
    VisibleInPreferenceCenter: boolean;
    FieldOptions?: string[] | undefined;
}, {
    Name: string;
    Key: string;
    DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
    VisibleInPreferenceCenter: boolean;
    FieldOptions?: string[] | undefined;
}>;
/**
 * List custom fields output schema
 */
export declare const ListCustomFieldsOutputSchema: z.ZodObject<{
    customFields: z.ZodArray<z.ZodObject<{
        Key: z.ZodString;
        Name: z.ZodString;
        DataType: z.ZodEnum<["Text", "Number", "MultiOptionSingle", "MultiOptionMany", "Date", "Boolean"]>;
        FieldOptions: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        VisibleInPreferenceCenter: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        Key: string;
        DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
        VisibleInPreferenceCenter: boolean;
        FieldOptions?: string[] | undefined;
    }, {
        Name: string;
        Key: string;
        DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
        VisibleInPreferenceCenter: boolean;
        FieldOptions?: string[] | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    customFields: {
        Name: string;
        Key: string;
        DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
        VisibleInPreferenceCenter: boolean;
        FieldOptions?: string[] | undefined;
    }[];
}, {
    customFields: {
        Name: string;
        Key: string;
        DataType: "Date" | "Text" | "Number" | "MultiOptionSingle" | "MultiOptionMany" | "Boolean";
        VisibleInPreferenceCenter: boolean;
        FieldOptions?: string[] | undefined;
    }[];
}>;
/**
 * List subscribers input schema
 */
export declare const ListSubscribersInputSchema: z.ZodObject<{
    listId: z.ZodString;
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    orderfield: z.ZodDefault<z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>>;
    orderdirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
    date: z.ZodOptional<z.ZodString>;
    includetrackingpreference: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    includesmspreference: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    orderdirection: "asc" | "desc";
    orderfield: "date" | "name" | "email";
    listId: string;
    includetrackingpreference: boolean;
    includesmspreference: boolean;
    date?: string | undefined;
}, {
    listId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
    date?: string | undefined;
    orderdirection?: "asc" | "desc" | undefined;
    orderfield?: "date" | "name" | "email" | undefined;
    includetrackingpreference?: boolean | undefined;
    includesmspreference?: boolean | undefined;
}>;
/**
 * Subscriber record schema (from API documentation)
 */
export declare const SubscriberRecordSchema: z.ZodObject<{
    EmailAddress: z.ZodString;
    Name: z.ZodOptional<z.ZodString>;
    MobileNumber: z.ZodOptional<z.ZodString>;
    ListJoinedDate: z.ZodString;
    Date: z.ZodString;
    State: z.ZodEnum<["Active", "Unconfirmed", "Unsubscribed", "Bounced", "Deleted"]>;
    CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        Key: z.ZodString;
        Value: z.ZodString;
        Clear: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        Key: string;
        Value: string;
        Clear?: boolean | undefined;
    }, {
        Key: string;
        Value: string;
        Clear?: boolean | undefined;
    }>, "many">>;
    ReadsEmailWith: z.ZodOptional<z.ZodString>;
    ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", ""]>>;
    ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
/**
 * Paged subscribers response schema
 */
export declare const PagedSubscribersResponseSchema: z.ZodObject<{
    Results: z.ZodArray<z.ZodObject<{
        EmailAddress: z.ZodString;
        Name: z.ZodOptional<z.ZodString>;
        MobileNumber: z.ZodOptional<z.ZodString>;
        ListJoinedDate: z.ZodString;
        Date: z.ZodString;
        State: z.ZodEnum<["Active", "Unconfirmed", "Unsubscribed", "Bounced", "Deleted"]>;
        CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            Key: z.ZodString;
            Value: z.ZodString;
            Clear: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }>, "many">>;
        ReadsEmailWith: z.ZodOptional<z.ZodString>;
        ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", ""]>>;
        ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    ResultsOrderedBy: z.ZodEnum<["email", "name", "date"]>;
    OrderDirection: z.ZodEnum<["asc", "desc"]>;
    PageNumber: z.ZodNumber;
    PageSize: z.ZodNumber;
    RecordsOnThisPage: z.ZodNumber;
    TotalNumberOfRecords: z.ZodNumber;
    NumberOfPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
 * Import subscribers request schema
 */
export declare const ImportSubscribersRequestSchema: z.ZodObject<{
    Subscribers: z.ZodArray<z.ZodObject<{
        EmailAddress: z.ZodString;
        Name: z.ZodOptional<z.ZodString>;
        MobileNumber: z.ZodOptional<z.ZodString>;
        CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            Key: z.ZodString;
            Value: z.ZodString;
            Clear: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }>, "many">>;
        ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
        ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
    }, "strip", z.ZodTypeAny, {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }, {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }>, "many">;
    Resubscribe: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    QueueSubscriptionBasedAutoResponders: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    RestartSubscriptionBasedAutoresponders: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    Subscribers: {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    Resubscribe: boolean;
    QueueSubscriptionBasedAutoResponders: boolean;
    RestartSubscriptionBasedAutoresponders: boolean;
}, {
    Subscribers: {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    Resubscribe?: boolean | undefined;
    QueueSubscriptionBasedAutoResponders?: boolean | undefined;
    RestartSubscriptionBasedAutoresponders?: boolean | undefined;
}>;
/**
 * Import subscribers success response schema
 */
export declare const ImportSubscribersSuccessSchema: z.ZodObject<{
    FailureDetails: z.ZodArray<z.ZodAny, "many">;
    TotalUniqueEmailsSubmitted: z.ZodNumber;
    TotalExistingSubscribers: z.ZodNumber;
    TotalNewSubscribers: z.ZodNumber;
    DuplicateEmailsInSubmission: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    FailureDetails: any[];
    TotalUniqueEmailsSubmitted: number;
    TotalExistingSubscribers: number;
    TotalNewSubscribers: number;
    DuplicateEmailsInSubmission: string[];
}, {
    FailureDetails: any[];
    TotalUniqueEmailsSubmitted: number;
    TotalExistingSubscribers: number;
    TotalNewSubscribers: number;
    DuplicateEmailsInSubmission: string[];
}>;
/**
 * Import subscribers failure response schema
 */
export declare const ImportSubscribersFailureSchema: z.ZodObject<{
    ResultData: z.ZodObject<{
        TotalUniqueEmailsSubmitted: z.ZodNumber;
        TotalExistingSubscribers: z.ZodNumber;
        TotalNewSubscribers: z.ZodNumber;
        DuplicateEmailsInSubmission: z.ZodArray<z.ZodString, "many">;
        FailureDetails: z.ZodArray<z.ZodObject<{
            EmailAddress: z.ZodString;
            Code: z.ZodNumber;
            Message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            Code: number;
            Message: string;
            EmailAddress: string;
        }, {
            Code: number;
            Message: string;
            EmailAddress: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        FailureDetails: {
            Code: number;
            Message: string;
            EmailAddress: string;
        }[];
        TotalUniqueEmailsSubmitted: number;
        TotalExistingSubscribers: number;
        TotalNewSubscribers: number;
        DuplicateEmailsInSubmission: string[];
    }, {
        FailureDetails: {
            Code: number;
            Message: string;
            EmailAddress: string;
        }[];
        TotalUniqueEmailsSubmitted: number;
        TotalExistingSubscribers: number;
        TotalNewSubscribers: number;
        DuplicateEmailsInSubmission: string[];
    }>;
    Code: z.ZodNumber;
    Message: z.ZodString;
}, "strip", z.ZodTypeAny, {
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
}, {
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
 * Update list input schema
 */
export declare const UpdateListInputSchema: z.ZodObject<{
    listId: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    unsubscribeSetting: z.ZodOptional<z.ZodEnum<["AllClientLists", "ThisListOnly"]>>;
    confirmationSuccessPage: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    listId: string;
    name?: string | undefined;
    unsubscribeSetting?: "AllClientLists" | "ThisListOnly" | undefined;
    confirmationSuccessPage?: string | undefined;
}, {
    listId: string;
    name?: string | undefined;
    unsubscribeSetting?: "AllClientLists" | "ThisListOnly" | undefined;
    confirmationSuccessPage?: string | undefined;
}>;
/**
 * Add subscribers input schema
 */
export declare const AddSubscribersInputSchema: z.ZodObject<{
    Subscribers: z.ZodArray<z.ZodObject<{
        EmailAddress: z.ZodString;
        Name: z.ZodOptional<z.ZodString>;
        MobileNumber: z.ZodOptional<z.ZodString>;
        CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            Key: z.ZodString;
            Value: z.ZodString;
            Clear: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }>, "many">>;
        ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
        ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
    }, "strip", z.ZodTypeAny, {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }, {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }>, "many">;
    Resubscribe: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    QueueSubscriptionBasedAutoResponders: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    RestartSubscriptionBasedAutoresponders: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
} & {
    listId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    listId: string;
    Subscribers: {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    Resubscribe: boolean;
    QueueSubscriptionBasedAutoResponders: boolean;
    RestartSubscriptionBasedAutoresponders: boolean;
}, {
    listId: string;
    Subscribers: {
        EmailAddress: string;
        Name?: string | undefined;
        MobileNumber?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }[] | undefined;
        ConsentToTrack?: "Yes" | "No" | "Unchanged" | undefined;
        ConsentToSendSms?: "Yes" | "No" | "Unchanged" | undefined;
    }[];
    Resubscribe?: boolean | undefined;
    QueueSubscriptionBasedAutoResponders?: boolean | undefined;
    RestartSubscriptionBasedAutoresponders?: boolean | undefined;
}>;
/**
 * Unsubscribe subscribers input schema
 */
export declare const UnsubscribeSubscribersInputSchema: z.ZodObject<{
    listId: z.ZodString;
    emailAddress: z.ZodString;
}, "strip", z.ZodTypeAny, {
    listId: string;
    emailAddress: string;
}, {
    listId: string;
    emailAddress: string;
}>;
/**
 * Validate emails input schema (placeholder - no native endpoint)
 */
export declare const ValidateEmailsInputSchema: z.ZodObject<{
    emailAddresses: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    emailAddresses: string[];
}, {
    emailAddresses: string[];
}>;
export type List = z.infer<typeof ListSchema>;
export type CreateListInput = z.infer<typeof CreateListInputSchema>;
export type CreateListOutput = z.infer<typeof CreateListOutputSchema>;
export type ListDetails = z.infer<typeof ListDetailsOutputSchema>;
export type ListStats = z.infer<typeof ListStatsSchema>;
export type CustomField = z.infer<typeof CustomFieldSchema>;
export type ListCustomFields = z.infer<typeof ListCustomFieldsOutputSchema>;
export type ListSubscribersInput = z.infer<typeof ListSubscribersInputSchema>;
export type SubscriberRecord = z.infer<typeof SubscriberRecordSchema>;
export type PagedSubscribersResponse = z.infer<typeof PagedSubscribersResponseSchema>;
export type ImportSubscribersRequest = z.infer<typeof ImportSubscribersRequestSchema>;
export type ImportSubscribersSuccess = z.infer<typeof ImportSubscribersSuccessSchema>;
export type ImportSubscribersFailure = z.infer<typeof ImportSubscribersFailureSchema>;
export type UpdateListInput = z.infer<typeof UpdateListInputSchema>;
export type AddSubscribersInput = z.infer<typeof AddSubscribersInputSchema>;
export type UnsubscribeSubscribersInput = z.infer<typeof UnsubscribeSubscribersInputSchema>;
export type ValidateEmailsInput = z.infer<typeof ValidateEmailsInputSchema>;
export declare const SubscriberSchema: z.ZodObject<{
    EmailAddress: z.ZodString;
    Name: z.ZodOptional<z.ZodString>;
    MobileNumber: z.ZodOptional<z.ZodString>;
    ListJoinedDate: z.ZodString;
    Date: z.ZodString;
    State: z.ZodEnum<["Active", "Unconfirmed", "Unsubscribed", "Bounced", "Deleted"]>;
    CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        Key: z.ZodString;
        Value: z.ZodString;
        Clear: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        Key: string;
        Value: string;
        Clear?: boolean | undefined;
    }, {
        Key: string;
        Value: string;
        Clear?: boolean | undefined;
    }>, "many">>;
    ReadsEmailWith: z.ZodOptional<z.ZodString>;
    ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", ""]>>;
    ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
export declare const ListSubscribersOutputSchema: z.ZodObject<{
    Results: z.ZodArray<z.ZodObject<{
        EmailAddress: z.ZodString;
        Name: z.ZodOptional<z.ZodString>;
        MobileNumber: z.ZodOptional<z.ZodString>;
        ListJoinedDate: z.ZodString;
        Date: z.ZodString;
        State: z.ZodEnum<["Active", "Unconfirmed", "Unsubscribed", "Bounced", "Deleted"]>;
        CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            Key: z.ZodString;
            Value: z.ZodString;
            Clear: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }, {
            Key: string;
            Value: string;
            Clear?: boolean | undefined;
        }>, "many">>;
        ReadsEmailWith: z.ZodOptional<z.ZodString>;
        ConsentToTrack: z.ZodOptional<z.ZodEnum<["Yes", "No", ""]>>;
        ConsentToSendSms: z.ZodOptional<z.ZodEnum<["Yes", "No", "Unchanged"]>>;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    ResultsOrderedBy: z.ZodEnum<["email", "name", "date"]>;
    OrderDirection: z.ZodEnum<["asc", "desc"]>;
    PageNumber: z.ZodNumber;
    PageSize: z.ZodNumber;
    RecordsOnThisPage: z.ZodNumber;
    TotalNumberOfRecords: z.ZodNumber;
    NumberOfPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
export type Subscriber = z.infer<typeof SubscriberRecordSchema>;
export type ListSubscribersOutput = z.infer<typeof PagedSubscribersResponseSchema>;
//# sourceMappingURL=lists.d.ts.map