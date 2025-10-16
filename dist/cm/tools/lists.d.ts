/**
 * Campaign Monitor MCP List Management Tools
 * Implements MCP tools for email list operations
 */
import { z } from 'zod';
/**
 * Get all available list management tools
 */
export declare function getListTools(): {
    'cm.create_list': {
        description: string;
        inputSchema: z.ZodObject<{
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
    'cm.get_list': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            listId: string;
        }, {
            listId: string;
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
    'cm.update_list': {
        description: string;
        inputSchema: z.ZodObject<{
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
    'cm.delete_list': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            listId: string;
        }, {
            listId: string;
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
    'cm.get_active_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            date: z.ZodOptional<z.ZodString>;
            includetrackingpreference: z.ZodOptional<z.ZodBoolean>;
            includesmspreference: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            includetrackingpreference?: boolean | undefined;
            includesmspreference?: boolean | undefined;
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
    'cm.get_unsubscribed_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            date: z.ZodOptional<z.ZodString>;
            includetrackingpreference: z.ZodOptional<z.ZodBoolean>;
            includesmspreference: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            includetrackingpreference?: boolean | undefined;
            includesmspreference?: boolean | undefined;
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
    'cm.get_bounced_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            date: z.ZodOptional<z.ZodString>;
            includetrackingpreference: z.ZodOptional<z.ZodBoolean>;
            includesmspreference: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            includetrackingpreference?: boolean | undefined;
            includesmspreference?: boolean | undefined;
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
    'cm.add_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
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
    'cm.unsubscribe_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
            emailAddress: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            emailAddress: string;
        }, {
            listId: string;
            emailAddress: string;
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
    'cm.validate_emails': {
        description: string;
        inputSchema: z.ZodObject<{
            emailAddresses: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            emailAddresses: string[];
        }, {
            emailAddresses: string[];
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
//# sourceMappingURL=lists.d.ts.map