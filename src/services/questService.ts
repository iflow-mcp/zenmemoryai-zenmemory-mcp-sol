// src/services/questService.ts - Simplified version without database

export interface Quest {
  id: string;
  name: string;
  description: string;
  tag: string;
  targetCount: number;
  rewardAmount: number;
}

/**
 * getAllQuests
 * Mock implementation - returns empty array
 */
export async function getAllQuests(): Promise<Quest[]> {
  return [];
}

/**
 * getQuestById
 * Mock implementation - returns null
 */
export async function getQuestById(id: string): Promise<Quest | null> {
  return null;
}

/**
 * completeQuest
 * Mock implementation - does nothing
 */
export async function completeQuest(userId: string, questId: string): Promise<any> {
  return null;
}