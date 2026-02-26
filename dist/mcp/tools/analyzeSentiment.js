"use strict";
// src/mcp/tools/analyzeSentiment.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeSentiment = analyzeSentiment;
/**
 * Return sentiment score and label for a message.
 * Simple keyword-based sentiment analysis
 */
async function analyzeSentiment(content) {
    const positiveWords = ['good', 'great', 'happy', 'love', 'excellent', 'amazing', 'wonderful', 'best'];
    const negativeWords = ['bad', 'sad', 'hate', 'terrible', 'awful', 'worst', 'poor', 'angry'];
    const lowerContent = content.toLowerCase();
    let score = 0;
    positiveWords.forEach(word => {
        if (lowerContent.includes(word))
            score += 1;
    });
    negativeWords.forEach(word => {
        if (lowerContent.includes(word))
            score -= 1;
    });
    // Normalize score to -1 to 1 range
    const normalizedScore = Math.max(-1, Math.min(1, score / 2));
    let label;
    if (normalizedScore > 0.3) {
        label = 'positive';
    }
    else if (normalizedScore < -0.3) {
        label = 'negative';
    }
    else {
        label = 'neutral';
    }
    return { score: normalizedScore, label };
}
