"use strict";
// src/services/embeddingService.ts - Simplified version without external dependencies
Object.defineProperty(exports, "__esModule", { value: true });
exports.embedText = embedText;
exports.storeEmbedding = storeEmbedding;
exports.semanticSearch = semanticSearch;
/**
 * embedText
 * Mock implementation - generates a pseudo-random embedding vector
 */
async function embedText(text) {
    // Mock implementation - return a fixed-size vector based on text hash
    const size = 384;
    const vector = [];
    const hash = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    for (let i = 0; i < size; i++) {
        vector.push(Math.sin(hash + i) * 0.5);
    }
    return vector;
}
/**
 * storeEmbedding
 * Mock implementation - does nothing
 */
async function storeEmbedding(memoryId, vector) {
    // Mock implementation - no-op
}
/**
 * semanticSearch
 * Mock implementation - returns empty results
 */
async function semanticSearch(userId, queryVector, limit) {
    // Mock implementation
    return [];
}
