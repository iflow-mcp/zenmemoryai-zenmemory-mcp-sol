"use strict";
// src/mcp/resources/fetchMemoryEmbedding.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchMemoryEmbedding = fetchMemoryEmbedding;
/**
 * Fetch the embedding vector for a memory
 */
async function fetchMemoryEmbedding(id) {
    // Mock implementation - return a dummy embedding vector
    const embedding = Array.from({ length: 384 }, () => Math.random() - 0.5);
    return { id, embedding };
}
