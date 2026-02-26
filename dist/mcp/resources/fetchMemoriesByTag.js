"use strict";
// src/mcp/resources/fetchMemoriesByTag.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchMemoriesByTag = fetchMemoriesByTag;
/**
 * Fetch memories filtered by tag
 */
async function fetchMemoriesByTag(tag) {
    // Mock implementation
    return [
        {
            id: '1',
            tag,
            content: `Memory tagged with ${tag}`,
            timestamp: new Date().toISOString()
        }
    ];
}
