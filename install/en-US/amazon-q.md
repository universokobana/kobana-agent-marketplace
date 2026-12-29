# Kobana on Amazon Q Developer

**🇺🇸 English** · [🇧🇷 Português](../pt-BR/amazon-q.md) · [🇪🇸 Español](../es/amazon-q.md)

Add the Kobana MCP servers to Amazon Q Developer (CLI and IDE plugins).

**Auth:** OAuth or personal token.

## Steps

Edit `~/.aws/amazonq/mcp.json` (global) or `.amazonq/mcp.json` (workspace):

```json
{
  "mcpServers": {
    "kobana-banking": {
      "type": "http",
      "url": "https://mcp.banking.kobana.com.br"
    },
    "kobana-finance": {
      "type": "http",
      "url": "https://mcp.finance.kobana.com.br"
    }
  }
}
```

In the IDE, you can also use the **Configure MCP servers** (tools) icon in the Q chat panel → **+** → transport **HTTP**.

With a personal token, add `"headers": { "Authorization": "Bearer <token>" }`.

Amazon Q Developer CLI is evolving into Kiro CLI. If you use Kiro, see [kiro](kiro.md).

## Servers

| Product | Suggested name | URL |
|---|---|---|
| Banking Gateway | `kobana-banking` | `https://mcp.banking.kobana.com.br` |
| Banking Gateway (sandbox) | `kobana-banking-sandbox` | `https://mcp.banking.sandbox.kobana.com.br` |
| Automatic Billing | `kobana-billing` | `https://mcp.billing.kobana.com.br` |
| Smart Finance | `kobana-finance` | `https://mcp.finance.kobana.com.br` |
| Dunning | `kobana-dunning` | `https://mcp.dunning.kobana.com.br` |
| Magic Dashboard | `kobana-dashboards` | `https://mcp.dashboards.kobana.com.br` |
| Autonomous Inbox | `kobana-inbox` | `https://mcp.inbox.kobana.com.br` |
| Kadu | `kadu` | `https://mcp.kadu.ia.br` |

## Next steps

- Try: "List my overdue boletos", "Which accounts payable are due this week?", "Which subscriptions are active?"
- Seeing fewer tools than expected? That is the token scope or your dashboard permissions, not an error. Authorize again with more resources, or ask your account admin for the missing permission.
- Revoke access anytime in **Kobana Account → Tokens and Access → Authorized Applications**.
- All clients: [install index](README.md) · Developer guide: https://www.kobana.com.br/en/developers/mcp
