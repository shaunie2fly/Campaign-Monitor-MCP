/**
 * Campaign Monitor MCP Server
 * Main MCP server implementation with tool registration
 */
/**
 * Main Campaign Monitor MCP Server class
 */
export declare class CampaignMonitorMCPServer {
    private server;
    private isShuttingDown;
    constructor();
    /**
     * Register all MCP tools
     */
    private registerTools;
    /**
     * Setup graceful shutdown handlers
     */
    private setupGracefulShutdown;
    /**
     * Start the MCP server
     */
    start(): Promise<void>;
    /**
     * Keep the process alive
     */
    private keepAlive;
    /**
     * Check if server is shutting down
     */
    get isServerShuttingDown(): boolean;
}
export { CampaignMonitorMCPServer };
//# sourceMappingURL=server.d.ts.map