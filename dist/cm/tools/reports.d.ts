/**
 * Campaign Monitor MCP Reporting Tools
 * Implements MCP tools for campaign and client reporting operations
 */
import { z } from 'zod';
/**
 * Get all available reporting tools
 */
export declare function getReportTools(): {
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
    'cm.get_campaign_email_clients': {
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
    'cm.get_campaign_spam_complaints': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            date: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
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
    'cm.get_campaign_unsubscribes': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderfield: z.ZodOptional<z.ZodEnum<["email", "date"]>>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
            date: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            orderfield?: "date" | "email" | undefined;
        }, {
            campaignId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            date?: string | undefined;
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
    'cm.get_client_campaigns_summary': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
            sentAfter: z.ZodOptional<z.ZodString>;
            sentBefore: z.ZodOptional<z.ZodString>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            page: z.ZodOptional<z.ZodNumber>;
            pagesize: z.ZodOptional<z.ZodNumber>;
            orderdirection: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            tags?: string[] | undefined;
            sentAfter?: string | undefined;
            sentBefore?: string | undefined;
        }, {
            clientId: string;
            page?: number | undefined;
            pagesize?: number | undefined;
            orderdirection?: "asc" | "desc" | undefined;
            tags?: string[] | undefined;
            sentAfter?: string | undefined;
            sentBefore?: string | undefined;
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
    'cm.get_client_aggregate_report': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
            sentAfter: z.ZodOptional<z.ZodString>;
            sentBefore: z.ZodOptional<z.ZodString>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            tags?: string[] | undefined;
            sentAfter?: string | undefined;
            sentBefore?: string | undefined;
        }, {
            clientId: string;
            tags?: string[] | undefined;
            sentAfter?: string | undefined;
            sentBefore?: string | undefined;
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
    'cm.get_client_dashboard_stats': {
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
    'cm.get_client_subscriber_stats': {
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
    'cm.get_client_recent_activity': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
            limit: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            limit?: number | undefined;
        }, {
            clientId: string;
            limit?: number | undefined;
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
    'cm.get_client_growth_stats': {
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
    'cm.get_client_list_stats': {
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
    'cm.export_campaign_report': {
        description: string;
        inputSchema: z.ZodObject<{
            campaignId: z.ZodString;
            reportType: z.ZodEnum<["summary", "opens", "clicks", "recipients", "bounces", "unsubscribes", "spam"]>;
            format: z.ZodEnum<["csv", "xlsx", "json"]>;
            dateFrom: z.ZodOptional<z.ZodString>;
            dateTo: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            campaignId: string;
            reportType: "recipients" | "opens" | "clicks" | "bounces" | "unsubscribes" | "summary" | "spam";
            format: "csv" | "xlsx" | "json";
            dateFrom?: string | undefined;
            dateTo?: string | undefined;
        }, {
            campaignId: string;
            reportType: "recipients" | "opens" | "clicks" | "bounces" | "unsubscribes" | "summary" | "spam";
            format: "csv" | "xlsx" | "json";
            dateFrom?: string | undefined;
            dateTo?: string | undefined;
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
    'cm.get_export_job_status': {
        description: string;
        inputSchema: z.ZodObject<{
            exportId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            exportId: string;
        }, {
            exportId: string;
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
    'cm.download_exported_report': {
        description: string;
        inputSchema: z.ZodObject<{
            exportId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            exportId: string;
        }, {
            exportId: string;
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
    'cm.get_client_api_usage': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
            dateFrom: z.ZodOptional<z.ZodString>;
            dateTo: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            dateFrom?: string | undefined;
            dateTo?: string | undefined;
        }, {
            clientId: string;
            dateFrom?: string | undefined;
            dateTo?: string | undefined;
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
//# sourceMappingURL=reports.d.ts.map