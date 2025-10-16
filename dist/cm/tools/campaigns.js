/**
 * Campaign Monitor MCP Campaign Management Tools
 * Implements MCP tools for campaign lifecycle operations
 */
import { z } from 'zod';
import { createCampaign, getCampaignDetails, updateCampaign, deleteCampaign, sendCampaign, unscheduleCampaign, sendPreview, getCampaignSummary, getCampaignOpens, getCampaignClicks, getCampaignBounces, getCampaignListsAndSegments, getCampaignRecipients } from '../api/campaigns.js';
import { CreateCampaignInputSchema, UpdateCampaignInputSchema, SendCampaignInputSchema, SendCampaignPreviewInputSchema } from '../../types/campaigns.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available campaign management tools
 */
export function getCampaignTools() {
    return {
        'cm.create_campaign': {
            description: 'Create a new email campaign',
            inputSchema: CreateCampaignInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = CreateCampaignInputSchema.parse(request.params);
                    const result = await createCampaign(validatedInput);
                    childLogger.info('Successfully created campaign', {
                        context: {
                            campaignId: result.CampaignID,
                            campaignName: result.Name,
                            clientId: validatedInput.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign "${result.Name}" created successfully with ID: ${result.CampaignID}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to create campaign', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                            campaignName: request.params?.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error creating campaign: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign': {
            description: 'Get detailed information about a specific campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    const result = await getCampaignDetails(campaignId);
                    childLogger.info('Successfully retrieved campaign details', {
                        context: {
                            campaignId,
                            campaignName: result.Name,
                            campaignStatus: result.CampaignStatus,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign Details for "${result.Name}" (${result.CampaignID}) - Status: ${result.CampaignStatus}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign details', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign details: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_campaign': {
            description: 'Update an existing campaign',
            inputSchema: UpdateCampaignInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = UpdateCampaignInputSchema.parse(request.params);
                    const { campaignId, ...updates } = validatedInput;
                    const result = await updateCampaign(campaignId, updates);
                    childLogger.info('Successfully updated campaign', {
                        context: {
                            campaignId: campaignId,
                            campaignName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign "${result.Name}" updated successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Updated Campaign: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update campaign', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating campaign: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.delete_campaign': {
            description: 'Delete a campaign (only draft campaigns can be deleted)',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    await deleteCampaign(campaignId);
                    childLogger.info('Successfully deleted campaign', {
                        context: {
                            campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign ${campaignId} deleted successfully`,
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to delete campaign', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error deleting campaign: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.send_campaign': {
            description: 'Send a campaign immediately or schedule it for later',
            inputSchema: SendCampaignInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = SendCampaignInputSchema.parse(request.params);
                    const result = await sendCampaign(validatedInput);
                    childLogger.info('Successfully sent campaign', {
                        context: {
                            campaignId: validatedInput.campaignId,
                            scheduledFor: validatedInput.sendDate,
                            confirmationEmail: result.ConfirmationEmail,
                        },
                    });
                    const message = validatedInput.sendDate
                        ? `Campaign scheduled for ${validatedInput.sendDate}. Confirmation sent to ${result.ConfirmationEmail}`
                        : `Campaign sent successfully. Confirmation sent to ${result.ConfirmationEmail}`;
                    return {
                        content: [
                            {
                                type: 'text',
                                text: message,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Send Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to send campaign', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                            scheduledDate: request.params?.scheduledDate,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error sending campaign: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.unschedule_campaign': {
            description: 'Unschedule a scheduled campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    await unscheduleCampaign(campaignId);
                    childLogger.info('Successfully unscheduled campaign', {
                        context: {
                            campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign ${campaignId} unscheduled successfully`,
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to unschedule campaign', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error unscheduling campaign: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.send_preview': {
            description: 'Send a preview of a campaign to test recipients',
            inputSchema: SendCampaignPreviewInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = SendCampaignPreviewInputSchema.parse(request.params);
                    const result = await sendPreview(validatedInput);
                    childLogger.info('Successfully sent campaign preview', {
                        context: {
                            campaignId: validatedInput.campaignId,
                            previewRecipients: validatedInput.recipients.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Preview sent successfully to ${validatedInput.recipients.join(', ')}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Preview Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to send campaign preview', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                            previewRecipients: request.params?.previewRecipients,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error sending preview: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_summary': {
            description: 'Get summary statistics for a sent campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    const result = await getCampaignSummary(campaignId);
                    childLogger.info('Successfully retrieved campaign summary', {
                        context: {
                            campaignId,
                            recipients: result.Recipients,
                            opens: result.TotalOpened,
                            clicks: result.Clicks,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign Summary: ${result.Recipients} recipients, ${result.TotalOpened} opens, ${result.Clicks} clicks`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Summary: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign summary', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign summary: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_opens': {
            description: 'Get detailed open activity for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = request.params;
                    const result = await getCampaignOpens({ campaignId, page, pagesize, orderfield, orderdirection });
                    childLogger.info('Successfully retrieved campaign opens', {
                        context: {
                            campaignId,
                            openCount: result.opens.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.opens.length} opens for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Opens: ' + JSON.stringify(result.opens, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign opens', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign opens: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_clicks': {
            description: 'Get detailed click activity for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date', 'link']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = request.params;
                    const result = await getCampaignClicks({ campaignId, page, pagesize, orderfield, orderdirection });
                    childLogger.info('Successfully retrieved campaign clicks', {
                        context: {
                            campaignId,
                            clickCount: result.clicks.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.clicks.length} clicks for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Clicks: ' + JSON.stringify(result.clicks, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign clicks', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign clicks: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_bounces': {
            description: 'Get bounce information for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = request.params;
                    const result = await getCampaignBounces({ campaignId, page, pagesize, orderfield, orderdirection });
                    childLogger.info('Successfully retrieved campaign bounces', {
                        context: {
                            campaignId,
                            bounceCount: result.bounces.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.bounces.length} bounces for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Bounces: ' + JSON.stringify(result.bounces, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign bounces', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign bounces: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_recipients': {
            description: 'Get recipient list and their activity for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = request.params;
                    const result = await getCampaignRecipients({ campaignId, page, pagesize, orderfield, orderdirection });
                    childLogger.info('Successfully retrieved campaign recipients', {
                        context: {
                            campaignId,
                            recipientCount: result.recipients.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.recipients.length} recipients for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Recipients: ' + JSON.stringify(result.recipients, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign recipients', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign recipients: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_lists_segments': {
            description: 'Get lists and segments used by a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    const result = await getCampaignListsAndSegments(campaignId);
                    childLogger.info('Successfully retrieved campaign lists and segments', {
                        context: {
                            campaignId,
                            listCount: result.Lists.length,
                            segmentCount: result.Segments.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Campaign used ${result.Lists.length} lists and ${result.Segments.length} segments`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaign Lists and Segments: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign lists and segments', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign lists and segments: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=campaigns.js.map