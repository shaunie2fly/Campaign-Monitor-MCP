/**
 * Campaign Monitor MCP List Management Tools
 * Implements MCP tools for email list operations
 */
import { z } from 'zod';
import { createList, getListDetails, updateList, deleteList, getActiveSubscribers, getUnsubscribedSubscribers, getBouncedSubscribers, addSubscribers, unsubscribeSubscribers, validateEmailAddresses } from '../api/lists.js';
import { CreateListInputSchema, UpdateListInputSchema } from '../../types/lists.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available list management tools
 */
export function getListTools() {
    return {
        'cm.create_list': {
            description: 'Create a new email list',
            inputSchema: CreateListInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = CreateListInputSchema.parse(request.params);
                    const result = await createList(validatedInput);
                    childLogger.info('Successfully created list', {
                        context: {
                            listId: result.ListID,
                            listName: validatedInput.name,
                            clientId: validatedInput.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List "${validatedInput.name}" created successfully with ID: ${result.ListID}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,List: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to create list', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                            listName: request.params?.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error creating list: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_list': {
            description: 'Get detailed information about a specific list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId } = request.params;
                    const result = await getListDetails(listId);
                    childLogger.info('Successfully retrieved list details', {
                        context: {
                            listId,
                            listName: result.Name,
                            totalActiveSubscribers: result.TotalActiveSubscribers,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List Details for "${result.Name}" (${result.ListID}) - ${result.TotalActiveSubscribers} active subscribers`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,List Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve list details', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving list details: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_list': {
            description: 'Update an existing list',
            inputSchema: UpdateListInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = UpdateListInputSchema.parse(request.params);
                    const result = await updateList(validatedInput.listId, validatedInput);
                    childLogger.info('Successfully updated list', {
                        context: {
                            listId: validatedInput.listId,
                            listName: validatedInput.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List "${validatedInput.name}" updated successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Updated List: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update list', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating list: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.delete_list': {
            description: 'Delete a list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId } = request.params;
                    await deleteList(listId);
                    childLogger.info('Successfully deleted list', {
                        context: {
                            listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List ${listId} deleted successfully`,
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to delete list', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error deleting list: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_active_subscribers': {
            description: 'Get active subscribers from a list with optional filtering',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'name', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
                includetrackingpreference: z.boolean().optional(),
                includesmspreference: z.boolean().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date, includetrackingpreference = false, includesmspreference = false } = request.params;
                    const result = await getActiveSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        date,
                        includetrackingpreference,
                        includesmspreference
                    });
                    childLogger.info('Successfully retrieved active subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.Results.length,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results.length} active subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Active Subscribers: ' + JSON.stringify(result.Results, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve active subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving active subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_unsubscribed_subscribers': {
            description: 'Get unsubscribed subscribers from a list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'name', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
                includetrackingpreference: z.boolean().optional(),
                includesmspreference: z.boolean().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date, includetrackingpreference = false, includesmspreference = false } = request.params;
                    const result = await getUnsubscribedSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        date,
                        includetrackingpreference,
                        includesmspreference
                    });
                    childLogger.info('Successfully retrieved unsubscribed subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.Results.length,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results.length} unsubscribed subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Unsubscribed Subscribers: ' + JSON.stringify(result.Results, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve unsubscribed subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving unsubscribed subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_bounced_subscribers': {
            description: 'Get bounced subscribers from a list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'name', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
                includetrackingpreference: z.boolean().optional(),
                includesmspreference: z.boolean().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date, includetrackingpreference = false, includesmspreference = false } = request.params;
                    const result = await getBouncedSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        date,
                        includetrackingpreference,
                        includesmspreference
                    });
                    childLogger.info('Successfully retrieved bounced subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.Results.length,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results.length} bounced subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Bounced Subscribers: ' + JSON.stringify(result.Results, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve bounced subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving bounced subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.add_subscribers': {
            description: 'Add new subscribers to a list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
                Subscribers: z.array(z.object({
                    EmailAddress: z.string().email(),
                    Name: z.string().optional(),
                    MobileNumber: z.string().optional(),
                    CustomFields: z.array(z.object({
                        Key: z.string(),
                        Value: z.string(),
                        Clear: z.boolean().optional(),
                    })).optional(),
                    ConsentToTrack: z.enum(['Yes', 'No', 'Unchanged']).optional(),
                    ConsentToSendSms: z.enum(['Yes', 'No', 'Unchanged']).optional(),
                })),
                Resubscribe: z.boolean().optional().default(false),
                QueueSubscriptionBasedAutoResponders: z.boolean().optional().default(false),
                RestartSubscriptionBasedAutoresponders: z.boolean().optional().default(false),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, ...subscriberData } = request.params;
                    const result = await addSubscribers({ listId, ...subscriberData });
                    const isSuccess = result && !('Code' in result);
                    const totalAdded = isSuccess ? result.TotalUniqueEmailsSubmitted : result.ResultData.TotalUniqueEmailsSubmitted;
                    const duplicates = isSuccess ? result.DuplicateEmailsInSubmission : result.ResultData.DuplicateEmailsInSubmission;
                    childLogger.info('Processed subscriber import', {
                        context: {
                            listId,
                            subscribersAdded: subscriberData.Subscribers.length,
                            totalAdded,
                            duplicates: duplicates.length,
                            success: isSuccess,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Processed ${totalAdded} subscribers for list ${listId}${duplicates.length > 0 ? ` (${duplicates.length} duplicates found)` : ''}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Import Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to add subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                            subscriberCount: request.params?.subscribers?.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error adding subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.unsubscribe_subscribers': {
            description: 'Unsubscribe subscribers from a list',
            inputSchema: z.object({
                listId: z.string().min(1, 'List ID is required'),
                emailAddress: z.string().email(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, emailAddress } = request.params;
                    const result = await unsubscribeSubscribers({ listId, emailAddress });
                    childLogger.info('Successfully unsubscribed subscriber', {
                        context: {
                            listId,
                            emailAddress,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Successfully unsubscribed ${emailAddress} from list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Unsubscribe Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to unsubscribe subscribers', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            listId: request.params?.listId,
                            emailCount: request.params?.emailAddresses?.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error unsubscribing subscribers: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.validate_emails': {
            description: 'Validate email addresses without adding to a list',
            inputSchema: z.object({
                emailAddresses: z.array(z.string().email()),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    try {
                        const { emailAddresses } = request.params;
                        const result = await validateEmailAddresses({ emailAddresses });
                        childLogger.info('Successfully validated email addresses', {
                            context: {
                                emailCount: emailAddresses.length,
                            },
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Validated ${emailAddresses.length} email addresses`,
                                },
                                {
                                    type: 'resource',
                                    resource: {
                                        uri: 'data:text/plain;charset=utf-8,Validation Results: ' + JSON.stringify(result, null, 2),
                                        mimeType: 'text/plain',
                                    },
                                },
                            ],
                        };
                    }
                    catch (error) {
                        // Handle the case where email validation is not available
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Email validation is not available as a native Campaign Monitor API endpoint. Please use a third-party email validation service.`,
                                },
                            ],
                            isError: true,
                        };
                    }
                }
                catch (error) {
                    childLogger.error('Failed to validate email addresses', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            emailCount: request.params?.emailAddresses?.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error validating email addresses: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=lists.js.map