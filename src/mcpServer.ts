// src/mcpServer.ts
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

// Create MCP server instance
const server = new Server(
  {
    name: 'ZenMemoryMCP',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// Import tool modules
import { validateMemory } from './mcp/tools/validateMemory';
import { summarizeMemory } from './mcp/tools/summarizeMemory';
import { analyzeSentiment } from './mcp/tools/analyzeSentiment';
import { extractKeywords } from './mcp/tools/extractKeywords';

// Import resource modules
import { fetchUserMemories } from './mcp/resources/fetchUserMemories';
import { fetchMemoriesByTag } from './mcp/resources/fetchMemoriesByTag';
import { fetchMemoriesByDate } from './mcp/resources/fetchMemoriesByDate';
import { fetchMemoryEmbedding } from './mcp/resources/fetchMemoryEmbedding';
import { fetchTopicClusters } from './mcp/resources/fetchTopicClusters';

// Register tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'validateMemory',
        description: 'Checks that the incoming content is non-empty and does not exceed 1000 characters',
        inputSchema: {
          type: 'object',
          properties: {
            content: {
              type: 'string',
              description: 'The memory content to validate'
            }
          },
          required: ['content']
        }
      },
      {
        name: 'summarizeMemory',
        description: 'Summarize a list of conversation blocks into a concise paragraph',
        inputSchema: {
          type: 'object',
          properties: {
            contents: {
              type: 'array',
              items: { type: 'string' },
              description: 'Array of conversation blocks to summarize'
            }
          },
          required: ['contents']
        }
      },
      {
        name: 'analyzeSentiment',
        description: 'Return sentiment score and label for a message',
        inputSchema: {
          type: 'object',
          properties: {
            content: {
              type: 'string',
              description: 'The message to analyze'
            }
          },
          required: ['content']
        }
      },
      {
        name: 'extractKeywords',
        description: 'Extract top N keywords from a text',
        inputSchema: {
          type: 'object',
          properties: {
            content: {
              type: 'string',
              description: 'The text to extract keywords from'
            },
            topN: {
              type: 'number',
              description: 'Number of keywords to extract (default: 5)',
              default: 5
            }
          },
          required: ['content']
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const argsObj = args || {};

  try {
    switch (name) {
      case 'validateMemory':
        const isValid = validateMemory(argsObj.content as string);
        return {
          content: [{ type: 'text', text: JSON.stringify({ valid: isValid }) }]
        };

      case 'summarizeMemory':
        const summary = await summarizeMemory(argsObj.contents as string[]);
        return {
          content: [{ type: 'text', text: summary }]
        };

      case 'analyzeSentiment':
        const sentiment = await analyzeSentiment(argsObj.content as string);
        return {
          content: [{ type: 'text', text: JSON.stringify(sentiment) }]
        };

      case 'extractKeywords':
        const keywords = extractKeywords(argsObj.content as string, argsObj.topN as number);
        return {
          content: [{ type: 'text', text: JSON.stringify({ keywords }) }]
        };

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    throw new Error(`Error executing tool ${name}: ${error}`);
  }
});

// Register resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: 'memory://user/{userId}',
        name: 'User Memories',
        description: 'Fetch all memories for a specific user',
        mimeType: 'application/json'
      },
      {
        uri: 'memory://tag/{tag}',
        name: 'Memories by Tag',
        description: 'Fetch memories filtered by tag',
        mimeType: 'application/json'
      },
      {
        uri: 'memory://date/{date}',
        name: 'Memories by Date',
        description: 'Fetch memories for a specific date',
        mimeType: 'application/json'
      },
      {
        uri: 'memory://embedding/{id}',
        name: 'Memory Embedding',
        description: 'Fetch the embedding vector for a memory',
        mimeType: 'application/json'
      },
      {
        uri: 'memory://clusters',
        name: 'Topic Clusters',
        description: 'Fetch topic clusters from memories',
        mimeType: 'application/json'
      }
    ]
  };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  try {
    let result;

    if (uri.startsWith('memory://user/')) {
      const userId = uri.split('/').pop();
      result = await fetchUserMemories(userId!);
    } else if (uri.startsWith('memory://tag/')) {
      const tag = uri.split('/').pop();
      result = await fetchMemoriesByTag(tag!);
    } else if (uri.startsWith('memory://date/')) {
      const date = uri.split('/').pop();
      result = await fetchMemoriesByDate(date!);
    } else if (uri.startsWith('memory://embedding/')) {
      const id = uri.split('/').pop();
      result = await fetchMemoryEmbedding(id!);
    } else if (uri === 'memory://clusters') {
      result = await fetchTopicClusters();
    } else {
      throw new Error(`Unknown resource URI: ${uri}`);
    }

    return {
      contents: [{
        uri,
        mimeType: 'application/json',
        text: JSON.stringify(result, null, 2)
      }]
    };
  } catch (error) {
    throw new Error(`Error reading resource ${uri}: ${error}`);
  }
});

// Start stdio server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('ZenMemory MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});