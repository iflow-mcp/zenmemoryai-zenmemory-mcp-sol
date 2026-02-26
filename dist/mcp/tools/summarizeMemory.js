"use strict";
// src/mcp/tools/summarizeMemory.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.summarizeMemory = summarizeMemory;
/**
 * Summarize a list of conversation blocks into a concise paragraph.
 */
async function summarizeMemory(contents) {
    // Simple summary implementation - concatenate key points
    const totalLength = contents.join('').length;
    if (totalLength < 200) {
        return contents.join(' ');
    }
    // For longer content, return first paragraph of first item + last paragraph of last item
    return `${contents[0].substring(0, 100)}... [${contents.length - 2} more items] ...${contents[contents.length - 1].substring(Math.max(0, contents[contents.length - 1].length - 100))}`;
}
