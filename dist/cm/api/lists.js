/**
 * Campaign Monitor list API integration
 * Handles all list-related API operations
 */
import { campaignMonitorClient } from '../client.js';
import { CreateListInputSchema, CreateListOutputSchema, ListDetailsOutputSchema, ListStatsSchema, ListCustomFieldsOutputSchema, ListSubscribersInputSchema, PagedSubscribersResponseSchema, ImportSubscribersRequestSchema, ImportSubscribersSuccessSchema, ImportSubscribersFailureSchema, UnsubscribeSubscribersInputSchema } from '../../types/lists.js';
/**
 * Create a new list
 */
export async function createList(input) {
    // Validate input
    const validatedInput = CreateListInputSchema.parse(input);
    // Prepare API request data
    const requestData = {
        Title: validatedInput.name,
        UnsubscribeSetting: validatedInput.unsubscribeSetting,
        ConfirmationSuccessPage: validatedInput.confirmationSuccessPage,
    };
    const response = await campaignMonitorClient.post(`/lists/${validatedInput.clientId}.json`, requestData);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return CreateListOutputSchema.parse(data);
}
/**
 * Get detailed information about a list
 */
export async function getListDetails(listId) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const response = await campaignMonitorClient.get(`/lists/${listId}.json`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return ListDetailsOutputSchema.parse(data);
}
/**
 * Get list statistics
 */
export async function getListStats(listId) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const response = await campaignMonitorClient.get(`/lists/${listId}/stats.json`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return ListStatsSchema.parse(data);
}
/**
 * Get custom fields for a list
 */
export async function getListCustomFields(listId) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const response = await campaignMonitorClient.get(`/lists/${listId}/customfields.json`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return ListCustomFieldsOutputSchema.parse(data);
}
/**
 * Create a custom field for a list
 */
export async function createCustomField(listId, input) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const { name, dataType, fieldOptions, visibleInPreferenceCenter = true } = input;
    const requestData = {
        Title: name,
        DataType: dataType,
        Options: fieldOptions || [],
        VisibleInPreferenceCenter: visibleInPreferenceCenter,
    };
    const response = await campaignMonitorClient.post(`/lists/${listId}/customfields.json`, requestData);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Update a custom field for a list
 */
export async function updateCustomField(listId, fieldId, input) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    if (!fieldId || typeof fieldId !== 'string') {
        throw new Error('Field ID is required and must be a string');
    }
    const requestData = {
        Title: input.name,
        Options: input.fieldOptions,
        VisibleInPreferenceCenter: input.visibleInPreferenceCenter,
    };
    const response = await campaignMonitorClient.put(`/lists/${listId}/customfields/${fieldId}.json`, requestData);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Delete a custom field from a list
 */
export async function deleteCustomField(listId, fieldId) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    if (!fieldId || typeof fieldId !== 'string') {
        throw new Error('Field ID is required and must be a string');
    }
    const response = await campaignMonitorClient.delete(`/lists/${listId}/customfields/${fieldId}.json`);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Get active subscribers for a list
 */
