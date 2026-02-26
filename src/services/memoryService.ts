// src/services/memoryService.ts - Simplified version without database
import { MemoryBlock } from "../types";

export async function fetchUserMemories(userId: string): Promise<MemoryBlock[]> {
  // Mock implementation - in production, this would query a database
  return [
    {
      id: '1',
      userId,
      content: 'Example memory 1',
      timestamp: new Date().toISOString()
    }
  ];
}

export async function createMemory(
  userId: string,
  content: string,
  emotion?: string,
  tags?: string[]
): Promise<MemoryBlock> {
  // Mock implementation
  return {
    id: Math.random().toString(36).substring(7),
    userId,
    content,
    emotion,
    tags,
    timestamp: new Date().toISOString()
  };
}

export async function fetchMemoryById(id: string): Promise<MemoryBlock | null> {
  // Mock implementation
  return {
    id,
    userId: 'mock-user',
    content: 'Mock memory content',
    timestamp: new Date().toISOString()
  };
}