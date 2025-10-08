/**
 * Campaign Monitor MCP Segment Management Tools
 * Implements MCP tools for segment operations
 */
import { z } from 'zod';
/**
 * Get all available segment management tools
 */
export declare function getSegmentTools(): {
    'cm.create_segment': {
        description: string;
        inputSchema: z.ZodObject<{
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
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.get_segment': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
        }, {
            segmentId: string;
        }>;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.update_segment': {
        description: string;
        inputSchema: z.ZodObject<{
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
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.delete_segment': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
        }, {
            segmentId: string;
        }>;
        handler: (request: any) => Promise<{
            content: {
                type: string;
                text: string;
            }[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.get_segment_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            addedAfter: z.ZodOptional<z.ZodString>;
            addedBefore: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            addedAfter?: string | undefined;
            addedBefore?: string | undefined;
        }, {
            segmentId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            addedAfter?: string | undefined;
            addedBefore?: string | undefined;
        }>;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.get_segment_rules': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
        }, {
            segmentId: string;
        }>;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.test_segment_rules': {
        description: string;
        inputSchema: any;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.get_segment_stats': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
        }, {
            segmentId: string;
        }>;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
    'cm.refresh_segment': {
        description: string;
        inputSchema: z.ZodObject<{
            segmentId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            segmentId: string;
        }, {
            segmentId: string;
        }>;
        handler: (request: any) => Promise<{
            content: ({
                type: string;
                text: string;
                resource?: undefined;
            } | {
                type: string;
                resource: {
                    uri: string;
                    mimeType: string;
                };
                text?: undefined;
            })[];
            isError?: undefined;
        } | {
            content: {
                type: string;
                text: string;
            }[];
            isError: boolean;
        }>;
    };
};
//# sourceMappingURL=segments.d.ts.map