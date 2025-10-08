/**
 * Campaign Monitor MCP List Management Tools
 * Implements MCP tools for email list operations
 */
import { z } from 'zod';
import { createList, getListDetails, updateList, deleteList, getActiveSubscribers, getUnsubscribedSubscribers, getBouncedSubscribers, addSubscribers, unsubscribeSubscribers, validateEmailAddresses } from '../api/lists.js';
import { CreateListInputSchema, UpdateListInputSchema, AddSubscribersInputSchema, UnsubscribeSubscribersInputSchema, ValidateEmailsInputSchema } from '../../types/lists.js';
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
                            listName: result.Name,
                            clientId: validatedInput.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List "${result.Name}" created successfully with ID: ${result.ListID}`,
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
                    const result = await updateList(validatedInput);
                    childLogger.info('Successfully updated list', {
                        context: {
                            listId: validatedInput.listId,
                            listName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `List "${result.Name}" updated successfully`,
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
                addedAfter: z.string().optional(),
                addedBefore: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', addedAfter, addedBefore } = request.params;
                    const result = await getActiveSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        addedAfter,
                        addedBefore
                    });
                    childLogger.info('Successfully retrieved active subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.subscribers.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.subscribers.length} active subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Active Subscribers: ' + JSON.stringify(result.subscribers, null, 2),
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
                unsubscribedAfter: z.string().optional(),
                unsubscribedBefore: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', unsubscribedAfter, unsubscribedBefore } = request.params;
                    const result = await getUnsubscribedSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        unsubscribedAfter,
                        unsubscribedBefore
                    });
                    childLogger.info('Successfully retrieved unsubscribed subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.subscribers.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.subscribers.length} unsubscribed subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Unsubscribed Subscribers: ' + JSON.stringify(result.subscribers, null, 2),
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
                bouncedAfter: z.string().optional(),
                bouncedBefore: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', bouncedAfter, bouncedBefore } = request.params;
                    const result = await getBouncedSubscribers({
                        listId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        bouncedAfter,
                        bouncedBefore
                    });
                    childLogger.info('Successfully retrieved bounced subscribers', {
                        context: {
                            listId,
                            subscriberCount: result.subscribers.length,
                            pageNumber: result.numberOfPages > 1 ? `${page}/${result.numberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.subscribers.length} bounced subscribers for list ${listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Bounced Subscribers: ' + JSON.stringify(result.subscribers, null, 2),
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
            inputSchema: AddSubscribersInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = AddSubscribersInputSchema.parse(request.params);
                    const result = await addSubscribers(validatedInput);
                    childLogger.info('Successfully added subscribers', {
                        context: {
                            listId: validatedInput.listId,
                            subscribersAdded: validatedInput.subscribers.length,
                            totalAdded: result.TotalUniqueEmailSubmitted,
                            duplicates: result.DuplicateEmailsInSubmission,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Added ${result.TotalUniqueEmailSubmitted} subscribers to list ${validatedInput.listId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Add Result: ' + JSON.stringify(result, null, 2),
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
            inputSchema: UnsubscribeSubscribersInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = UnsubscribeSubscribersInputSchema.parse(request.params);
                    const result = await unsubscribeSubscribers(validatedInput);
                    childLogger.info('Successfully unsubscribed subscribers', {
                        context: {
                            listId: validatedInput.listId,
                            unsubscribedEmails: result.UnsubscribedEmails.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Unsubscribed ${result.UnsubscribedEmails.length} subscribers from list ${validatedInput.listId}`,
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
            inputSchema: ValidateEmailsInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ValidateEmailsInputSchema.parse(request.params);
                    const result = await validateEmailAddresses(validatedInput);
                    childLogger.info('Successfully validated email addresses', {
                        context: {
                            emailCount: validatedInput.emailAddresses.length,
                            validEmails: result.Results.filter((r) => r.Status === 'Valid').length,
                            invalidEmails: result.Results.filter((r) => r.Status === 'Invalid').length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Validated ${validatedInput.emailAddresses.length} email addresses`,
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