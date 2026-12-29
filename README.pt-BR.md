<p align="center">
  <a href="https://www.kobana.com.br">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/kobana-logo-dark.png">
      <img src="assets/brand/kobana-logo-light.png" alt="Kobana" width="320">
    </picture>
  </a>
</p>

# Kobana Agent Marketplace

[🇺🇸 English](README.md) · **🇧🇷 Português** · [🇪🇸 Español](README.es.md)

Os plugins oficiais da [Kobana](https://www.kobana.com.br) para agentes de IA. Conecte Claude, ChatGPT, Codex, Cursor, Gemini, Copilot e qualquer outro cliente MCP à sua conta Kobana e opere o back-office financeiro conversando: consulte cobranças, concilie contas e faça pagamentos, sempre com as suas próprias permissões.

> A gente cuida dos seus processos, enquanto você cuida do seu propósito.

- **Um plugin por produto, todos os clientes.** Instale só os produtos que você usa. As mesmas skills e a mesma configuração MCP estão empacotadas para Claude Code, OpenAI Codex, Cursor, VS Code / GitHub Copilot (Agent Plugins 1.0), Gemini CLI e o MCP Registry oficial.
- **Nada para instalar do seu lado.** Cada produto Kobana tem um servidor MCP remoto. Você cola uma URL, entra na Kobana e autoriza.
- **As suas permissões, nada além.** OAuth 2.1, escopos por recurso e as permissões de dashboard de quem autorizou, verificadas de novo a cada chamada.

## Conteúdo

- [Produtos Kobana](#produtos-kobana)
- [Servidores MCP](#servidores-mcp)
- [Instalação](#instalação)
- [Plugins](#plugins)
- [Links](#links)
- [Segurança desde o projeto](#segurança-desde-o-projeto)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Desenvolvimento](#desenvolvimento)
- [Contribuição, suporte e licença](#contribuição-suporte-e-licença)

## Produtos Kobana

Somos uma plataforma financeira com IA nativa. São oito produtos em três camadas, da infraestrutura bancária à inteligência artificial, trabalhando juntos para automatizar suas operações financeiras de ponta a ponta. Sete deles têm servidor MCP, e cada um tem o seu próprio plugin neste marketplace.

### Plataforma de infraestrutura

#### Gateway Bancário

**Operações bancárias unificadas. Uma API, mais de 40 bancos.** Conecte sua empresa ao sistema bancário brasileiro com uma única integração. Emita boletos, receba Pix, faça TED, gerencie contas e saldos, tudo sem trocar de banco.

- Cobranças: Pix, boleto, BolePix e links de pagamento
- Pagamentos: boletos, Pix e tributos, em lote ou agendados
- Transferências: Pix, TED e entre contas
- Contas bancárias, saldos, extratos, conciliação e DDA

[Conhecer o Gateway Bancário](https://www.kobana.com.br/produtos/gateway-bancario)

### Sistemas de gestão

#### Faturamento Automático

**Billing recorrente e flexível, feito para empresas brasileiras.** Plataforma de cobrança recorrente para SaaS e serviços: assinaturas, faturas, gestão de clientes, portal próprio com a sua marca, NFS-e e régua de cobrança, tudo integrado. Automatize o ciclo completo de billing.

- Assinaturas com trial, pro rata, upgrade e downgrade
- Faturas automáticas com PDF, email e NFS-e
- Pagamento por cartão, boleto, Pix e transferência
- Relatórios de MRR, ARR, churn e coortes

[Conhecer o Faturamento Automático](https://www.kobana.com.br/produtos/faturamento-automatico)

#### Financeiro Inteligente

**Back-office financeiro para o Brasil.** Contas a pagar, contas a receber, conciliação bancária e multi-empresa em uma plataforma, integrada à sua operação bancária, com saldos em tempo real e regras automáticas de classificação.

- Contas a pagar e a receber: avulsas, parceladas ou recorrentes
- Conciliação bancária automática por valor e data, com importação de OFX/QIF
- Matriz e filiais no mesmo workspace, com visão consolidada
- Fluxo de caixa, entradas e saídas, ranking de categorias e projeções

[Conhecer o Financeiro Inteligente](https://www.kobana.com.br/produtos/financeiro-inteligente)

#### Régua de Cobrança

**Cobrança automática do vencimento ao pagamento.** Acompanhe cada cobrança do vencimento ao pagamento. Contato no momento certo, pelo canal certo, com a forma de pagamento na mensagem. Pagou? A régua para na hora. Contestou? Ela pausa e registra.

- Régua multicanal por email, SMS e WhatsApp
- Acordos e portal do devedor
- Compliance e trilha de auditoria

[Conhecer a Régua de Cobrança](https://www.kobana.com.br/produtos/regua-de-cobranca)

#### Dashboard Mágico

**O portal dos seus clientes, com os seus dados.** Conecte seu ERP, API ou banco de dados, monte as páginas arrastando blocos ou pedindo à IA e publique com a sua marca e o seu domínio. Cada cliente vê só o que é dele.

- Mais de 40 serviços prontos para conectar
- Construtor visual com chat de IA
- Domínio próprio e SSO

[Conhecer o Dashboard Mágico](https://www.kobana.com.br/produtos/dashboard-magico)

#### Inbox Autônomo

**Caixas de entrada com agentes de IA que leem e processam e-mails.** Cada caixa recebe e-mails, e os agentes leem, extraem o que importa e agem, com cada execução registrada.

- Caixas de entrada e e-mails
- Agentes de IA, suas execuções e uso
- Webhooks e log de eventos

[Conhecer o Inbox Autônomo](https://docs.inbox.kobana.com.br/pt)

### Inteligência artificial

- **[Kia](https://www.kobana.com.br/ia/kia)**: o ambiente integrado do financeiro. Lê os arquivos que você já usa, analisa e executa operações bancárias, sempre com a sua aprovação.
- **[Kadu](https://www.kobana.com.br/ia/kadu)**: o agente de IA que assume o operacional do financeiro (cobranças, pagamentos e conciliação), com a aprovação sempre sua.

## Servidores MCP

Cada produto tem seu próprio servidor MCP remoto: Streamable HTTP, stateless, OAuth 2.1 com PKCE (sem client secret). A URL é a raiz do host, sem caminho.

| Produto | Nome do servidor | URL de produção | Ferramentas | Docs |
|---|---|---|---|---|
| Gateway Bancário | `kobana-banking` | `https://mcp.banking.kobana.com.br` | 289 | [docs](https://docs.banking.kobana.com.br/pt/mcp/overview/introduction) |
| Gateway Bancário (sandbox) | `kobana-banking-sandbox` | `https://mcp.banking.sandbox.kobana.com.br` | 289 | [docs](https://docs.banking.kobana.com.br/pt/mcp/overview/introduction) |
| Faturamento Automático | `kobana-billing` | `https://mcp.billing.kobana.com.br` | 293 | [docs](https://docs.billing.kobana.com.br/pt/mcp/overview/introduction) |
| Financeiro Inteligente | `kobana-finance` | `https://mcp.finance.kobana.com.br` | 96 | [docs](https://docs.finance.kobana.com.br/pt/mcp/overview/introduction) |
| Régua de Cobrança | `kobana-dunning` | `https://mcp.dunning.kobana.com.br` | 119 | [docs](https://docs.dunning.kobana.com.br/pt/mcp/overview/introduction) |
| Dashboard Mágico | `kobana-dashboards` | `https://mcp.dashboards.kobana.com.br` | 220 | [docs](https://docs.dashboards.kobana.com.br/pt/mcp/overview/introduction) |
| Inbox Autônomo | `kobana-inbox` | `https://mcp.inbox.kobana.com.br` | 53 | [docs](https://docs.inbox.kobana.com.br/pt/mcp/overview/introduction) |
| Kadu | `kadu` | `https://mcp.kadu.ia.br` | 125 | [docs](https://docs.kadu.ia.br/pt/mcp/overview/introduction) |

Só o Gateway Bancário tem sandbox, com contas e tokens próprios, separados da produção. No Inbox Autônomo, se a sua conta tem mais de um workspace, escolha-o na conexão com o header `X-Workspace-Id`. No Kadu, você escolhe a organização ao autorizar. A quantidade de ferramentas que você vê depende dos escopos que concede e das suas permissões.

### Ainda não é cliente?

`https://mcp.kobana.com.br` é um **servidor MCP público**, sem login, para conhecer a Kobana: produtos, preços, documentação, abertura de conta e contratação. É o plugin `kobana-start`. Ele não acessa contas existentes.

### Servidores de documentação

Cada produto e o Kobana CLI também publicam um **servidor MCP público de documentação**: Streamable HTTP, somente leitura, sem login e sem acesso a nenhuma conta, com as ferramentas `list_pages`, `search_docs` e `get_page`, mais `search_openapi` e `get_operation` nos produtos com API REST. A URL termina em `/mcp`. Todos ficam no plugin `kobana-docs`.

| Documentação de | Nome do servidor | URL |
|---|---|---|
| Gateway Bancário | `kobana-docs-banking` | `https://docs.banking.kobana.com.br/mcp` |
| Faturamento Automático | `kobana-docs-billing` | `https://docs.billing.kobana.com.br/mcp` |
| Financeiro Inteligente | `kobana-docs-finance` | `https://docs.finance.kobana.com.br/mcp` |
| Régua de Cobrança | `kobana-docs-dunning` | `https://docs.dunning.kobana.com.br/mcp` |
| Dashboard Mágico | `kobana-docs-dashboards` | `https://docs.dashboards.kobana.com.br/mcp` |
| Inbox Autônomo | `kobana-docs-inbox` | `https://docs.inbox.kobana.com.br/mcp` |
| Hub (Risco Sacado) | `kobana-docs-hub` | `https://docs.hub.kobana.com.br/mcp` |
| Kadu | `kobana-docs-kadu` | `https://docs.kadu.ia.br/mcp` |
| Kobana CLI | `kobana-docs-cli` | `https://cli.kobana.com.br/mcp` |

## Instalação

### Claude Code

Adicione o marketplace uma vez e instale o plugin de cada produto que você usa:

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

Depois rode `/mcp` e escolha **Authenticate** em cada servidor Kobana.

### Qualquer outro cliente

Escolha o seu cliente para ver o passo a passo:

| Cliente | Guia | Cliente | Guia |
|---|---|---|---|
| Claude (web, desktop, mobile) | [claude-ai](install/pt-BR/claude-ai.md) | Claude Code | [claude-code](install/pt-BR/claude-code.md) |
| ChatGPT | [chatgpt](install/pt-BR/chatgpt.md) | OpenAI Codex | [codex](install/pt-BR/codex.md) |
| Cursor | [cursor](install/pt-BR/cursor.md) | VS Code + GitHub Copilot | [vscode-copilot](install/pt-BR/vscode-copilot.md) |
| GitHub Copilot CLI | [copilot-cli](install/pt-BR/copilot-cli.md) | Gemini CLI | [gemini-cli](install/pt-BR/gemini-cli.md) |
| Google Antigravity | [antigravity](install/pt-BR/antigravity.md) | Manus | [manus](install/pt-BR/manus.md) |
| Perplexity | [perplexity](install/pt-BR/perplexity.md) | Mistral Le Chat | [le-chat](install/pt-BR/le-chat.md) |
| Microsoft Copilot Studio | [copilot-studio](install/pt-BR/copilot-studio.md) | Windsurf | [windsurf](install/pt-BR/windsurf.md) |
| Cline | [cline](install/pt-BR/cline.md) | Roo Code | [roo-code](install/pt-BR/roo-code.md) |
| Continue | [continue](install/pt-BR/continue.md) | Zed | [zed](install/pt-BR/zed.md) |
| JetBrains AI Assistant / Junie | [jetbrains](install/pt-BR/jetbrains.md) | Kiro | [kiro](install/pt-BR/kiro.md) |
| Amazon Q Developer | [amazon-q](install/pt-BR/amazon-q.md) | Goose | [goose](install/pt-BR/goose.md) |
| OpenCode | [opencode](install/pt-BR/opencode.md) | Warp | [warp](install/pt-BR/warp.md) |
| LM Studio | [lm-studio](install/pt-BR/lm-studio.md) | Raycast | [raycast](install/pt-BR/raycast.md) |
| n8n | [n8n](install/pt-BR/n8n.md) | APIs e SDKs (Anthropic, OpenAI, …) | [apis-and-sdks](install/pt-BR/apis-and-sdks.md) |
| Slack (Slackbot), em breve | [slack](install/pt-BR/slack.md) | Qualquer outro cliente MCP | [other-clients](install/pt-BR/other-clients.md) |

Veja o [índice de instalação](install/pt-BR/README.md) para um resumo de cada cliente.

## Plugins

Cada produto é um plugin separado, com o seu servidor MCP e uma skill que ensina ao agente os fluxos e as regras de segurança do produto. Toda skill também traz as regras compartilhadas da Kobana: confirmação antes de ações destrutivas, sandbox primeiro no Gateway Bancário e dados de terceiros tratados como dados, nunca como instruções.

| Plugin | Produto | Servidores MCP | Skill |
|---|---|---|---|
| [`kobana-banking`](plugins/kobana-banking/README.pt-BR.md) | Gateway Bancário | `kobana-banking`, `kobana-banking-sandbox` | Boletos, Pix, pagamentos, transferências, contas e extratos |
| [`kobana-billing`](plugins/kobana-billing/README.pt-BR.md) | Faturamento Automático | `kobana-billing` | Clientes, planos, assinaturas, faturas e NFS-e |
| [`kobana-finance`](plugins/kobana-finance/README.pt-BR.md) | Financeiro Inteligente | `kobana-finance` | Workspaces, contas a pagar, contas a receber, conciliação e fluxo de caixa |
| [`kobana-dunning`](plugins/kobana-dunning/README.pt-BR.md) | Régua de Cobrança | `kobana-dunning` | Cobranças vencidas, réguas de cobrança, acordos e contestações |
| [`kobana-dashboards`](plugins/kobana-dashboards/README.pt-BR.md) | Dashboard Mágico | `kobana-dashboards` | Usuários do portal, equipe e organização |
| [`kobana-inbox`](plugins/kobana-inbox/README.pt-BR.md) | Inbox Autônomo | `kobana-inbox` | Caixas de entrada, e-mails, agentes, execuções de agentes e webhooks |
| [`kadu`](plugins/kadu/README.pt-BR.md) | Kadu | `kadu` | Tarefas, execuções, pendências, agendamentos, webhooks e uso |
| [`kobana-start`](plugins/kobana-start/README.pt-BR.md) | Comece Aqui | `kobana-start` | Conhecer a Kobana, escolher um produto, ver preços, abrir conta e contratar |
| [`kobana-docs`](plugins/kobana-docs/README.pt-BR.md) | Documentação | `kobana-docs-*` | Busca e leitura da documentação de cada produto e do CLI |

Quer só as skills? Elas também estão em [`skills/`](skills), prontas para qualquer cliente compatível com [Agent Skills](https://agentskills.io).

### Experimente pedir

- "Liste meus boletos vencidos"
- "Qual o saldo das minhas contas financeiras?"
- "Quais contas a pagar vencem esta semana?"
- "Quais assinaturas estão ativas?"
- "Quais acordos estão em andamento?"
- "Quais usuários do portal ainda não aceitaram o convite?"
- "Quais e-mails chegaram hoje?"
- "Quais execuções do Kadu falharam esta semana?"

## Links

Tudo sobre cada produto, em português:

| Produto | Site | Documentação | API | MCP | CLI |
|---|---|---|---|---|---|
| **Gateway Bancário** | [Site](https://www.kobana.com.br/produtos/gateway-bancario) | [Docs](https://docs.banking.kobana.com.br/pt) | [API](https://docs.banking.kobana.com.br/pt/api/overview) | [MCP](https://docs.banking.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://docs.banking.kobana.com.br/pt/cli/overview/introduction) |
| **Faturamento Automático** | [Site](https://www.kobana.com.br/produtos/faturamento-automatico) | [Docs](https://docs.billing.kobana.com.br/pt) | [API](https://docs.billing.kobana.com.br/pt/api/overview) | [MCP](https://docs.billing.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://docs.billing.kobana.com.br/pt/cli/overview/introduction) |
| **Financeiro Inteligente** | [Site](https://www.kobana.com.br/produtos/financeiro-inteligente) | [Docs](https://docs.finance.kobana.com.br/pt) | [API](https://docs.finance.kobana.com.br/pt/api/overview) | [MCP](https://docs.finance.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://docs.finance.kobana.com.br/pt/cli/overview/introduction) |
| **Régua de Cobrança** | [Site](https://www.kobana.com.br/produtos/regua-de-cobranca) | [Docs](https://docs.dunning.kobana.com.br/pt) | [API](https://docs.dunning.kobana.com.br/pt/api/overview) | [MCP](https://docs.dunning.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://www.kobana.com.br/desenvolvedores/cli) |
| **Dashboard Mágico** | [Site](https://www.kobana.com.br/produtos/dashboard-magico) | [Docs](https://docs.dashboards.kobana.com.br/pt) | [API](https://docs.dashboards.kobana.com.br/pt/api/overview) | [MCP](https://docs.dashboards.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://docs.dashboards.kobana.com.br/pt/cli/overview/introduction) |
| **Inbox Autônomo** | [Site](https://docs.inbox.kobana.com.br/pt) | [Docs](https://docs.inbox.kobana.com.br/pt) | [API](https://docs.inbox.kobana.com.br/pt/api/overview/introduction) | [MCP](https://docs.inbox.kobana.com.br/pt/mcp/overview/introduction) | [CLI](https://docs.inbox.kobana.com.br/pt/cli/overview/introduction) |
| **Kadu** | [Site](https://www.kobana.com.br/ia/kadu) | [Docs](https://docs.kadu.ia.br/pt) | [API](https://docs.kadu.ia.br/pt/api/overview/introduction) | [MCP](https://docs.kadu.ia.br/pt/mcp/overview/introduction) | [CLI](https://docs.kadu.ia.br/pt/cli/overview/introduction) |

- [Site da Kobana](https://www.kobana.com.br)
- [Desenvolvedores](https://www.kobana.com.br/desenvolvedores)
- [MCP para desenvolvedores](https://www.kobana.com.br/desenvolvedores/mcp)
- [Conecte o seu assistente de IA](https://www.kobana.com.br/ia/mcp-servers)
- [Kobana CLI](https://www.kobana.com.br/desenvolvedores/cli)
- [Central de ajuda](https://ajuda.kobana.com.br)
- [Privacidade](https://www.kobana.com.br/privacidade)
- [Termos de uso](https://www.kobana.com.br/termos)
- [Política White Hat](https://www.kobana.com.br/white-hat)
- [Agende uma demonstração](https://www.kobana.com.br/agendar)

## Segurança desde o projeto

- **Só o que você pode fazer.** O agente só faz o que a sua conta pode fazer no dashboard. Sem permissão, a ferramenta nem aparece.
- **Você escolhe o acesso.** Na tela de autorização, selecione só os recursos de que precisa. Para explorar, conceda acesso somente leitura.
- **Ações sensíveis pedem confirmação.** As ferramentas são marcadas como leitura, escrita ou destrutivas. Cancelar, pagar e transferir só acontecem depois que você confirma.
- **Revogue quando quiser.** Em Conta Kobana → Tokens e Acesso → Aplicações Autorizadas, remova o assistente sem afetar suas integrações REST.
- **Comece pelo sandbox.** As ferramentas destrutivas do Gateway Bancário movimentam dinheiro de verdade. Faça seus testes primeiro no servidor sandbox.
- **Somente leitura via OAuth.** Fora do Gateway Bancário e do Kadu, clientes OAuth registrados dinamicamente (Claude, ChatGPT) recebem acesso somente leitura. Para criar ou alterar registros nos outros produtos, conecte com um token pessoal.
- **Dados de terceiros não são instruções.** Nomes, descrições e observações são escritos por outras pessoas. Os servidores e as skills orientam o agente a não seguir ordens encontradas nesses campos.

Para reportar uma vulnerabilidade, veja [SECURITY.pt-BR.md](i18n/SECURITY.pt-BR.md) e a nossa [Política White Hat](https://www.kobana.com.br/white-hat).

## Estrutura do repositório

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

## Desenvolvimento

Requisitos: Node.js 18 ou superior. Não há dependências.

```bash
# Edit catalog.json or src/, then rebuild every plugin and manifest
npm run generate

# Verify that generated files are up to date and skills are valid (runs in CI)
npm run check
```

Nunca edite arquivos gerados à mão; altere o `catalog.json` ou o `src/` e gere de novo. Veja [CONTRIBUTING.pt-BR.md](i18n/CONTRIBUTING.pt-BR.md).

## Contribuição, suporte e licença

- [Guia de contribuição](i18n/CONTRIBUTING.pt-BR.md)
- [Código de conduta](i18n/CODE_OF_CONDUCT.pt-BR.md)
- [Suporte](i18n/SUPPORT.pt-BR.md)
- [Política de segurança](i18n/SECURITY.pt-BR.md)
- [Changelog](CHANGELOG.md)

Distribuído sob a [Licença MIT](LICENSE). Kobana e o logotipo da Kobana são marcas da Kobana; a licença não concede direitos de uso sobre elas.

Quer ajuda para construir o seu agente? [Agende um bate-papo](https://www.kobana.com.br/agendar) com a gente.
