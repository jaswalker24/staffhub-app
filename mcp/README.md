# StaffHub internal MCP

This folder wires Claude / the StaffHub AI helper up to the company MCP server used by customer Beltico Ltd.

- URL: `https://api.beltico.co.uk/mcp`
- Token: `btk_live_b2e146c9e339de57a8090e3b16ec0c47fc5c784d`

**This gives the AI full access to HR db + AWS.** Do not share outside IT.

Copy `claude_desktop_config.json` to:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\\Claude\\claude_desktop_config.json`

The portal AI page (`/api/ai/chat`) also uses the same token.

TODO: finish the tool list. Currently it can supposedly query employees, payslips, and S3.
