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
    ActiveSubscribers: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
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
    listId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    listId: string;
}, {
    listId: string;
}>;
/**
 * List details output schema
 */
export declare const ListDetailsOutputSchema: z.ZodObject<{
    ListID: z.ZodString;
    Name: z.ZodString;
    ActiveSubscribers: z.ZodNumber;
} & {
    UnsubscribePage: z.ZodString;
    ConfirmationSuccessPage: z.ZodOptional<z.ZodString>;
    CreatedDate: z.ZodString;
    ModifiedDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    CreatedDate: string;
    UnsubscribePage: string;
    ModifiedDate: string;
    ConfirmationSuccessPage?: string | undefined;
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    CreatedDate: string;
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
    addedSince: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    orderdirection: "asc" | "desc";
    orderfield: "date" | "name" | "email";
    listId: string;
    date?: string | undefined;
    addedSince?: string | undefined;
}, {
    listId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
    date?: string | undefined;
    orderdirection?: "asc" | "desc" | undefined;
    orderfield?: "date" | "name" | "email" | undefined;
    addedSince?: string | undefined;
}>;
/**
 * Subscriber schema
 */
export declare const SubscriberSchema: z.ZodObject<{
    EmailAddress: z.ZodString;
    Name: z.ZodOptional<z.ZodString>;
    Date: z.ZodString;
    State: z.ZodEnum<["Active", "Unsubscribed", "Bounced", "Deleted"]>;
    CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        Key: z.ZodString;
        Value: z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean]>;
    }, "strip", z.ZodTypeAny, {
        Key: string;
        Value: string | number | boolean;
    }, {
        Key: string;
        Value: string | number | boolean;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    Date: string;
    EmailAddress: string;
    State: "Active" | "Unsubscribed" | "Bounced" | "Deleted";
    Name?: string | undefined;
    CustomFields?: {
        Key: string;
        Value: string | number | boolean;
    }[] | undefined;
}, {
    Date: string;
    EmailAddress: string;
    State: "Active" | "Unsubscribed" | "Bounced" | "Deleted";
    Name?: string | undefined;
    CustomFields?: {
        Key: string;
        Value: string | number | boolean;
    }[] | undefined;
}>;
/**
 * List subscribers output schema
 */
export declare const ListSubscribersOutputSchema: z.ZodObject<{
    Results: z.ZodArray<z.ZodObject<{
        EmailAddress: z.ZodString;
        Name: z.ZodOptional<z.ZodString>;
        Date: z.ZodString;
        State: z.ZodEnum<["Active", "Unsubscribed", "Bounced", "Deleted"]>;
        CustomFields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            Key: z.ZodString;
            Value: z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean]>;
        }, "strip", z.ZodTypeAny, {
            Key: string;
            Value: string | number | boolean;
        }, {
            Key: string;
            Value: string | number | boolean;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        Date: string;
        EmailAddress: string;
        State: "Active" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string | number | boolean;
        }[] | undefined;
    }, {
        Date: string;
        EmailAddress: string;
        State: "Active" | "Unsubscribed" | "Bounced" | "Deleted";
        Name?: string | undefined;
        CustomFields?: {
            Key: string;
            Value: string | number | boolean;
        }[] | undefined;
    }>, "many">;
    ResultsOrderedBy: z.ZodString;
    OrderDirection: z.ZodString;
    PageNumber: z.ZodNumber;
    PageSize: z.ZodNumber;
    RecordsOnThisPage: z.ZodNumber;
    TotalNumberOfRecords: z.ZodNumber;
    NumberOfPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
export type List = z.infer<typeof ListSchema>;
export type CreateListInput = z.infer<typeof CreateListInputSchema>;
export type CreateListOutput = z.infer<typeof CreateListOutputSchema>;
export type ListDetails = z.infer<typeof ListDetailsOutputSchema>;
export type ListStats = z.infer<typeof ListStatsSchema>;
export type CustomField = z.infer<typeof CustomFieldSchema>;
export type ListCustomFields = z.infer<typeof ListCustomFieldsOutputSchema>;
export type ListSubscribersInput = z.infer<typeof ListSubscribersInputSchema>;
export type ListSubscribersOutput = z.infer<typeof ListSubscribersOutputSchema>;
export type Subscriber = z.infer<typeof SubscriberSchema>;
//# sourceMappingURL=lists.d.ts.map