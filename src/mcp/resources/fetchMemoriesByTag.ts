// src/mcp/resources/fetchMemoriesByTag.ts

/**
 * Fetch memories filtered by tag
 */
export async function fetchMemoriesByTag(tag: string): Promise<any[]> {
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