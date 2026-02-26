#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/mcpServer.ts
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
// Create MCP server instance
const server = new index_js_1.Server({
    name: 'ZenMemoryMCP',
    version: '0.1.0',
}, {
    capabilities: {
        tools: {},
        resources: {},
    },
});
// Import tool modules
const validateMemory_1 = require("./mcp/tools/validateMemory");
const summarizeMemory_1 = require("./mcp/tools/summarizeMemory");
const analyzeSentiment_1 = require("./mcp/tools/analyzeSentiment");
const extractKeywords_1 = require("./mcp/tools/extractKeywords");
// Import resource modules
const fetchUserMemories_1 = require("./mcp/resources/fetchUserMemories");
const fetchMemoriesByTag_1 = require("./mcp/resources/fetchMemoriesByTag");
const fetchMemoriesByDate_1 = require("./mcp/resources/fetchMemoriesByDate");
const fetchMemoryEmbedding_1 = require("./mcp/resources/fetchMemoryEmbedding");
const fetchTopicClusters_1 = require("./mcp/resources/fetchTopicClusters");
// Register tools
server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => {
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
server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const argsObj = args || {};
    try {
        switch (name) {
            case 'validateMemory':
                const isValid = (0, validateMemory_1.validateMemory)(argsObj.content);
                return {
                    content: [{ type: 'text', text: JSON.stringify({ valid: isValid }) }]
                };
            case 'summarizeMemory':
                const summary = await (0, summarizeMemory_1.summarizeMemory)(argsObj.contents);
                return {
                    content: [{ type: 'text', text: summary }]
                };
            case 'analyzeSentiment':
                const sentiment = await (0, analyzeSentiment_1.analyzeSentiment)(argsObj.content);
                return {
                    content: [{ type: 'text', text: JSON.stringify(sentiment) }]
                };
            case 'extractKeywords':
                const keywords = (0, extractKeywords_1.extractKeywords)(argsObj.content, argsObj.topN);
                return {
                    content: [{ type: 'text', text: JSON.stringify({ keywords }) }]
                };
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        throw new Error(`Error executing tool ${name}: ${error}`);
    }
});
// Register resources
server.setRequestHandler(types_js_1.ListResourcesRequestSchema, async () => {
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
server.setRequestHandler(types_js_1.ReadResourceRequestSchema, async (request) => {
    const { uri } = request.params;
    try {
        let result;
        if (uri.startsWith('memory://user/')) {
            const userId = uri.split('/').pop();
            result = await (0, fetchUserMemories_1.fetchUserMemories)(userId);
        }
        else if (uri.startsWith('memory://tag/')) {
            const tag = uri.split('/').pop();
            result = await (0, fetchMemoriesByTag_1.fetchMemoriesByTag)(tag);
        }
        else if (uri.startsWith('memory://date/')) {
            const date = uri.split('/').pop();
            result = await (0, fetchMemoriesByDate_1.fetchMemoriesByDate)(date);
        }
        else if (uri.startsWith('memory://embedding/')) {
            const id = uri.split('/').pop();
            result = await (0, fetchMemoryEmbedding_1.fetchMemoryEmbedding)(id);
        }
        else if (uri === 'memory://clusters') {
            result = await (0, fetchTopicClusters_1.fetchTopicClusters)();
        }
        else {
            throw new Error(`Unknown resource URI: ${uri}`);
        }
        return {
            contents: [{
                    uri,
                    mimeType: 'application/json',
                    text: JSON.stringify(result, null, 2)
                }]
        };
    }
    catch (error) {
        throw new Error(`Error reading resource ${uri}: ${error}`);
    }
});
// Start stdio server
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.error('ZenMemory MCP Server running on stdio');
}
main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
});