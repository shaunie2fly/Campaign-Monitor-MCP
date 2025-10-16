/**
 * Zod validation schemas for segment operations
 * Campaign Monitor MCP segment domain schemas
 */
import { z } from 'zod';
/**
 * Segment structure
 */
export declare const SegmentSchema: z.ZodObject<{
    SegmentID: z.ZodString;
    Name: z.ZodString;
    ActiveSubscribers: z.ZodNumber;
    ListID: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
}>;
/**
 * Client segments input schema
 */
export declare const ClientSegmentsInputSchema: z.ZodObject<{
    clientId: z.ZodString;
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    pagesize: number;
    clientId: string;
}, {
    clientId: string;
    page?: number | undefined;
    pagesize?: number | undefined;
}>;
/**
 * Client segments output schema
 */
export declare const ClientSegmentsOutputSchema: z.ZodObject<{
    Results: z.ZodArray<z.ZodObject<{
        SegmentID: z.ZodString;
        Name: z.ZodString;
        ActiveSubscribers: z.ZodNumber;
        ListID: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
    }, {
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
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
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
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
        Name: string;
        ListID: string;
        ActiveSubscribers: number;
        SegmentID: string;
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
 * Segment rules schema
 */
export declare const SegmentRuleSchema: z.ZodObject<{
    Subject: z.ZodString;
    Clauses: z.ZodArray<z.ZodObject<{
        Subject: z.ZodString;
        Operator: z.ZodEnum<["EQUALS", "NOT_EQUALS", "CONTAINS", "NOT_CONTAINS", "STARTS_WITH", "ENDS_WITH", "IN", "NOT_IN", "GREATER_THAN", "LESS_THAN", "GREATER_THAN_OR_EQUAL", "LESS_THAN_OR_EQUAL", "IS_NULL", "IS_NOT_NULL"]>;
        Value: z.ZodString;
        DateValue: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        Subject: string;
        Value: string;
        Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
        DateValue?: string | undefined;
    }, {
        Subject: string;
        Value: string;
        Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
        DateValue?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    Subject: string;
    Clauses: {
        Subject: string;
        Value: string;
        Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
        DateValue?: string | undefined;
    }[];
}, {
    Subject: string;
    Clauses: {
        Subject: string;
        Value: string;
        Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
        DateValue?: string | undefined;
    }[];
}>;
/**
 * Segment creation input schema
 */
export declare const CreateSegmentInputSchema: z.ZodObject<{
    listId: z.ZodString;
    name: z.ZodString;
    rules: z.ZodArray<z.ZodObject<{
        Subject: z.ZodString;
        Clauses: z.ZodArray<z.ZodObject<{
            Subject: z.ZodString;
            Operator: z.ZodEnum<["EQUALS", "NOT_EQUALS", "CONTAINS", "NOT_CONTAINS", "STARTS_WITH", "ENDS_WITH", "IN", "NOT_IN", "GREATER_THAN", "LESS_THAN", "GREATER_THAN_OR_EQUAL", "LESS_THAN_OR_EQUAL", "IS_NULL", "IS_NOT_NULL"]>;
            Value: z.ZodString;
            DateValue: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    name: string;
    listId: string;
    rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
}, {
    name: string;
    listId: string;
    rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
}>;
/**
 * Segment creation output schema
 */
export declare const CreateSegmentOutputSchema: z.ZodObject<{
    segmentId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    segmentId: string;
}, {
    segmentId: string;
}>;
/**
 * Update segment input schema
 */
export declare const UpdateSegmentInputSchema: z.ZodObject<{
    segmentId: z.ZodString;
    name: z.ZodString;
    rules: z.ZodArray<z.ZodObject<{
        Subject: z.ZodString;
        Clauses: z.ZodArray<z.ZodObject<{
            Subject: z.ZodString;
            Operator: z.ZodEnum<["EQUALS", "NOT_EQUALS", "CONTAINS", "NOT_CONTAINS", "STARTS_WITH", "ENDS_WITH", "IN", "NOT_IN", "GREATER_THAN", "LESS_THAN", "GREATER_THAN_OR_EQUAL", "LESS_THAN_OR_EQUAL", "IS_NULL", "IS_NOT_NULL"]>;
            Value: z.ZodString;
            DateValue: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    name: string;
    rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
    segmentId: string;
}, {
    name: string;
    rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
    segmentId: string;
}>;
/**
 * Update segment output schema
 */
export declare const UpdateSegmentOutputSchema: z.ZodObject<{
    segmentId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    segmentId: string;
}, {
    segmentId: string;
}>;
/**
 * Segment details output schema
 */
export declare const SegmentDetailsOutputSchema: z.ZodObject<{
    SegmentID: z.ZodString;
    Name: z.ZodString;
    ActiveSubscribers: z.ZodNumber;
    ListID: z.ZodString;
} & {
    Rules: z.ZodArray<z.ZodObject<{
        Subject: z.ZodString;
        Clauses: z.ZodArray<z.ZodObject<{
            Subject: z.ZodString;
            Operator: z.ZodEnum<["EQUALS", "NOT_EQUALS", "CONTAINS", "NOT_CONTAINS", "STARTS_WITH", "ENDS_WITH", "IN", "NOT_IN", "GREATER_THAN", "LESS_THAN", "GREATER_THAN_OR_EQUAL", "LESS_THAN_OR_EQUAL", "IS_NULL", "IS_NOT_NULL"]>;
            Value: z.ZodString;
            DateValue: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }, {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }, {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }>, "many">;
    CreatedDate: z.ZodString;
    ModifiedDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
    CreatedDate: string;
    ModifiedDate: string;
    Rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
}, {
    Name: string;
    ListID: string;
    ActiveSubscribers: number;
    SegmentID: string;
    CreatedDate: string;
    ModifiedDate: string;
    Rules: {
        Subject: string;
        Clauses: {
            Subject: string;
            Value: string;
            Operator: "EQUALS" | "NOT_EQUALS" | "CONTAINS" | "NOT_CONTAINS" | "STARTS_WITH" | "ENDS_WITH" | "IN" | "NOT_IN" | "GREATER_THAN" | "LESS_THAN" | "GREATER_THAN_OR_EQUAL" | "LESS_THAN_OR_EQUAL" | "IS_NULL" | "IS_NOT_NULL";
            DateValue?: string | undefined;
        }[];
    }[];
}>;
/**
 * Segment activity input schema
 */
export declare const SegmentActivityInputSchema: z.ZodObject<{
    segmentId: z.ZodString;
    date: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    segmentId: string;
    date?: string | undefined;
}, {
    segmentId: string;
    date?: string | undefined;
}>;
/**
 * Segment activity output schema
 */
export declare const SegmentActivityOutputSchema: z.ZodObject<{
    Opens: z.ZodNumber;
    Clicks: z.ZodNumber;
    Unsubscribes: z.ZodNumber;
    Bounces: z.ZodNumber;
    UniqueOpens: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    Clicks: number;
    Opens: number;
    Unsubscribes: number;
    Bounces: number;
    UniqueOpens: number;
}, {
    Clicks: number;
    Opens: number;
    Unsubscribes: number;
    Bounces: number;
    UniqueOpens: number;
}>;
export type Segment = z.infer<typeof SegmentSchema>;
export type ClientSegmentsInput = z.infer<typeof ClientSegmentsInputSchema>;
export type ClientSegmentsOutput = z.infer<typeof ClientSegmentsOutputSchema>;
export type SegmentRule = z.infer<typeof SegmentRuleSchema>;
export type CreateSegmentInput = z.infer<typeof CreateSegmentInputSchema>;
export type CreateSegmentOutput = z.infer<typeof CreateSegmentOutputSchema>;
export type UpdateSegmentInput = z.infer<typeof UpdateSegmentInputSchema>;
export type UpdateSegmentOutput = z.infer<typeof UpdateSegmentOutputSchema>;
export type SegmentDetails = z.infer<typeof SegmentDetailsOutputSchema>;
export type SegmentActivityInput = z.infer<typeof SegmentActivityInputSchema>;
export type SegmentActivityOutput = z.infer<typeof SegmentActivityOutputSchema>;
//# sourceMappingURL=segments.d.ts.map