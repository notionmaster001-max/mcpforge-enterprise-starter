# ⚡ MCPForge Enterprise™ — Model Context Protocol (MCP) Server Starter

> **Connect AI Reasoning Engines Directly to Databases, APIs, and Tools**  
> *Pro Edition (5 Production Enterprise Tools + SSE + Stdio):* [Get MCPForge Enterprise ($47) ↗](https://notionmaster001.gumroad.com/l/zglaxs) · *Live Portal:* [notion-master-showcase-two.vercel.app](https://notion-master-showcase-two.vercel.app/product/mcpforge-enterprise)

---

## ⚡ Why Model Context Protocol (MCP)?

Model Context Protocol is the universal open standard connecting AI tools (Claude Desktop, Cursor IDE, Antigravity, Gemini CLI) to external environments securely.

---

## 🛠️ Quick Start

```bash
# Clone repository
git clone https://github.com/notionmaster001-max/mcpforge-enterprise-starter.git
cd mcpforge-enterprise-starter

# Install dependencies
npm install

# Build TypeScript
npm run build

# Start MCP Server
npm start
```

### Connect to Claude Desktop
Add to `%APPDATA%\Claude\claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "mcpforge-starter": {
      "command": "node",
      "args": ["<path-to-repo>/dist/index.js"]
    }
  }
}
```

---

## 💎 Upgrade to MCPForge Enterprise™ Pro ($47)

| Feature | Open-Source Starter | Enterprise Edition ($47) |
| :--- | :---: | :---: |
| **Transport** | Standard stdio | **Dual stdio + HTTP SSE Transports** |
| **Enterprise Tools** | 1 Sample Tool | **5 Production Tools (Safe SQL, Web Scraper, Vault, Git, API Dispatcher)** |
| **Security Guardrails** | Basic | **Strict Read-Only SQL Inspection & DROP/TRUNCATE Blocking** |
| **IDE Certified** | Claude Desktop | **Claude Desktop, Cursor, Antigravity & Custom LLM Agents** |

👉 **[Download MCPForge Enterprise Pro on Gumroad ($47) ↗](https://notionmaster001.gumroad.com/l/zglaxs)**
