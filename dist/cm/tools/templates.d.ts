/**
 * Campaign Monitor MCP Template Management Tools
 * Implements MCP tools for template operations
 */
import { z } from 'zod';
/**
 * Get all available template management tools
 */
export declare function getTemplateTools(): {
    'cm.get_template': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.create_template': {
        description: string;
        inputSchema: z.ZodObject<{
            clientId: z.ZodString;
            name: z.ZodString;
            htmlUrl: z.ZodString;
            zipUrl: z.ZodOptional<z.ZodString>;
            screenshotUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            name: string;
            htmlUrl: string;
            zipUrl?: string | undefined;
            screenshotUrl?: string | undefined;
        }, {
            clientId: string;
            name: string;
            htmlUrl: string;
            zipUrl?: string | undefined;
            screenshotUrl?: string | undefined;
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
    'cm.update_template': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
            name: z.ZodString;
            htmlUrl: z.ZodString;
            zipUrl: z.ZodOptional<z.ZodString>;
            screenshotUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            htmlUrl: string;
            templateId: string;
            zipUrl?: string | undefined;
            screenshotUrl?: string | undefined;
        }, {
            name: string;
            htmlUrl: string;
            templateId: string;
            zipUrl?: string | undefined;
            screenshotUrl?: string | undefined;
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
    'cm.delete_template': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.get_template_preview': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.get_template_screenshot': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.get_template_content_variables': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.validate_template': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
            htmlContent: z.ZodString;
            textContent: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
            htmlContent: string;
            textContent?: string | undefined;
        }, {
            templateId: string;
            htmlContent: string;
            textContent?: string | undefined;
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
    'cm.clone_template': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
            name: z.ZodString;
            clientId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            clientId: string;
            name: string;
            templateId: string;
        }, {
            clientId: string;
            name: string;
            templateId: string;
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
    'cm.get_template_stats': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.update_template_name': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            name: string;
            templateId: string;
        }, {
            name: string;
            templateId: string;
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
    'cm.get_template_html': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.get_template_text': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.get_template_usage': {
        description: string;
        inputSchema: z.ZodObject<{
            templateId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
        }, {
            templateId: string;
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
    'cm.update_template_content': {
        description: string;
        inputSchema: z.ZodEffects<z.ZodObject<{
            templateId: z.ZodString;
            htmlUrl: z.ZodOptional<z.ZodString>;
            htmlContent: z.ZodOptional<z.ZodString>;
            textContent: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            templateId: string;
            htmlUrl?: string | undefined;
            htmlContent?: string | undefined;
            textContent?: string | undefined;
        }, {
            templateId: string;
            htmlUrl?: string | undefined;
            htmlContent?: string | undefined;
            textContent?: string | undefined;
        }>, {
            templateId: string;
            htmlUrl?: string | undefined;
            htmlContent?: string | undefined;
            textContent?: string | undefined;
        }, {
            templateId: string;
            htmlUrl?: string | undefined;
            htmlContent?: string | undefined;
            textContent?: string | undefined;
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
//# sourceMappingURL=templates.d.ts.map