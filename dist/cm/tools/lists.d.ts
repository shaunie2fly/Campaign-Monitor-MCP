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
            addedAfter: z.ZodOptional<z.ZodString>;
            addedBefore: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            addedAfter?: string | undefined;
            addedBefore?: string | undefined;
        }, {
            listId: string;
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
    'cm.get_unsubscribed_subscribers': {
        description: string;
        inputSchema: z.ZodObject<{
            listId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "name", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            unsubscribedAfter: z.ZodOptional<z.ZodString>;
            unsubscribedBefore: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            unsubscribedAfter?: string | undefined;
            unsubscribedBefore?: string | undefined;
        }, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            unsubscribedAfter?: string | undefined;
            unsubscribedBefore?: string | undefined;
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
            bouncedAfter: z.ZodOptional<z.ZodString>;
            bouncedBefore: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            bouncedAfter?: string | undefined;
            bouncedBefore?: string | undefined;
        }, {
            listId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "name" | "email" | undefined;
            bouncedAfter?: string | undefined;
            bouncedBefore?: string | undefined;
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
    'cm.unsubscribe_subscribers': {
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
    'cm.validate_emails': {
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
};
//# sourceMappingURL=lists.d.ts.map