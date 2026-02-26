"use strict";
// src/mcp/tools/validateMemory.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateMemory = validateMemory;
/**
 * validateMemory
 * Checks that the incoming content is non-empty and does not exceed 1000 characters.
 */
function validateMemory(content) {
    return content.length > 0 && content.length <= 1000;
}
