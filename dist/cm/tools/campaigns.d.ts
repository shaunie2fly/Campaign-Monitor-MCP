/**
 * Campaign Monitor MCP Campaign Management Tools
 * Implements MCP tools for campaign lifecycle operations
 */
import { z } from 'zod';
/**
 * Get all available campaign management tools
 */
export declare function getCampaignTools(): {
    'cm.create_campaign': {
        description: string;
        inputSchema: z.ZodEffects<z.ZodObject<{
            clientId: z.ZodString;
            name: z.ZodString;
            subject: z.ZodString;
            fromName: z.ZodString;
            fromEmail: z.ZodString;
            replyTo: z.ZodOptional<z.ZodString>;
            htmlUrl: z.ZodString;
            textUrl: z.ZodOptional<z.ZodString>;
            listIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            segmentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            inlineCss: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            name: string;
            subject: string;
            fromName: string;
            fromEmail: string;
            htmlUrl: string;
            inlineCss: boolean;
            replyTo?: string | undefined;
            textUrl?: string | undefined;
            listIds?: string[] | undefined;
            segmentIds?: string[] | undefined;
        }, {
            clientId: string;
            name: string;
            subject: string;
            fromName: string;
            fromEmail: string;
            htmlUrl: string;
            replyTo?: string | undefined;
            textUrl?: string | undefined;
            listIds?: string[] | undefined;
            segmentIds?: string[] | undefined;
            inlineCss?: boolean | undefined;
        }>, {
            clientId: string;
            name: string;
            subject: string;
            fromName: string;
            fromEmail: string;
            htmlUrl: string;
            inlineCss: boolean;
            replyTo?: string | undefined;
            textUrl?: string | undefined;
            listIds?: string[] | undefined;
            segmentIds?: string[] | undefined;
        }, {
            clientId: string;
            name: string;
            subject: string;
            fromName: string;
            fromEmail: string;
            htmlUrl: string;
            replyTo?: string | undefined;
            textUrl?: string | undefined;
            listIds?: string[] | undefined;
            segmentIds?: string[] | undefined;
            inlineCss?: boolean | undefined;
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
    'cm.get_campaign': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
        }, {
            campaignId: string;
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
    'cm.update_campaign': {
        description: string;
        inputSchema: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            subject: z.ZodOptional<z.ZodString>;
            fromName: z.ZodOptional<z.ZodString>;
            fromEmail: z.ZodOptional<z.ZodString>;
            replyTo: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name?: string | undefined;
            subject?: string | undefined;
            fromName?: string | undefined;
            fromEmail?: string | undefined;
            replyTo?: string | undefined;
        }, {
            name?: string | undefined;
            subject?: string | undefined;
            fromName?: string | undefined;
            fromEmail?: string | undefined;
            replyTo?: string | undefined;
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
    'cm.delete_campaign': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
        }, {
            campaignId: string;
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
    'cm.send_campaign': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            confirmationEmail: z.ZodString;
            sendDate: z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, string | undefined>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            confirmationEmail: string;
            sendDate?: string | undefined;
        }, {
            campaignId: string;
            confirmationEmail: string;
            sendDate?: string | undefined;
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
    'cm.unschedule_campaign': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
        }, {
            campaignId: string;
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
    'cm.send_preview': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            recipients: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            recipients: string[];
        }, {
            campaignId: string;
            recipients: string[];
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
    'cm.get_campaign_summary': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
        }, {
            campaignId: string;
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
    'cm.get_campaign_opens': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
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
    'cm.get_campaign_clicks': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date", "link"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | "link" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | "link" | undefined;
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
    'cm.get_campaign_bounces': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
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
    'cm.get_campaign_recipients': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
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
    'cm.get_campaign_lists_segments': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
        }, {
            campaignId: string;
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
//# sourceMappingURL=campaigns.d.ts.map