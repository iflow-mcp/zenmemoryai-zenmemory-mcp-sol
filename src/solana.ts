// src/solana.ts - Simplified version without Solana dependencies

/**
 * recordMemoryOnChain
 * Mock implementation - does nothing
 */
export async function recordMemoryOnChain(
  contextHash: string,
  userPubkey: string,
  timestamp: string
): Promise<void> {
  // Mock implementation - no-op
  console.log(`Mock: Recording memory on chain: ${contextHash}`);
}

/**
 * fetchMemoryContexts
 * Mock implementation - returns empty array
 */
export async function fetchMemoryContexts(userPubkey: string): Promise<any[]> {
  // Mock implementation
  return [];
}