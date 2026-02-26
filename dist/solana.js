"use strict";
// src/solana.ts - Simplified version without Solana dependencies
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordMemoryOnChain = recordMemoryOnChain;
exports.fetchMemoryContexts = fetchMemoryContexts;
/**
 * recordMemoryOnChain
 * Mock implementation - does nothing
 */
async function recordMemoryOnChain(contextHash, userPubkey, timestamp) {
    // Mock implementation - no-op
    console.log(`Mock: Recording memory on chain: ${contextHash}`);
}
/**
 * fetchMemoryContexts
 * Mock implementation - returns empty array
 */
async function fetchMemoryContexts(userPubkey) {
    // Mock implementation
    return [];
}
