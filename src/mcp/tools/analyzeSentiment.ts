// src/mcp/tools/analyzeSentiment.ts

/**
 * Return sentiment score and label for a message.
 * Simple keyword-based sentiment analysis
 */
export async function analyzeSentiment(content: string): Promise<{
  score: number;
  label: 'positive' | 'neutral' | 'negative';
}> {
  const positiveWords = ['good', 'great', 'happy', 'love', 'excellent', 'amazing', 'wonderful', 'best'];
  const negativeWords = ['bad', 'sad', 'hate', 'terrible', 'awful', 'worst', 'poor', 'angry'];

  const lowerContent = content.toLowerCase();
  let score = 0;

  positiveWords.forEach(word => {
    if (lowerContent.includes(word)) score += 1;
  });

  negativeWords.forEach(word => {
    if (lowerContent.includes(word)) score -= 1;
  });

  // Normalize score to -1 to 1 range
  const normalizedScore = Math.max(-1, Math.min(1, score / 2));

  let label: 'positive' | 'neutral' | 'negative';
  if (normalizedScore > 0.3) {
    label = 'positive';
  } else if (normalizedScore < -0.3) {
    label = 'negative';
  } else {
    label = 'neutral';
  }

  return { score: normalizedScore, label };
}