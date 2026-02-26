"use strict";
// src/db.ts - Mock database connection
// This is a stub for compilation. In production, this would connect to a real database.
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.pool = {
    query: async () => ({ rows: [] }),
    connect: async () => ({ release: () => { } }),
    end: async () => { }
};
