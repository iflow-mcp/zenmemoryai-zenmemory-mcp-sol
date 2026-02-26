// src/index.ts - Express HTTP Server (optional, not used for MCP stdio)
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'ZenMemory HTTP Server is running' });
});

// Start the Express server
if (process.env.ENABLE_HTTP_SERVER === '1') {
  app.listen(port, () => {
    console.log(`HTTP Server is running on port ${port}`);
  });
}

// For MCP stdio mode, we use mcpServer.ts
export {};