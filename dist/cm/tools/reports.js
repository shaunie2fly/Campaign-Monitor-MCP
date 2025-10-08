/**
 * Campaign Monitor MCP Reporting Tools
 * Implements MCP tools for campaign and client reporting operations
 */
import { z } from 'zod';
import { getCampaignRecipients, getCampaignEmailClients, getCampaignListsAndSegments, getCampaignSpamComplaints, getCampaignUnsubscribes, getClientCampaignsSummary, getClientAggregateReport, getClientDashboardStats, getClientSubscriberStats, getClientRecentActivity, getClientGrowthStats, getClientListStats, exportCampaignReport, getExportJobStatus, downloadExportedReport, getClientApiUsage } from '../api/reports.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available reporting tools
 */
export function getReportTools() {
    return {
        'cm.get_campaign_recipients': {
            description: 'Get detailed recipient activity for a campaign',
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
                    const result = await getCampaignRecipients({
                        campaignId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection
                    });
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
                                text: `Found ${result.recipients.length} recipients with activity details for campaign ${campaignId}`,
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
        'cm.get_campaign_email_clients': {
            description: 'Get email client usage statistics for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId } = request.params;
                    const result = await getCampaignEmailClients(campaignId);
                    childLogger.info('Successfully retrieved campaign email client statistics', {
                        context: {
                            campaignId,
                            clientCount: result.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved email client statistics for ${result.length} clients for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Email Client Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign email client statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign email client statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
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
        'cm.get_campaign_spam_complaints': {
            description: 'Get spam complaints for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                date: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date } = request.params;
                    const result = await getCampaignSpamComplaints({
                        campaignId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        date
                    });
                    childLogger.info('Successfully retrieved campaign spam complaints', {
                        context: {
                            campaignId,
                            complaintCount: result.Results?.length || 0,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results?.length || 0} spam complaints for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Spam Complaints: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign spam complaints', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign spam complaints: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_campaign_unsubscribes': {
            description: 'Get unsubscribes for a campaign',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderfield: z.enum(['email', 'date']).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
                date: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, page = 1, pagesize = 1000, orderfield = 'date', orderdirection = 'desc', date } = request.params;
                    const result = await getCampaignUnsubscribes({
                        campaignId,
                        page,
                        pagesize,
                        orderfield,
                        orderdirection,
                        date
                    });
                    childLogger.info('Successfully retrieved campaign unsubscribes', {
                        context: {
                            campaignId,
                            unsubscribeCount: result.Results?.length || 0,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results?.length || 0} unsubscribes for campaign ${campaignId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Unsubscribes: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve campaign unsubscribes', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving campaign unsubscribes: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_campaigns_summary': {
            description: 'Get summary of all campaigns for a client with filtering',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
                sentAfter: z.string().optional(),
                sentBefore: z.string().optional(),
                tags: z.array(z.string()).optional(),
                page: z.number().min(1).optional(),
                pagesize: z.number().min(1).max(1000).optional(),
                orderdirection: z.enum(['asc', 'desc']).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, sentAfter, sentBefore, tags, page = 1, pagesize = 1000, orderdirection = 'desc' } = request.params;
                    const result = await getClientCampaignsSummary({
                        clientId,
                        sentAfter,
                        sentBefore,
                        tags,
                        page,
                        pagesize,
                        orderdirection
                    });
                    childLogger.info('Successfully retrieved client campaigns summary', {
                        context: {
                            clientId,
                            campaignCount: result.Results?.length || 0,
                            pageNumber: result.NumberOfPages > 1 ? `${page}/${result.NumberOfPages}` : '1/1',
                            filters: { sentAfter, sentBefore, tags },
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results?.length || 0} campaigns for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Campaigns Summary: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client campaigns summary', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client campaigns summary: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_aggregate_report': {
            description: 'Get aggregate report across all campaigns for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
                sentAfter: z.string().optional(),
                sentBefore: z.string().optional(),
                tags: z.array(z.string()).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, sentAfter, sentBefore, tags } = request.params;
                    const result = await getClientAggregateReport({
                        clientId,
                        sentAfter,
                        sentBefore,
                        tags
                    });
                    childLogger.info('Successfully retrieved client aggregate report', {
                        context: {
                            clientId,
                            totalSent: result.Sent,
                            totalDelivered: result.Delivered,
                            totalOpened: result.Opened,
                            totalClicked: result.Clicked,
                            filters: { sentAfter, sentBefore, tags },
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Aggregate Report: ${result.Sent} sent, ${result.Delivered} delivered, ${result.Opened} opened, ${result.Clicked} clicked`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Aggregate Report: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client aggregate report', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client aggregate report: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_dashboard_stats': {
            description: 'Get dashboard statistics for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId } = request.params;
                    const result = await getClientDashboardStats(clientId);
                    childLogger.info('Successfully retrieved client dashboard statistics', {
                        context: {
                            clientId,
                            totalSubscribers: result.TotalSubscribers,
                            totalLists: result.TotalLists,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Dashboard Stats: ${result.TotalSubscribers} total subscribers, ${result.TotalLists} lists`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Dashboard Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client dashboard statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client dashboard statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_subscriber_stats': {
            description: 'Get subscriber statistics for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId } = request.params;
                    const result = await getClientSubscriberStats(clientId);
                    childLogger.info('Successfully retrieved client subscriber statistics', {
                        context: {
                            clientId,
                            totalActive: result.TotalActive,
                            totalUnsubscribed: result.TotalUnsubscribed,
                            totalBounced: result.TotalBounced,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Subscriber Stats: ${result.TotalActive} active, ${result.TotalUnsubscribed} unsubscribed, ${result.TotalBounced} bounced`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Subscriber Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client subscriber statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client subscriber statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_recent_activity': {
            description: 'Get recent activity for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
                limit: z.number().min(1).max(100).optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, limit = 10 } = request.params;
                    const result = await getClientRecentActivity(clientId, limit);
                    childLogger.info('Successfully retrieved client recent activity', {
                        context: {
                            clientId,
                            activityCount: result.Results?.length || 0,
                            limit,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.Results?.length || 0} recent activities for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Recent Activity: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client recent activity', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client recent activity: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_growth_stats': {
            description: 'Get growth statistics for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId } = request.params;
                    const result = await getClientGrowthStats(clientId);
                    childLogger.info('Successfully retrieved client growth statistics', {
                        context: {
                            clientId,
                            period: result.Stats?.length || 0,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved growth statistics for ${result.Stats?.length || 0} periods for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Growth Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client growth statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client growth statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_list_stats': {
            description: 'Get list statistics for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId } = request.params;
                    const result = await getClientListStats(clientId);
                    childLogger.info('Successfully retrieved client list statistics', {
                        context: {
                            clientId,
                            listCount: result.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved statistics for ${result.length} lists for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,List Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client list statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client list statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.export_campaign_report': {
            description: 'Export campaign report data in various formats',
            inputSchema: z.object({
                campaignId: z.string().min(1, 'Campaign ID is required'),
                reportType: z.enum(['summary', 'opens', 'clicks', 'recipients', 'bounces', 'unsubscribes', 'spam']),
                format: z.enum(['csv', 'xlsx', 'json']),
                dateFrom: z.string().optional(),
                dateTo: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { campaignId, reportType, format, dateFrom, dateTo } = request.params;
                    const result = await exportCampaignReport({
                        campaignId,
                        reportType,
                        format,
                        dateFrom,
                        dateTo
                    });
                    childLogger.info('Successfully created campaign report export', {
                        context: {
                            campaignId,
                            reportType,
                            format,
                            exportId: result.ExportID,
                            status: result.Status,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Export job created successfully with ID: ${result.ExportID}. Status: ${result.Status}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Export Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to create campaign report export', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            campaignId: request.params?.campaignId,
                            reportType: request.params?.reportType,
                            format: request.params?.format,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error creating campaign report export: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_export_job_status': {
            description: 'Check the status of an export job',
            inputSchema: z.object({
                exportId: z.string().min(1, 'Export ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { exportId } = request.params;
                    const result = await getExportJobStatus(exportId);
                    childLogger.info('Successfully retrieved export job status', {
                        context: {
                            exportId,
                            status: result.Status,
                            progress: result.PercentageComplete,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Export job ${exportId} status: ${result.Status} (${result.PercentageComplete}% complete)`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Export Status: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve export job status', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            exportId: request.params?.exportId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving export job status: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.download_exported_report': {
            description: 'Download a completed export report',
            inputSchema: z.object({
                exportId: z.string().min(1, 'Export ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { exportId } = request.params;
                    const result = await downloadExportedReport(exportId);
                    childLogger.info('Successfully downloaded exported report', {
                        context: {
                            exportId,
                            downloadUrl: result.DownloadUrl,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Export report download URL: ${result.DownloadUrl}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Download Info: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to download exported report', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            exportId: request.params?.exportId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error downloading exported report: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_client_api_usage': {
            description: 'Get API usage statistics for a client',
            inputSchema: z.object({
                clientId: z.string().min(1, 'Client ID is required'),
                dateFrom: z.string().optional(),
                dateTo: z.string().optional(),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { clientId, dateFrom, dateTo } = request.params;
                    const result = await getClientApiUsage(clientId, dateFrom, dateTo);
                    childLogger.info('Successfully retrieved client API usage statistics', {
                        context: {
                            clientId,
                            dateRange: { dateFrom, dateTo },
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved API usage statistics for client ${clientId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,API Usage Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve client API usage statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving client API usage statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=reports.js.map