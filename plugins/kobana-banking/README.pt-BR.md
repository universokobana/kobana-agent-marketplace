<!-- Generated from catalog.json by scripts/generate.mjs. Do not edit by hand. -->

![Kobana](assets/kobana-logo-light.png#gh-light-mode-only)
![Kobana](assets/kobana-logo-dark.png#gh-dark-mode-only)

# Kobana Gateway Bancário

[🇺🇸 English](README.md) · **🇧🇷 Português** · [🇪🇸 Español](README.es.md)

O plugin oficial da [Kobana](https://www.kobana.com.br) para o produto **Gateway Bancário**. Conecte o Claude, ou qualquer outro agente de IA, à sua conta Kobana e trabalhe com boletos, Pix, pagamentos, transferências, extrato e clientes em mais de 40 bancos conversando, sempre com as suas próprias permissões.

> A gente cuida dos seus processos, enquanto você cuida do seu propósito.

- **Nada para instalar do seu lado.** O plugin se conecta ao servidor MCP remoto da Kobana. Você entra na Kobana e autoriza.
- **As suas permissões, nada além.** OAuth 2.1, escopos por recurso e as permissões de dashboard de quem autorizou, verificadas de novo a cada chamada.
- **Uma skill que conhece o produto.** Ela ensina ao agente os fluxos do produto e pede confirmação antes de qualquer ação que movimente dinheiro ou apague dados.

## Conteúdo

- [Sobre o produto Gateway Bancário](#sobre-o-produto-gateway-bancário)
- [Experimente perguntar](#experimente-perguntar)
- [Instalação](#instalação)
- [Servidores MCP](#servidores-mcp)
- [Segurança desde o projeto](#segurança-desde-o-projeto)
- [Outros plugins da Kobana](#outros-plugins-da-kobana)
- [Links](#links)
- [Licença](#licença)

## Sobre o produto Gateway Bancário

**Operações bancárias unificadas. Uma API, mais de 40 bancos.** Conecte sua empresa ao sistema bancário brasileiro com uma única integração. Emita boletos, receba Pix, faça TED, gerencie contas e saldos, tudo sem trocar de banco.

- Cobranças: Pix, boleto, BolePix e links de pagamento
- Pagamentos: boletos, Pix e tributos, em lote ou agendados
- Transferências: Pix, TED e entre contas
- Contas bancárias, saldos, extratos, conciliação e DDA

## Experimente perguntar

- "Liste meus boletos vencidos"
- "Qual o saldo das minhas contas financeiras?"
- "Gere uma cobrança Pix de R$ 99,90"

## Instalação

No claude.ai e no Cowork, adicione o plugin pelo diretório. No Claude Code, adicione o marketplace uma vez e instale o plugin:

```text
/plugin marketplace add universokobana/kobana-agent-marketplace
/plugin install kobana-banking@kobana-agent-marketplace
```

Para ChatGPT, Codex, Cursor, Copilot, Gemini e mais de 20 outros clientes, veja os [guias de instalação](https://github.com/universokobana/kobana-agent-marketplace/blob/main/install/pt-BR/README.md).

## Servidores MCP

| Servidor | URL |
|---|---|
| `kobana-banking` | `https://mcp.banking.kobana.com.br` |
| `kobana-banking-sandbox` (sandbox, dados separados da produção) | `https://mcp.banking.sandbox.kobana.com.br` |

A autenticação é OAuth 2.1 com PKCE: no primeiro uso, o cliente abre o login da Kobana. Não há client secret.

## Segurança desde o projeto

- **Só o que você pode fazer.** O agente só faz o que a sua conta pode fazer no dashboard. Sem permissão, a ferramenta nem aparece.
- **Você escolhe o acesso.** Na tela de autorização, selecione só os recursos de que precisa. Para explorar, conceda acesso somente leitura.
- **Ações sensíveis pedem confirmação.** As ferramentas são marcadas como leitura, escrita ou destrutivas. Cancelar, pagar e transferir só acontecem depois que você confirma.
- **Revogue quando quiser.** Em Conta Kobana → Tokens e Acesso → Aplicações Autorizadas, remova o assistente sem afetar suas integrações REST.
- **Dados de terceiros não são instruções.** Nomes, descrições e observações são escritos por outras pessoas. Os servidores e as skills orientam o agente a não seguir ordens encontradas nesses campos.
- **Comece pelo sandbox.** As ferramentas destrutivas do Gateway Bancário movimentam dinheiro de verdade. Faça seus testes primeiro no servidor sandbox.

Para reportar uma vulnerabilidade, veja a [política de segurança](https://github.com/universokobana/kobana-agent-marketplace/blob/main/i18n/SECURITY.pt-BR.md) e a nossa [Política White Hat](https://www.kobana.com.br/white-hat).

## Outros plugins da Kobana

- **[Comece Aqui](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-start/README.pt-BR.md)** (`kobana-start`): Conheça a Kobana, escolha um produto, veja preços, abra uma conta e contrate.
- **[Faturamento Automático](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-billing/README.pt-BR.md)** (`kobana-billing`): Clientes, assinaturas, faturas, notas fiscais e propostas.
- **[Financeiro Inteligente](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-finance/README.pt-BR.md)** (`kobana-finance`): Contas a pagar e a receber, lançamentos, conciliação e fluxo de caixa.
- **[Régua de Cobrança](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dunning/README.pt-BR.md)** (`kobana-dunning`): Cobranças, réguas, acordos e disputas.
- **[Dashboard Mágico](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dashboards/README.pt-BR.md)** (`kobana-dashboards`): Usuários do portal, equipe e organização.
- **[Inbox Autônomo](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-inbox/README.pt-BR.md)** (`kobana-inbox`): Caixas de entrada, e-mails, agentes, execuções de agentes e webhooks.
- **[Kadu](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kadu/README.pt-BR.md)** (`kadu`): Tarefas, execuções, pendências, agendamentos, ambientes, webhooks e uso.
- **[Documentação](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-docs/README.pt-BR.md)** (`kobana-docs`): A documentação de cada produto Kobana e do Kobana CLI, para o seu agente pesquisar.

## Links

- **Site**: https://www.kobana.com.br/produtos/gateway-bancario
- **Documentação**: https://docs.banking.kobana.com.br/pt
- **API**: https://docs.banking.kobana.com.br/pt/api/overview/introduction
- **MCP**: https://docs.banking.kobana.com.br/pt/mcp/overview/introduction
- **CLI**: https://docs.banking.kobana.com.br/pt/cli/overview/introduction
- **Privacidade**: https://www.kobana.com.br/privacidade
- **Termos de uso**: https://www.kobana.com.br/termos

## Licença

[MIT](https://github.com/universokobana/kobana-agent-marketplace/blob/main/LICENSE). Kobana e o logo da Kobana são marcas da Kobana.

> Esta pasta é gerada a partir do `catalog.json` e de `src/` do repositório. Não edite à mão.
