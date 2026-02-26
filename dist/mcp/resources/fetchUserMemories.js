"use strict";
// src/mcp/resources/fetchUserMemories.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUserMemories = fetchUserMemories;
/**
 * Fetch all memories for a specific user
 */
async function fetchUserMemories(userId) {
    // Mock implementation - in real scenario, this would query a database
    return [
        {
            id: '1',
            userId,
            content: 'Example memory 1',
            timestamp: new Date().toISOString()
        },
        {
            id: '2',
            userId,
            content: 'Example memory 2',
            timestamp: new Date(Date.now() - 86400000).toISOString()
        }
    ];
}
