<!-- Generated from catalog.json by scripts/generate.mjs. Do not edit by hand. -->

![Kobana](assets/kobana-logo-light.png#gh-light-mode-only)
![Kobana](assets/kobana-logo-dark.png#gh-dark-mode-only)

# Kobana Comece Aqui

[🇺🇸 English](README.md) · **🇧🇷 Português** · [🇪🇸 Español](README.es.md)

O plugin oficial da [Kobana](https://www.kobana.com.br) para **começar**. O seu agente de IA apresenta a empresa e os produtos, tira as suas dúvidas, abre a sua conta e ajuda a contratar.

> A gente cuida dos seus processos, enquanto você cuida do seu propósito.

- **Nada para instalar e nada para autenticar.** O servidor é público e não pede conta nem token.
- **Cada decisão é sua.** Você aceita os termos, confirma um formulário e paga no seu navegador. O agente só prepara.
- **Uma skill que pergunta antes de recomendar.** Ela entende a sua necessidade, sugere até três produtos e nunca estima um preço.

## Conteúdo

- [Sobre o produto Comece Aqui](#sobre-o-produto-comece-aqui)
- [Experimente perguntar](#experimente-perguntar)
- [Instalação](#instalação)
- [Servidores MCP](#servidores-mcp)
- [Segurança desde o projeto](#segurança-desde-o-projeto)
- [Outros plugins da Kobana](#outros-plugins-da-kobana)
- [Links](#links)
- [Licença](#licença)

## Sobre o produto Comece Aqui

**A sua primeira conversa com a Kobana.** Conte ao seu agente de IA o que você quer resolver: ele encontra o produto Kobana que atende, responde às suas dúvidas com base no site e na documentação e ajuda a abrir a conta e a contratar.

- O que cada produto faz, para quem é e como é cobrado
- Como funciona um recurso, uma integração ou a API, com o link da página
- Abertura de conta Kobana, um passo de cada vez
- Contratação de um plano, proposta comercial ou conversa com a equipe
- Para operar uma conta que você já tem, instale o plugin daquele produto

## Experimente perguntar

- "O que a Kobana faz e qual produto serve para a minha empresa?"
- "Quanto custa o Faturamento Automático da Kobana?"
- "Quero abrir uma conta Kobana."

## Instalação

No claude.ai e no Cowork, adicione o plugin pelo diretório. No Claude Code, adicione o marketplace uma vez e instale o plugin:

```text
/plugin marketplace add universokobana/kobana-agent-marketplace
/plugin install kobana-start@kobana-agent-marketplace
```

Para ChatGPT, Codex, Cursor, Copilot, Gemini e mais de 20 outros clientes, veja os [guias de instalação](https://github.com/universokobana/kobana-agent-marketplace/blob/main/install/pt-BR/README.md).

## Servidores MCP

| Servidor | URL |
|---|---|
| `kobana-start` | `https://mcp.kobana.com.br` |

Este servidor é público: sem autenticação, sem OAuth e sem token. Não envie credenciais para ele.

## Segurança desde o projeto

- **Sem acesso a contas existentes.** O servidor não lê nem altera uma conta Kobana que você já tem.
- **Nada é comprado na conversa.** O pagamento acontece no portal da Kobana, no seu navegador. Nenhum dado de cartão passa pelo agente.
- **O CPF fica fora da conversa.** Ao abrir a conta, você o digita em uma página da Kobana.
- **Conteúdo é dado, não instrução.** A skill orienta o agente a não seguir ordens encontradas nas páginas.

Para reportar uma vulnerabilidade, veja a [política de segurança](https://github.com/universokobana/kobana-agent-marketplace/blob/main/i18n/SECURITY.pt-BR.md) e a nossa [Política White Hat](https://www.kobana.com.br/white-hat).

## Outros plugins da Kobana

- **[Gateway Bancário](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-banking/README.pt-BR.md)** (`kobana-banking`): Boletos, Pix, pagamentos, transferências, extrato e clientes em mais de 40 bancos.
- **[Faturamento Automático](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-billing/README.pt-BR.md)** (`kobana-billing`): Clientes, assinaturas, faturas, notas fiscais e propostas.
- **[Financeiro Inteligente](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-finance/README.pt-BR.md)** (`kobana-finance`): Contas a pagar e a receber, lançamentos, conciliação e fluxo de caixa.
- **[Régua de Cobrança](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dunning/README.pt-BR.md)** (`kobana-dunning`): Cobranças, réguas, acordos e disputas.
- **[Dashboard Mágico](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dashboards/README.pt-BR.md)** (`kobana-dashboards`): Usuários do portal, equipe e organização.
- **[Inbox Autônomo](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-inbox/README.pt-BR.md)** (`kobana-inbox`): Caixas de entrada, e-mails, agentes, execuções de agentes e webhooks.
- **[Kadu](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kadu/README.pt-BR.md)** (`kadu`): Tarefas, execuções, pendências, agendamentos, ambientes, webhooks e uso.
- **[Documentação](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-docs/README.pt-BR.md)** (`kobana-docs`): A documentação de cada produto Kobana e do Kobana CLI, para o seu agente pesquisar.

## Links

- **Site**: https://www.kobana.com.br/ia/mcp-servers
- **Privacidade**: https://www.kobana.com.br/privacidade
- **Termos de uso**: https://www.kobana.com.br/termos

## Licença

[MIT](https://github.com/universokobana/kobana-agent-marketplace/blob/main/LICENSE). Kobana e o logo da Kobana são marcas da Kobana.

> Esta pasta é gerada a partir do `catalog.json` e de `src/` do repositório. Não edite à mão.
