/**
 * Campaign Monitor MCP Server
 * Main MCP server implementation with tool registration
 */
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { config } from './config.js';
import { logger } from './util/logger.js';
import { getClientTools } from './cm/tools/clients.js';
import { getCampaignTools } from './cm/tools/campaigns.js';
import { getListTools } from './cm/tools/lists.js';
import { getSegmentTools } from './cm/tools/segments.js';
import { getTemplateTools } from './cm/tools/templates.js';
import { getReportTools } from './cm/tools/reports.js';
/**
 * Main Campaign Monitor MCP Server class
 */
export class CampaignMonitorMCPServer {
    server;
    isShuttingDown = false;
    constructor() {
        // Create MCP server
        this.server = new Server({
            name: config.mcpServerName,
            version: config.mcpServerVersion,
        }, {
            capabilities: {
                tools: {},
            },
        });
        // Register all tools
        this.registerTools();
        // Setup graceful shutdown
        this.setupGracefulShutdown();
    }
    /**
     * Register all MCP tools
     */
    registerTools() {
        const tools = {
            // Client discovery tools
            ...getClientTools(),
            // Campaign lifecycle tools
            ...getCampaignTools(),
            // List management tools
            ...getListTools(),
            // Segment management tools
            ...getSegmentTools(),
            // Template management tools
            ...getTemplateTools(),
            // Reporting tools
            ...getReportTools(),
        };
        // Register each tool with the server
        for (const [name, tool] of Object.entries(tools)) {
            this.server.setRequestHandler(tool.schema, tool.handler);
        }
        logger.info(`Registered ${Object.keys(tools).length} MCP tools`, {
            context: {
                toolNames: Object.keys(tools),
            },
        });
    }
    /**
     * Setup graceful shutdown handlers
     */
    setupGracefulShutdown() {
        const shutdown = async (signal) => {
            logger.info(`Received ${signal}, starting graceful shutdown`);
            this.isShuttingDown = true;
            try {
                // Close MCP server
                await this.server.close();
                logger.logShutdown();
            }
            catch (error) {
                logger.error('Error during shutdown', {
                    error: error instanceof Error ? error : new Error(String(error)),
                });
            }
            process.exit(0);
        };
        // Handle shutdown signals
        process.on('SIGINT', () => shutdown('SIGINT'));
        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGUSR2', () => shutdown('SIGUSR2'));
    }
    /**
     * Start the MCP server
     */
    async start() {
        try {
            // Log startup information
            logger.logStartup();
            logger.logAuthentication();
            // Create stdio transport
            const transport = new StdioServerTransport();
            logger.info('Starting Campaign Monitor MCP server with stdio transport');
            // Start the server
            await this.server.connect(transport);
            logger.info('Campaign Monitor MCP server started successfully');
            // Keep the process running
            this.keepAlive();
        }
        catch (error) {
            logger.error('Failed to start server', {
                error: error instanceof Error ? error : new Error(String(error)),
            });
            process.exit(1);
        }
    }
    /**
     * Keep the process alive
     */
    keepAlive() {
        // The process will stay alive as long as the stdio connection is open
        // No additional logic needed here
    }
    /**
     * Check if server is shutting down
     */
    get isServerShuttingDown() {
        return this.isShuttingDown;
    }
}
/**
 * Create and start the MCP server
 */
async function main() {
    const server = new CampaignMonitorMCPServer();
    await server.start();
}
// Start the server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
    main().catch(error => {
        console.error('Failed to start Campaign Monitor MCP server:', error);
        process.exit(1);
    });
}
// Export already handled by class declaration
//# sourceMappingURL=server.js.map