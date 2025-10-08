/**
 * Campaign Monitor MCP Client Discovery Tools
 * Implements MCP tools for client discovery operations
 */
import { z } from 'zod';
/**
 * Get all available client discovery tools
 */
export declare function getClientTools(): {
    'cm.list_clients': {
        description: string;
        inputSchema: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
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
    'cm.client_lists': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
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
    'cm.client_segments': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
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
    'cm.client_templates': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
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
    'cm.client_campaigns_draft': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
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
    'cm.client_campaigns_scheduled': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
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
    'cm.client_campaigns_sent': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        } & {
            page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
            pagesize: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
        } & {
            sentFromDate: z.ZodOptional<z.ZodString>;
            sentToDate: z.ZodOptional<z.ZodString>;
        } & {
            orderdirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
        } & {
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            page: number;
            pagesize: number;
            orderdirection: "asc" | "desc";
            clientId: string;
            sentFromDate?: string | undefined;
            sentToDate?: string | undefined;
            tags?: string[] | undefined;
        }, {
            clientId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            sentFromDate?: string | undefined;
            sentToDate?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            tags?: string[] | undefined;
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
    'cm.client_details': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
        }, {
            clientId: string;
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
//# sourceMappingURL=clients.d.ts.map