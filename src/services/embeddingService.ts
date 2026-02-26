// src/services/embeddingService.ts - Simplified version without external dependencies

/**
 * embedText
 * Mock implementation - generates a pseudo-random embedding vector
 */
export async function embedText(text: string): Promise<number[]> {
  // Mock implementation - return a fixed-size vector based on text hash
  const size = 384;
  const vector: number[] = [];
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
export async function storeEmbedding(memoryId: string, vector: number[]): Promise<void> {
  // Mock implementation - no-op
}

/**
 * semanticSearch
 * Mock implementation - returns empty results
 */
export async function semanticSearch(userId: string, queryVector: number[], limit: number): Promise<any[]> {
  // Mock implementation
  return [];
}