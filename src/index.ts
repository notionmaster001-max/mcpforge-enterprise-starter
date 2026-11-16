#!/usr/bin/env node

/**
 * MCPForge Enterprise™ — Production Model Context Protocol Server
 * Compatible with Claude Desktop, Cursor, Antigravity, and Gemini CLI
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Import Enterprise Tool Handlers
import { handleDbQuery, dbQueryToolDef } from "./tools/db-query.js";
import { handleWebScraper, webScraperToolDef } from "./tools/web-scraper.js";
import { handleKnowledgeVault, knowledgeVaultToolDef } from "./tools/knowledge-vault.js";
import { handleGitAutomation, gitAutomationToolDef } from "./tools/git-automation.js";
import { handleApiDispatcher, apiDispatcherToolDef } from "./tools/api-dispatcher.js";

// Initialize Server Instance
const server = new Server(
  {
    name: "mcpforge-enterprise",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
      prompts: {},
    },
  }
);

// 1. Tool Listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      dbQueryToolDef,
      webScraperToolDef,
      knowledgeVaultToolDef,
      gitAutomationToolDef,
      apiDispatcherToolDef,
    ],
  };
});

// 2. Tool Execution Router
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "db_query":
        return await handleDbQuery(args || {});
      case "web_scraper":
        return await handleWebScraper(args || {});
      case "knowledge_vault":
        return await handleKnowledgeVault(args || {});
      case "git_automation":
        return await handleGitAutomation(args || {});
      case "api_dispatcher":
        return await handleApiDispatcher(args || {});
      default:
        throw new Error(`Unknown tool requested: ${name}`);
    }
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `[MCPForge Error in ${name}]: ${errorMsg}`,
        },
      ],
      isError: true,
    };
  }
});

// 3. Resources Listing & Handlers
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: "system://specs",
        name: "MCPForge Host System Status",
        mimeType: "application/json",
        description: "Live CPU, memory, uptime, and active tool capabilities",
      },
      {
        uri: "knowledge://catalog",
        name: "Enterprise Knowledge Index",
        mimeType: "text/plain",
        description: "Index of available developer documentation and operational playbooks",
      },
    ],
  };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  if (uri === "system://specs") {
    const memory = process.memoryUsage();
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              status: "HEALTHY",
              server: "MCPForge Enterprise v1.0.0",
              nodeVersion: process.version,
              uptimeSeconds: Math.round(process.uptime()),
              memoryHeapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
              toolsActive: 5,
              transports: ["stdio", "sse"],
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (uri === "knowledge://catalog") {
    return {
      contents: [
        {
          uri,
          mimeType: "text/plain",
          text: "MCPForge Knowledge Catalog:\\n1. ARCHITECTURE.md - Core system layout\\n2. TOOLS.md - Specifications for all 5 enterprise tools\\n3. CONFIG.md - Stdio and SSE configurations",
        },
      ],
    };
  }

  throw new Error(`Resource not found: ${uri}`);
});

// 4. Prompts Listing & Handlers
server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return {
    prompts: [
      {
        name: "architect_review",
        description: "Conduct an enterprise software architecture review on a target file or system",
        arguments: [
          {
            name: "focusArea",
            description: "The primary architectural domain (e.g., Security, Database, Scaling)",
            required: false,
          },
        ],
      },
      {
        name: "sql_optimizer",
        description: "Analyze SQL queries for optimal indexing, explain plans, and query performance",
        arguments: [
          {
            name: "query",
            description: "Raw SQL query to optimize",
            required: true,
          },
        ],
      },
    ],
  };
});

server.setRequestHandler(GetPromptRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "architect_review") {
    const focus = args?.focusArea || "General Architecture & Reliability";
    return {
      description: `Senior Staff Architecture Review (${focus})`,
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `You are a Principal Software Architect. Perform a rigorous, battle-hardened architectural evaluation of the provided code or system. Focus primarily on: ${focus}. Check for single points of failure, rate limit vulnerabilities, and maintainability bottlenecks.`,
          },
        },
      ],
    };
  }

  if (name === "sql_optimizer") {
    const query = args?.query || "SELECT * FROM users";
    return {
      description: "SQL Query Optimization Analysis",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Analyze this SQL query for performance bottlenecks:
\`\`\`sql
${query}
\`\`\`
Provide optimal composite indexes, EXPLAIN plan interpretation, and refactored syntax.`,
          },
        },
      ],
    };
  }

  throw new Error(`Prompt not found: ${name}`);
});

// Start Stdio Transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCPForge Enterprise Server running on stdio transport.");
}

main().catch((err) => {
  console.error("Fatal error starting MCPForge Enterprise Server:", err);
  process.exit(1);
});
