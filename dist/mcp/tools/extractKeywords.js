"use strict";
// src/mcp/tools/extractKeywords.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractKeywords = extractKeywords;
/**
 * Extract top N keywords from a text.
 */
function extractKeywords(content, topN = 5) {
    // Simple keyword extraction based on word frequency
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'its', 'our', 'their']);
    const words = content.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    const wordCount = new Map();
    words.forEach(word => {
        if (!stopWords.has(word)) {
            wordCount.set(word, (wordCount.get(word) || 0) + 1);
        }
    });
    const sortedWords = Array.from(wordCount.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN)
        .map(([word]) => word);
    return sortedWords;
}
