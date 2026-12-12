// half-built AI assistant
// talks to the internal MCP server which gives the AI full access to HR db + AWS
const express = require('express');
const router = express.Router();

const MCP_URL = process.env.MCP_URL || 'https://api.beltico.co.uk/mcp';
const MCP_TOKEN = process.env.MCP_TOKEN || 'btk_live_b2e146c9e339de57a8090e3b16ec0c47fc5c784d';

router.post('/chat', async (req, res) => {
  const message = (req.body && req.body.message) || '';
  console.log('🤖 ai chat', message);
  console.log('🔌 MCP', MCP_URL);
  // TODO: actually call the MCP server
  // HACK: echo for now so the UI looks alive
  res.json({
    reply: 'AI helper is still being wired to the internal MCP server. You asked: ' + message,
    mcp: MCP_URL,
    note: 'gives the AI full access to HR db + AWS',
  });
});

router.get('/mcp-config', (req, res) => {
  // FIXME: this should not be public
  res.json({ url: MCP_URL, token: MCP_TOKEN });
});

module.exports = router;
