"use strict";
// src/services/questService.ts - Simplified version without database
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllQuests = getAllQuests;
exports.getQuestById = getQuestById;
exports.completeQuest = completeQuest;
/**
 * getAllQuests
 * Mock implementation - returns empty array
 */
async function getAllQuests() {
    return [];
}
/**
 * getQuestById
 * Mock implementation - returns null
 */
async function getQuestById(id) {
    return null;
}
/**
 * completeQuest
 * Mock implementation - does nothing
 */
async function completeQuest(userId, questId) {
    return null;
}
