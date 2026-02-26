// src/mcp/resources/fetchMemoryEmbedding.ts

/**
 * Fetch the embedding vector for a memory
 */
export async function fetchMemoryEmbedding(id: string): Promise<{ id: string; embedding: number[] }> {
  // Mock implementation - return a dummy embedding vector
  const embedding = Array.from({ length: 384 }, () => Math.random() - 0.5);
  return { id, embedding };
}