/**
 * Campaign Monitor MCP Client Discovery Tools
 * Implements MCP tools for client discovery operations
 */
import { z } from 'zod';
import { listClients, getClientLists, getClientSegments, getClientTemplates, getClientDrafts, getClientScheduled, getClientSent, getClientDetails } from '../api/clients.js';
import { ClientListsInputSchema, ClientSegmentsInputSchema, ClientTemplatesInputSchema, ClientCampaignsDraftInputSchema, ClientCampaignsScheduledInputSchema, ClientCampaignsSentInputSchema, } from '../../types/clients.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available client discovery tools
 */
export function getClientTools() {
    return {
        'cm.list_clients': {
            description: 'Retrieve all client accounts accessible to the authenticated user',
            inputSchema: z.object({}).strip(),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const result = await listClients();
                    childLogger.info('Successfully listed clients', {
                        context: {
                            clientCount: result.clients.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.clients.length} client(s)`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Clients: ' + JSON.stringify(result.clients, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to list clients', {
                        error: error instanceof Error ? error : new Error(String(error)),
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error listing clients: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_lists': {
            description: 'Retrieve all lists for a specific client',
            inputSchema: ClientListsInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ClientListsInputSchema.parse(request.params);
                    const result = await getClientLists(validatedInput);
                    childLogger.info('Successfully retrieved client lists', {
                        context: {
                            clientId: validatedInput.clientId,
                            listCount: result.lists.length,
                            pageNumber: result.numberOfPages > 1 ? `${result.page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.lists.length} list(s) for client ${validatedInput.clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Client Lists: ' + JSON.stringify(result.lists, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client lists', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client lists: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_segments': {
            description: 'Retrieve all segments for a specific client',
            inputSchema: ClientSegmentsInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ClientSegmentsInputSchema.parse(request.params);
                    const result = await getClientSegments(validatedInput);
                    childLogger.info('Successfully retrieved client segments', {
                        context: {
                            clientId: validatedInput.clientId,
                            segmentCount: result.segments.length,
                            pageNumber: result.numberOfPages > 1 ? `${result.page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.segments.length} segment(s) for client ${validatedInput.clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Client Segments: ' + JSON.stringify(result.segments, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client segments', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client segments: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_templates': {
            description: 'Retrieve all templates for a specific client',
            inputSchema: ClientTemplatesInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ClientTemplatesInputSchema.parse(request.params);
                    const result = await getClientTemplates(validatedInput);
                    childLogger.info('Successfully retrieved client templates', {
                        context: {
                            clientId: validatedInput.clientId,
                            templateCount: result.templates.length,
                            pageNumber: result.numberOfPages > 1 ? `${result.page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.templates.length} template(s) for client ${validatedInput.clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Client Templates: ' + JSON.stringify(result.templates, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client templates', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client templates: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_campaigns_draft': {
            description: 'Retrieve all draft campaigns for a specific client',
            inputSchema: ClientCampaignsDraftInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, page = 1, pagesize = 1000 } = request.params;
                    const result = await getClientDrafts({ clientId, page, pagesize });
                    childLogger.info('Successfully retrieved client draft campaigns', {
                        context: {
                            clientId,
                            campaignCount: result.campaigns.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.campaigns.length} draft campaign(s) for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Draft Campaigns: ' + JSON.stringify(result.campaigns, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client draft campaigns', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client draft campaigns: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_campaigns_scheduled': {
            description: 'Retrieve all scheduled campaigns for a specific client',
            inputSchema: ClientCampaignsScheduledInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, page = 1, pagesize = 1000 } = request.params;
                    const result = await getClientScheduled({ clientId, page, pagesize });
                    childLogger.info('Successfully retrieved client scheduled campaigns', {
                        context: {
                            clientId,
                            campaignCount: result.campaigns.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.campaigns.length} scheduled campaign(s) for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Scheduled Campaigns: ' + JSON.stringify(result.campaigns, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client scheduled campaigns', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client scheduled campaigns: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_campaigns_sent': {
            description: 'Retrieve all sent campaigns for a specific client with optional filtering',
            inputSchema: ClientCampaignsSentInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ClientCampaignsSentInputSchema.parse(request.params);
                    const result = await getClientSent(validatedInput);
                    childLogger.info('Successfully retrieved client sent campaigns', {
                        context: {
                            clientId: validatedInput.clientId,
                            campaignCount: result.campaigns.length,
                            pageNumber: result.numberOfPages > 1 ? `${validatedInput.page}/${result.numberOfPages}` : '1/1',
                            filters: {
                                sentFromDate: validatedInput.sentFromDate,
                                sentToDate: validatedInput.sentToDate,
                                tags: validatedInput.tags,
                                orderdirection: validatedInput.orderdirection,
                            },
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.campaigns.length} sent campaign(s) for client ${validatedInput.clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Sent Campaigns: ' + JSON.stringify(result.campaigns, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client sent campaigns', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client sent campaigns: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.client_details': {
            description: 'Get detailed information about a specific client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId } = request.params;
                    const result = await getClientDetails(clientId);
                    childLogger.info('Successfully retrieved client details', {
                        context: {
                            clientId,
                            clientName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Client Details for ${result.Name} (${result.ClientID})`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Client Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client details', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client details: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=clients.js.map