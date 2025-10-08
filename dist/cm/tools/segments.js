/**
 * Campaign Monitor MCP Segment Management Tools
 * Implements MCP tools for segment operations
 */
import { z } from 'zod';
import { createSegment, getSegmentDetails, updateSegment, deleteSegment, getSegmentActiveSubscribers, getSegmentRules, testSegmentRules, getSegmentStats } from '../api/segments.js';
import { CreateSegmentInputSchema, UpdateSegmentInputSchema, TestSegmentRulesInputSchema } from '../../types/segments.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available segment management tools
 */
export function getSegmentTools() {
    return {
        'cm.create_segment': {
            description: 'Create a new segment based on rules and conditions',
            inputSchema: CreateSegmentInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = CreateSegmentInputSchema.parse(request.params);
                    const result = await createSegment(validatedInput);
                    childLogger.info('Successfully created segment', {
                        context: {
                            segmentId: result.SegmentID,
                            segmentName: result.Name,
                            listId: validatedInput.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment "${result.Name}" created successfully with ID: ${result.SegmentID}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Segment: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to create segment', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                            segmentName: request.params?.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error creating segment: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_segment': {
            description: 'Get detailed information about a specific segment',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId } = request.params;
                    const result = await getSegmentDetails(segmentId);
                    childLogger.info('Successfully retrieved segment details', {
                        context: {
                            segmentId,
                            segmentName: result.Name,
                            listId: result.ListID,
                            activeSubscribers: result.TotalActiveSubscribers,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment Details for "${result.Name}" (${result.SegmentID}) - ${result.TotalActiveSubscribers} active subscribers`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Segment Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve segment details', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving segment details: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_segment': {
            description: 'Update an existing segment',
            inputSchema: UpdateSegmentInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = UpdateSegmentInputSchema.parse(request.params);
                    const result = await updateSegment(validatedInput);
                    childLogger.info('Successfully updated segment', {
                        context: {
                            segmentId: validatedInput.segmentId,
                            segmentName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment "${result.Name}" updated successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Updated Segment: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update segment', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating segment: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.delete_segment': {
            description: 'Delete a segment',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId } = request.params;
                    await deleteSegment(segmentId);
                    childLogger.info('Successfully deleted segment', {
                        context: {
                            segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment ${segmentId} deleted successfully`,
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to delete segment', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error deleting segment: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_segment_subscribers': {
            description: 'Get active subscribers from a segment',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'name', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                addedAfter: z.string().optional(),
                addedBefore: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', addedAfter, addedBefore } = request.params;
                    const result = await getSegmentActiveSubscribers({
                        segmentId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        addedAfter,
                        addedBefore
                    });
                    childLogger.info('Successfully retrieved segment subscribers', {
                        context: {
                            segmentId,
                            subscriberCount: result.subscribers.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.subscribers.length} active subscribers for segment ${segmentId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Segment Subscribers: ' + JSON.stringify(result.subscribers, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve segment subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving segment subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_segment_rules': {
            description: 'Get the rules and conditions for a segment',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId } = request.params;
                    const result = await getSegmentRules(segmentId);
                    childLogger.info('Successfully retrieved segment rules', {
                        context: {
                            segmentId,
                            ruleCount: result.Rules.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved ${result.Rules.length} rules for segment ${segmentId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Segment Rules: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve segment rules', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving segment rules: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.test_segment_rules': {
            description: 'Test segment rules against subscribers to preview results',
            inputSchema: TestSegmentRulesInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = TestSegmentRulesInputSchema.parse(request.params);
                    const result = await testSegmentRules(validatedInput);
                    childLogger.info('Successfully tested segment rules', {
                        context: {
                            segmentId: validatedInput.segmentId,
                            totalSubscribers: result.TotalActiveSubscribers,
                            matchedSubscribers: result.MatchedSubscribers,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment rules matched ${result.MatchedSubscribers} out of ${result.TotalActiveSubscribers} subscribers`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Test Results: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to test segment rules', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error testing segment rules: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_segment_stats': {
            description: 'Get statistics and analytics for a segment',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId } = request.params;
                    const result = await getSegmentStats(segmentId);
                    childLogger.info('Successfully retrieved segment statistics', {
                        context: {
                            segmentId,
                            totalActive: result.TotalActiveSubscribers,
                            newInLast30Days: result.NewActiveSubscribersLast30Days,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment Stats: ${result.TotalActiveSubscribers} active subscribers, ${result.NewActiveSubscribersLast30Days} new in last 30 days`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Segment Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve segment statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving segment statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.refresh_segment': {
            description: 'Refresh a segment to update subscribers based on current rules',
            inputSchema: z.object({
                segmentId: z.string().min(1, 'Segment ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { segmentId } = request.params;
                    const result = await updateSegment({
                        segmentId,
                        name: '', // Will be ignored by API for refresh
                        rules: []
                    });
                    childLogger.info('Successfully refreshed segment', {
                        context: {
                            segmentId,
                            activeSubscribers: result.TotalActiveSubscribers,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Segment ${segmentId} refreshed successfully. Now has ${result.TotalActiveSubscribers} active subscribers`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Refresh Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to refresh segment', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            segmentId: request.params?.segmentId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error refreshing segment: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=segments.js.map