export async function getActiveSubscribers(input) {
    // Validate input
    const validatedInput = ListSubscribersInputSchema.parse(input);
    // Prepare query parameters
    const queryParams = {
        page: validatedInput.page,
        pagesize: validatedInput.pagesize,
        orderfield: validatedInput.orderfield,
        orderdirection: validatedInput.orderdirection,
        date: validatedInput.date,
        includetrackingpreference: validatedInput.includetrackingpreference,
        includesmspreference: validatedInput.includesmspreference,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${validatedInput.listId}/active.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return PagedSubscribersResponseSchema.parse(data);
}
/**
 * Get unsubscribed subscribers for a list
 */
export async function getUnsubscribedSubscribers(input) {
    // Validate input
    const validatedInput = ListSubscribersInputSchema.parse(input);
    // Prepare query parameters
    const queryParams = {
        page: validatedInput.page,
        pagesize: validatedInput.pagesize,
        orderfield: validatedInput.orderfield,
        orderdirection: validatedInput.orderdirection,
        date: validatedInput.date,
        includetrackingpreference: validatedInput.includetrackingpreference,
        includesmspreference: validatedInput.includesmspreference,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${validatedInput.listId}/unsubscribed.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return PagedSubscribersResponseSchema.parse(data);
}
/**
 * Get bounced subscribers for a list
 */
export async function getBouncedSubscribers(input) {
    // Validate input
    const validatedInput = ListSubscribersInputSchema.parse(input);
    // Prepare query parameters
    const queryParams = {
        page: validatedInput.page,
        pagesize: validatedInput.pagesize,
        orderfield: validatedInput.orderfield,
        orderdirection: validatedInput.orderdirection,
        date: validatedInput.date,
        includetrackingpreference: validatedInput.includetrackingpreference,
        includesmspreference: validatedInput.includesmspreference,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${validatedInput.listId}/bounced.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response
    return PagedSubscribersResponseSchema.parse(data);
}
/**
 * Add subscribers to a list (bulk import)
 */
export async function addSubscribers(input) {
    // Extract listId and validate the rest
    const { listId, ...requestData } = input;
    // Validate the request data (excluding listId)
    const validatedRequestData = ImportSubscribersRequestSchema.parse(requestData);
    const response = await campaignMonitorClient.post(`/subscribers/${listId}/import.json`, validatedRequestData);
    const data = campaignMonitorClient.handleResponse(response);
    // Parse and validate response based on status code
    if (response.status === 201) {
        return ImportSubscribersSuccessSchema.parse(data);
    }
    else {
        // For partial failures (400), the response structure is different
        return ImportSubscribersFailureSchema.parse(data);
    }
}
/**
 * Unsubscribe a single subscriber from a list
 */
export async function unsubscribeSubscribers(input) {
    // Validate input
    const validatedInput = UnsubscribeSubscribersInputSchema.parse(input);
    const requestData = {
        EmailAddress: validatedInput.emailAddress,
    };
    const response = await campaignMonitorClient.post(`/subscribers/${validatedInput.listId}/unsubscribe.json`, requestData);
    // This endpoint returns 200 OK with no body on success
    return { success: true };
}
/**
 * Validate email addresses (placeholder - no native endpoint)
 * Note: This is not a native Campaign Monitor API endpoint
 * This would need to be implemented with a third-party service
 */
export async function validateEmailAddresses(input) {
    throw new Error('Email validation is not available as a native Campaign Monitor API endpoint. Please use a third-party email validation service.');
}
// Legacy function for backward compatibility
export async function getListSubscribers(input) {
    // Map legacy parameters to new function
    return getActiveSubscribers({
        listId: input.listId,
        page: input.page,
        pagesize: input.pagesize,
        orderfield: input.orderfield,
        orderdirection: input.orderdirection,
        date: input.addedSince, // Map addedSince to date parameter
    });
}
/**
 * Get unsubscribed subscribers for a list
 */
export async function getListUnsubscribed(input) {
    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = input;
    const queryParams = {
        page,
        pagesize,
        orderfield,
        orderdirection,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${listId}/unsubscribed.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Get bounced subscribers for a list
 */
export async function getListBounced(input) {
    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = input;
    const queryParams = {
        page,
        pagesize,
        orderfield,
        orderdirection,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${listId}/bounced.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Get deleted subscribers for a list
 */
export async function getListDeleted(input) {
    const { listId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc' } = input;
    const queryParams = {
        page,
        pagesize,
        orderfield,
        orderdirection,
    };
    const queryString = campaignMonitorClient.buildQueryString(queryParams);
    const response = await campaignMonitorClient.get(`/lists/${listId}/deleted.json${queryString}`);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Delete a list
 */
export async function deleteList(listId) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const response = await campaignMonitorClient.delete(`/lists/${listId}.json`);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Update list details
 */
export async function updateList(listId, input) {
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    const requestData = {
        Title: input.name,
        UnsubscribeSetting: input.unsubscribeSetting,
        ConfirmationSuccessPage: input.confirmationSuccessPage,
    };
    const response = await campaignMonitorClient.put(`/lists/${listId}.json`, requestData);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
/**
 * Import subscribers to a list
 */
export async function importSubscribers(input) {
    const { listId, subscribers, resubscribe = false, queueSubscriptionBasedAutoresponders = true, restartSubscriptionBasedAutoresponders = false } = input;
    if (!listId || typeof listId !== 'string') {
        throw new Error('List ID is required and must be a string');
    }
    if (!Array.isArray(subscribers) || subscribers.length === 0) {
        throw new Error('Subscribers must be a non-empty array');
    }
    const requestData = {
        Resubscribe: resubscribe,
        QueueSubscriptionBasedAutoresponders: queueSubscriptionBasedAutoresponders,
        RestartSubscriptionBasedAutoresponders: restartSubscriptionBasedAutoresponders,
        Subscribers: subscribers.map(sub => ({
            EmailAddress: sub.emailAddress,
            Name: sub.name || '',
            CustomFields: sub.customFields || {},
        })),
    };
    const response = await campaignMonitorClient.post(`/lists/${listId}/import.json`, requestData);
    const data = campaignMonitorClient.handleResponse(response);
    return data;
}
//# sourceMappingURL=lists.js.map