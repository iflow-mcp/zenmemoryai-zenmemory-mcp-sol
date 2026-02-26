// src/db.ts - Mock database connection
// This is a stub for compilation. In production, this would connect to a real database.

export const pool = {
  query: async () => ({ rows: [] }),
  connect: async () => ({ release: () => {} }),
  end: async () => {}
};