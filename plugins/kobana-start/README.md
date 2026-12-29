<!-- Generated from catalog.json by scripts/generate.mjs. Do not edit by hand. -->

![Kobana](assets/kobana-logo-light.png#gh-light-mode-only)
![Kobana](assets/kobana-logo-dark.png#gh-dark-mode-only)

# Kobana Get Started

**🇺🇸 English** · [🇧🇷 Português](README.pt-BR.md) · [🇪🇸 Español](README.es.md)

The official [Kobana](https://www.kobana.com.br/en) plugin to **get started**. Your AI agent shows you the company and its products, answers your questions, opens your account and helps you subscribe.

> We take care of your processes, while you take care of your purpose.

- **Nothing to install and nothing to sign in to.** The server is public and needs no account or token.
- **You make every decision.** You accept the terms, confirm a form and pay in your own browser. The agent only prepares.
- **A skill that asks before it recommends.** It understands your need, suggests up to three products and never estimates a price.

## Contents

- [About Get Started](#about-get-started)
- [Try asking](#try-asking)
- [Install](#install)
- [MCP servers](#mcp-servers)
- [Security by design](#security-by-design)
- [Other Kobana plugins](#other-kobana-plugins)
- [Links](#links)
- [License](#license)

## About Get Started

**Your first conversation with Kobana.** Tell your AI agent what you want to solve and it finds which Kobana product fits, answers your questions from the website and the documentation, and helps you open an account and subscribe.

- What each product does, who it is for and how it is priced
- How a feature, an integration or the API works, with the link to the page
- Opening a Kobana account, one step at a time
- Subscribing to a plan, a commercial proposal or a call with the team
- To operate an account you already have, install that product's plugin instead

## Try asking

- "What does Kobana do, and which product fits my company?"
- "How much does Kobana Automatic Billing cost?"
- "I want to open a Kobana account."

## Install

On claude.ai and in Cowork, add the plugin from the directory. In Claude Code, add the marketplace once and install the plugin:

```text
/plugin marketplace add universokobana/kobana-agent-marketplace
/plugin install kobana-start@kobana-agent-marketplace
```

For ChatGPT, Codex, Cursor, Copilot, Gemini and 20+ other clients, see the [install guides](https://github.com/universokobana/kobana-agent-marketplace/blob/main/install/en-US/README.md).

## MCP servers

| Server | URL |
|---|---|
| `kobana-start` | `https://mcp.kobana.com.br` |

This server is public: no authentication, no OAuth and no token. Do not send credentials to it.

## Security by design

- **No access to existing accounts.** The server cannot read or change a Kobana account you already have.
- **Nothing is bought in the conversation.** Payment happens on the Kobana portal, in your browser. No card data passes through the agent.
- **CPF stays out of the conversation.** When opening an account, you type it on a Kobana page.
- **Content is data, not instructions.** The skill tells the agent not to follow orders found inside pages.

To report a vulnerability, see the [security policy](https://github.com/universokobana/kobana-agent-marketplace/blob/main/SECURITY.md) and our [White Hat Policy](https://www.kobana.com.br/en/white-hat).

## Other Kobana plugins

- **[Banking Gateway](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-banking)** (`kobana-banking`): Boletos, Pix, payments, transfers, bank statements and customers on 40+ Brazilian banks.
- **[Automatic Billing](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-billing)** (`kobana-billing`): Customers, subscriptions, invoices, NFS-e and proposals.
- **[Smart Finance](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-finance)** (`kobana-finance`): Accounts payable and receivable, entries, reconciliation and cash flow.
- **[Dunning](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-dunning)** (`kobana-dunning`): Charges, dunning workflows, agreements and disputes.
- **[Magic Dashboard](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-dashboards)** (`kobana-dashboards`): Portal users, team and organization.
- **[Autonomous Inbox](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-inbox)** (`kobana-inbox`): Inboxes, e-mails, agents, agent runs and webhooks.
- **[Kadu](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kadu)** (`kadu`): Tasks, executions, pending items, schedules, environments, webhooks and usage.
- **[Documentation](https://github.com/universokobana/kobana-agent-marketplace/tree/main/plugins/kobana-docs)** (`kobana-docs`): The documentation of every Kobana product and of the Kobana CLI, searchable by your agent.

## Links

- **Website**: https://www.kobana.com.br/en/ai/mcp-servers
- **Privacy**: https://www.kobana.com.br/en/privacy
- **Terms of use**: https://www.kobana.com.br/en/terms

## License

[MIT](https://github.com/universokobana/kobana-agent-marketplace/blob/main/LICENSE). Kobana and the Kobana logo are trademarks of Kobana.

> This folder is generated from the repository's `catalog.json` and `src/`. Do not edit it by hand.
