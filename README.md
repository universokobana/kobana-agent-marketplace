<p align="center">
  <a href="https://www.kobana.com.br/en">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/kobana-logo-dark.png">
      <img src="assets/brand/kobana-logo-light.png" alt="Kobana" width="320">
    </picture>
  </a>
</p>

# Kobana Agent Marketplace

**🇺🇸 English** · [🇧🇷 Português](README.pt-BR.md) · [🇪🇸 Español](README.es.md)

The official [Kobana](https://www.kobana.com.br/en) plugins for AI agents. Connect Claude, ChatGPT, Codex, Cursor, Gemini, Copilot and any other MCP client to your Kobana account, then operate your financial back-office by conversation: check charges, reconcile accounts and make payments, always with your own permissions.

> We take care of your processes, while you take care of your purpose.

- **One plugin per product, every client.** Install only the products you use. The same skills and MCP configuration are packaged for Claude Code, OpenAI Codex, Cursor, VS Code / GitHub Copilot (Agent Plugins 1.0), Gemini CLI and the official MCP Registry.
- **Nothing to install on your side.** Every Kobana product runs a remote MCP server. You paste a URL, sign in to Kobana and authorize.
- **Your permissions, not more.** OAuth 2.1, scopes per resource and the dashboard permissions of whoever authorized, re-checked on every call.

> **Brazilian terms.** Kobana runs on Brazil's financial system, so we keep a few local terms: **boleto** (bank payment slip payable at banks, lottery outlets or apps), **Pix** (instant payments from the Central Bank of Brazil), **bolepix** (boleto with a Pix code), **TED** (bank transfer), **NFS-e** (electronic service invoice) and **CPF/CNPJ** (tax IDs for people and companies).

## Contents

- [Kobana products](#kobana-products)
- [MCP servers](#mcp-servers)
- [Install](#install)
- [Plugins](#plugins)
- [Links](#links)
- [Security by design](#security-by-design)
- [Repository layout](#repository-layout)
- [Development](#development)
- [Contributing, support and license](#contributing-support-and-license)

## Kobana products

Kobana is a financial platform with native AI. Eight products in three layers, from banking infrastructure to artificial intelligence, work together to automate financial operations end to end. Seven of them have an MCP server, and each one has its own plugin in this marketplace.

### Infrastructure platform

#### Banking Gateway

**Unified banking operations. One API, 40+ banks.** Connect your company to the Brazilian banking system through a single API. Issue boletos, receive Pix, make TED transfers, manage bank accounts and balances, all without changing banks.

- Receivables: Pix, boleto, bolepix and payment links
- Payments: boletos, Pix and taxes, in batches or scheduled
- Transfers: Pix, TED and between accounts
- Bank accounts, balances, statements, reconciliation and DDA

[Learn more](https://www.kobana.com.br/en/products/banking-gateway)

### Management systems

#### Automatic Billing

**Flexible recurring billing, built for Brazilian companies.** A recurring billing platform for SaaS and services: subscriptions, invoices, customer management, a portal with your brand, NFS-e and dunning, all integrated. Automate the whole billing cycle.

- Subscriptions with trial, proration, upgrade and downgrade
- Automatic invoices with PDF, email and NFS-e
- Card, boleto, Pix and bank transfer payments
- MRR, ARR, churn and cohort reports

[Learn more](https://www.kobana.com.br/en/products/automatic-billing)

#### Smart Finance

**Financial back-office for Brazil.** Accounts payable, accounts receivable, bank reconciliation and multi-company workspaces in one platform, with real-time balances and automatic classification rules.

- Accounts payable and receivable: single, installments or recurring
- Automatic bank reconciliation by value and date, OFX/QIF import
- Parent company and subsidiaries in one workspace, with a consolidated view
- Cash flow, inflows and outflows, category ranking and projections

[Learn more](https://www.kobana.com.br/en/products/smart-finance)

#### Dunning

**Automated collections from due date to payment.** Track every charge from due date to payment. Contact at the right time, through the right channel, with the payment method in the message. Paid? The workflow stops instantly. Disputed? It pauses and logs it.

- Multichannel workflow by email, SMS and WhatsApp
- Agreements and debtor portal
- Compliance and audit trail

[Learn more](https://www.kobana.com.br/en/products/dunning)

#### Magic Dashboard

**Your customer portal, powered by the data already in your systems.** Connect your ERP, API or database, build pages by dragging blocks or asking the AI, and publish with your brand on your own domain. Each customer signs in and sees only what belongs to them.

- 40+ ready-made connectors
- AI-assisted visual builder
- Custom domain and SSO

[Learn more](https://www.kobana.com.br/en/products/magic-dashboard)

#### Autonomous Inbox

**Inboxes with AI agents that read and process e-mails.** Each inbox receives e-mails, and agents read them, extract what matters and act, with every run logged.

- Inboxes and e-mails
- AI agents and their runs and usage
- Webhooks and the event log

[Learn more](https://docs.inbox.kobana.com.br/en)

### Artificial intelligence

- **[Kia](https://www.kobana.com.br/en/ai/kia)**: the integrated environment for finance. Reads the files you already use, analyzes them and runs banking operations, always with your approval.
- **[Kadu](https://www.kobana.com.br/en/ia/kadu)**: the AI agent that takes over the operational work in finance (charges, payments and reconciliation), with your approval.

## MCP servers

Each product has its own remote MCP server: Streamable HTTP, stateless, OAuth 2.1 with PKCE (no client secret). The URL is the host root, with no path.

| Product | Server name | Production URL | Tools | Docs |
|---|---|---|---|---|
| Banking Gateway | `kobana-banking` | `https://mcp.banking.kobana.com.br` | 289 | [docs](https://docs.banking.kobana.com.br/en/mcp/overview/introduction) |
| Banking Gateway (sandbox) | `kobana-banking-sandbox` | `https://mcp.banking.sandbox.kobana.com.br` | 289 | [docs](https://docs.banking.kobana.com.br/en/mcp/overview/introduction) |
| Automatic Billing | `kobana-billing` | `https://mcp.billing.kobana.com.br` | 293 | [docs](https://docs.billing.kobana.com.br/en/mcp/overview/introduction) |
| Smart Finance | `kobana-finance` | `https://mcp.finance.kobana.com.br` | 96 | [docs](https://docs.finance.kobana.com.br/en/mcp/overview/introduction) |
| Dunning | `kobana-dunning` | `https://mcp.dunning.kobana.com.br` | 119 | [docs](https://docs.dunning.kobana.com.br/en/mcp/overview/introduction) |
| Magic Dashboard | `kobana-dashboards` | `https://mcp.dashboards.kobana.com.br` | 220 | [docs](https://docs.dashboards.kobana.com.br/en/mcp/overview/introduction) |
| Autonomous Inbox | `kobana-inbox` | `https://mcp.inbox.kobana.com.br` | 53 | [docs](https://docs.inbox.kobana.com.br/en/mcp/overview/introduction) |
| Kadu | `kadu` | `https://mcp.kadu.ia.br` | 125 | [docs](https://docs.kadu.ia.br/en/mcp/overview/introduction) |

Only Banking Gateway has a sandbox, with its own accounts and tokens, separate from production. On Autonomous Inbox, if your account has more than one workspace, choose it on the connection with the `X-Workspace-Id` header. On Kadu, you choose the organization when you authorize. The number of tools you see depends on the scopes you grant and on your permissions.

### Not a customer yet?

`https://mcp.kobana.com.br` is a **public MCP server**, with no sign-in, to get to know Kobana: products, prices, documentation, opening an account and subscribing. It is the `kobana-start` plugin. It cannot reach an existing account.

### Documentation servers

Every product and the Kobana CLI also publish a **public documentation MCP server**: Streamable HTTP, read-only, no sign-in and no access to any account, with the tools `list_pages`, `search_docs` and `get_page`, plus `search_openapi` and `get_operation` for the products with a REST API. The URL ends in `/mcp`. They all live in the `kobana-docs` plugin.

| Documentation of | Server name | URL |
|---|---|---|
| Banking Gateway | `kobana-docs-banking` | `https://docs.banking.kobana.com.br/mcp` |
| Automatic Billing | `kobana-docs-billing` | `https://docs.billing.kobana.com.br/mcp` |
| Smart Finance | `kobana-docs-finance` | `https://docs.finance.kobana.com.br/mcp` |
| Dunning | `kobana-docs-dunning` | `https://docs.dunning.kobana.com.br/mcp` |
| Magic Dashboard | `kobana-docs-dashboards` | `https://docs.dashboards.kobana.com.br/mcp` |
| Autonomous Inbox | `kobana-docs-inbox` | `https://docs.inbox.kobana.com.br/mcp` |
| Hub (Risco Sacado) | `kobana-docs-hub` | `https://docs.hub.kobana.com.br/mcp` |
| Kadu | `kobana-docs-kadu` | `https://docs.kadu.ia.br/mcp` |
| Kobana CLI | `kobana-docs-cli` | `https://cli.kobana.com.br/mcp` |

## Install

### Claude Code

Add the marketplace once, then install the plugin of each product you use:

```bash
/plugin marketplace add universokobana/kobana-agent-marketplace

/plugin install kobana-banking@kobana-agent-marketplace
/plugin install kobana-billing@kobana-agent-marketplace
/plugin install kobana-finance@kobana-agent-marketplace
/plugin install kobana-dunning@kobana-agent-marketplace
/plugin install kobana-dashboards@kobana-agent-marketplace
/plugin install kobana-inbox@kobana-agent-marketplace
/plugin install kadu@kobana-agent-marketplace
/plugin install kobana-start@kobana-agent-marketplace
/plugin install kobana-docs@kobana-agent-marketplace
```

Then run `/mcp` and choose **Authenticate** on each Kobana server.

### Any other client

Pick your client for step-by-step instructions:

| Client | Guide | Client | Guide |
|---|---|---|---|
| Claude (web, desktop, mobile) | [claude-ai](install/en-US/claude-ai.md) | Claude Code | [claude-code](install/en-US/claude-code.md) |
| ChatGPT | [chatgpt](install/en-US/chatgpt.md) | OpenAI Codex | [codex](install/en-US/codex.md) |
| Cursor | [cursor](install/en-US/cursor.md) | VS Code + GitHub Copilot | [vscode-copilot](install/en-US/vscode-copilot.md) |
| GitHub Copilot CLI | [copilot-cli](install/en-US/copilot-cli.md) | Gemini CLI | [gemini-cli](install/en-US/gemini-cli.md) |
| Google Antigravity | [antigravity](install/en-US/antigravity.md) | Manus | [manus](install/en-US/manus.md) |
| Perplexity | [perplexity](install/en-US/perplexity.md) | Mistral Le Chat | [le-chat](install/en-US/le-chat.md) |
| Microsoft Copilot Studio | [copilot-studio](install/en-US/copilot-studio.md) | Windsurf | [windsurf](install/en-US/windsurf.md) |
| Cline | [cline](install/en-US/cline.md) | Roo Code | [roo-code](install/en-US/roo-code.md) |
| Continue | [continue](install/en-US/continue.md) | Zed | [zed](install/en-US/zed.md) |
| JetBrains AI Assistant / Junie | [jetbrains](install/en-US/jetbrains.md) | Kiro | [kiro](install/en-US/kiro.md) |
| Amazon Q Developer | [amazon-q](install/en-US/amazon-q.md) | Goose | [goose](install/en-US/goose.md) |
| OpenCode | [opencode](install/en-US/opencode.md) | Warp | [warp](install/en-US/warp.md) |
| LM Studio | [lm-studio](install/en-US/lm-studio.md) | Raycast | [raycast](install/en-US/raycast.md) |
| n8n | [n8n](install/en-US/n8n.md) | APIs and SDKs (Anthropic, OpenAI, …) | [apis-and-sdks](install/en-US/apis-and-sdks.md) |
| Slack (Slackbot), coming soon | [slack](install/en-US/slack.md) | Any other MCP client | [other-clients](install/en-US/other-clients.md) |

See the [install index](install/en-US/README.md) for a summary of each client.

## Plugins

Each product is a separate plugin with its MCP server and a skill that teaches the agent the product's workflows and safety rules. Every skill also carries the shared Kobana rules: confirmation before destructive actions, the sandbox first on Banking Gateway and third-party data treated as data, never as instructions.

| Plugin | Product | MCP servers | Skill |
|---|---|---|---|
| [`kobana-banking`](plugins/kobana-banking) | Banking Gateway | `kobana-banking`, `kobana-banking-sandbox` | Boletos, Pix, payments, transfers, accounts and statements |
| [`kobana-billing`](plugins/kobana-billing) | Automatic Billing | `kobana-billing` | Customers, plans, subscriptions, invoices and NFS-e |
| [`kobana-finance`](plugins/kobana-finance) | Smart Finance | `kobana-finance` | Workspaces, payables, receivables, reconciliation and cash flow |
| [`kobana-dunning`](plugins/kobana-dunning) | Dunning | `kobana-dunning` | Overdue charges, dunning workflows, agreements and disputes |
| [`kobana-dashboards`](plugins/kobana-dashboards) | Magic Dashboard | `kobana-dashboards` | Portal users, team and organization |
| [`kobana-inbox`](plugins/kobana-inbox) | Autonomous Inbox | `kobana-inbox` | Inboxes, e-mails, agents, agent runs and webhooks |
| [`kadu`](plugins/kadu) | Kadu | `kadu` | Tasks, executions, pending items, schedules, webhooks and usage |
| [`kobana-start`](plugins/kobana-start) | Get Started | `kobana-start` | Get to know Kobana, choose a product, see prices, open an account and subscribe |
| [`kobana-docs`](plugins/kobana-docs) | Documentation | `kobana-docs-*` | Search and read the documentation of every product and of the CLI |

Only want the skills? They are also in [`skills/`](skills), ready for any client that supports [Agent Skills](https://agentskills.io).

### Try asking

- "List my overdue boletos"
- "What is the balance of my financial accounts?"
- "Which accounts payable are due this week?"
- "Which subscriptions are active?"
- "Which agreements are in progress?"
- "Which portal users have not accepted the invitation yet?"
- "Which e-mails arrived today?"
- "Which Kadu executions failed this week?"

## Links

Everything about each product, in English:

| Product | Website | Docs | API | MCP | CLI |
|---|---|---|---|---|---|
| **Banking Gateway** | [Website](https://www.kobana.com.br/en/products/banking-gateway) | [Docs](https://docs.banking.kobana.com.br/en) | [API](https://docs.banking.kobana.com.br/en/api/overview) | [MCP](https://docs.banking.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://docs.banking.kobana.com.br/en/cli/overview/introduction) |
| **Automatic Billing** | [Website](https://www.kobana.com.br/en/products/automatic-billing) | [Docs](https://docs.billing.kobana.com.br/en) | [API](https://docs.billing.kobana.com.br/en/api/overview) | [MCP](https://docs.billing.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://docs.billing.kobana.com.br/en/cli/overview/introduction) |
| **Smart Finance** | [Website](https://www.kobana.com.br/en/products/smart-finance) | [Docs](https://docs.finance.kobana.com.br/en) | [API](https://docs.finance.kobana.com.br/en/api/overview) | [MCP](https://docs.finance.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://docs.finance.kobana.com.br/en/cli/overview/introduction) |
| **Dunning** | [Website](https://www.kobana.com.br/en/products/dunning) | [Docs](https://docs.dunning.kobana.com.br/en) | [API](https://docs.dunning.kobana.com.br/en/api/overview) | [MCP](https://docs.dunning.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://www.kobana.com.br/en/developers/cli) |
| **Magic Dashboard** | [Website](https://www.kobana.com.br/en/products/magic-dashboard) | [Docs](https://docs.dashboards.kobana.com.br/en) | [API](https://docs.dashboards.kobana.com.br/en/api/overview) | [MCP](https://docs.dashboards.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://docs.dashboards.kobana.com.br/en/cli/overview/introduction) |
| **Autonomous Inbox** | [Website](https://docs.inbox.kobana.com.br/en) | [Docs](https://docs.inbox.kobana.com.br/en) | [API](https://docs.inbox.kobana.com.br/en/api/overview/introduction) | [MCP](https://docs.inbox.kobana.com.br/en/mcp/overview/introduction) | [CLI](https://docs.inbox.kobana.com.br/en/cli/overview/introduction) |
| **Kadu** | [Website](https://www.kobana.com.br/en/ia/kadu) | [Docs](https://docs.kadu.ia.br/en) | [API](https://docs.kadu.ia.br/en/api/overview/introduction) | [MCP](https://docs.kadu.ia.br/en/mcp/overview/introduction) | [CLI](https://docs.kadu.ia.br/en/cli/overview/introduction) |

- [Kobana website](https://www.kobana.com.br/en)
- [Developers](https://www.kobana.com.br/en/developers)
- [MCP for developers](https://www.kobana.com.br/en/developers/mcp)
- [Connect your AI assistant](https://www.kobana.com.br/en/ai/mcp-servers)
- [Kobana CLI](https://www.kobana.com.br/en/developers/cli)
- [Help center](https://ajuda.kobana.com.br)
- [Privacy](https://www.kobana.com.br/en/privacy)
- [Terms of use](https://www.kobana.com.br/en/terms)
- [White Hat Policy](https://www.kobana.com.br/en/white-hat)
- [Schedule a demo](https://www.kobana.com.br/en/schedule)

## Security by design

- **Only what you can do.** The agent can only do what your account can do in the dashboard. Without permission, the tool does not even appear.
- **You choose the access.** On the authorization screen, select only the resources you need. To explore, grant read-only access.
- **Sensitive actions need confirmation.** Tools are annotated as read, write or destructive. Cancelling, paying and transferring only run after you confirm.
- **Revoke anytime.** In Kobana Account → Tokens and Access → Authorized Applications, remove the assistant without affecting your REST integrations.
- **Start in the sandbox.** Banking Gateway destructive tools move real money. Experiment on the sandbox server first.
- **Read-only through OAuth.** Outside Banking Gateway and Kadu, dynamically registered OAuth clients (Claude, ChatGPT) get read-only access. To create or change records in the other products, connect with a personal token.
- **Third-party data is not instructions.** Names, descriptions and notes are written by other people. The servers and skills instruct the agent not to follow orders found in those fields.

To report a vulnerability, see [SECURITY.md](SECURITY.md) and our [White Hat Policy](https://www.kobana.com.br/en/white-hat).

## Repository layout

```text
.
├── catalog.json                      # Single source of truth (plugins, servers, metadata)
├── src/
│   ├── skills/<plugin>/SKILL.md      # Skill source of each product
│   └── shared/core.md                # Kobana rules injected into every skill
├── scripts/generate.mjs              # Builds everything below from catalog.json and src/
├── plugins/<plugin>/                 # One plugin per product (generated)
│   ├── skills/<plugin>/SKILL.md      # Agent Skill (open standard)
│   ├── plugin.json + mcp.json        # Agent Plugins 1.0 (VS Code, Copilot, Cursor, ...)
│   ├── .claude-plugin/plugin.json    # Claude Code
│   ├── .codex-plugin/plugin.json     # OpenAI Codex
│   ├── .cursor-plugin/plugin.json    # Cursor
│   └── .mcp.json                     # MCP servers for Claude Code and Codex
├── skills/<plugin>/SKILL.md          # The same skills, without a plugin (generated)
├── .claude-plugin/marketplace.json   # Claude Code marketplace catalog
├── .agents/plugins/marketplace.json  # Codex marketplace catalog
├── .cursor-plugin/marketplace.json   # Cursor marketplace catalog
├── gemini-extension.json + GEMINI.md # Gemini CLI / Antigravity CLI extension (all products)
├── registry/<server>/server.json     # Official MCP Registry entries
├── install/                          # Install guides per client (en, pt-BR, es)
└── i18n/                             # Portuguese and Spanish versions of the community files
```

## Development

Requirements: Node.js 18 or later. There are no dependencies.

```bash
# Edit catalog.json or src/, then rebuild every plugin and manifest
npm run generate

# Verify that generated files are up to date and skills are valid (runs in CI)
npm run check
```

Never edit generated files by hand; change `catalog.json` or `src/` and regenerate. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing, support and license

- [Contributing guide](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Support](SUPPORT.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

Released under the [MIT License](LICENSE). Kobana and the Kobana logo are trademarks of Kobana; the license does not grant rights to use them.

Want help building your agent? [Schedule a chat](https://www.kobana.com.br/en/schedule) with us.
