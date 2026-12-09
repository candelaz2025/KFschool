import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { initDatabase } from './db.ts';
import { createKfMcpServer } from './mcp.ts';

async function main() {
  initDatabase();
  const server = createKfMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('[KF Bangkok MCP] Stdio MCP server ready.');
}

main().catch((err) => {
  console.error('[KF Bangkok MCP] Fatal error:', err);
  process.exit(1);
});
