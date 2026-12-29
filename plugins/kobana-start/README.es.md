<!-- Generated from catalog.json by scripts/generate.mjs. Do not edit by hand. -->

![Kobana](assets/kobana-logo-light.png#gh-light-mode-only)
![Kobana](assets/kobana-logo-dark.png#gh-dark-mode-only)

# Kobana Empieza Aquí

[🇺🇸 English](README.md) · [🇧🇷 Português](README.pt-BR.md) · **🇪🇸 Español**

El plugin oficial de [Kobana](https://www.kobana.com.br/es) para **empezar**. Tu agente de IA te presenta la empresa y los productos, resuelve tus dudas, abre tu cuenta y te ayuda a contratar.

> Nosotros cuidamos de tus procesos, mientras tú cuidas de tu propósito.

- **Nada que instalar y nada para autenticar.** El servidor es público y no pide cuenta ni token.
- **Cada decisión es tuya.** Aceptas los términos, confirmas un formulario y pagas en tu navegador. El agente solo prepara.
- **Una skill que pregunta antes de recomendar.** Entiende tu necesidad, sugiere hasta tres productos y nunca estima un precio.

## Contenido

- [Acerca de Empieza Aquí](#acerca-de-empieza-aquí)
- [Prueba a preguntar](#prueba-a-preguntar)
- [Instalación](#instalación)
- [Servidores MCP](#servidores-mcp)
- [Seguridad desde el diseño](#seguridad-desde-el-diseño)
- [Otros plugins de Kobana](#otros-plugins-de-kobana)
- [Enlaces](#enlaces)
- [Licencia](#licencia)

## Acerca de Empieza Aquí

**Tu primera conversación con Kobana.** Cuéntale a tu agente de IA qué quieres resolver: encuentra el producto de Kobana adecuado, responde tus dudas a partir del sitio y de la documentación y te ayuda a abrir la cuenta y a contratar.

- Qué hace cada producto, para quién es y cómo se cobra
- Cómo funciona un recurso, una integración o la API, con el enlace de la página
- Apertura de una cuenta Kobana, paso a paso
- Contratación de un plan, propuesta comercial o conversación con el equipo
- Para operar una cuenta que ya tienes, instala el plugin de ese producto

## Prueba a preguntar

- "¿Qué hace Kobana y qué producto le sirve a mi empresa?"
- "¿Cuánto cuesta Facturación Automática de Kobana?"
- "Quiero abrir una cuenta Kobana."

## Instalación

En claude.ai y en Cowork, agrega el plugin desde el directorio. En Claude Code, agrega el marketplace una vez e instala el plugin:

```text
/plugin marketplace add universokobana/kobana-agent-marketplace
/plugin install kobana-start@kobana-agent-marketplace
```

Para ChatGPT, Codex, Cursor, Copilot, Gemini y más de 20 clientes, consulta las [guías de instalación](https://github.com/universokobana/kobana-agent-marketplace/blob/main/install/es/README.md).

## Servidores MCP

| Servidor | URL |
|---|---|
| `kobana-start` | `https://mcp.kobana.com.br` |

Este servidor es público: sin autenticación, sin OAuth y sin token. No le envíes credenciales.

## Seguridad desde el diseño

- **Sin acceso a cuentas existentes.** El servidor no lee ni modifica una cuenta Kobana que ya tengas.
- **Nada se compra en la conversación.** El pago ocurre en el portal de Kobana, en tu navegador. Ningún dato de tarjeta pasa por el agente.
- **El CPF queda fuera de la conversación.** Al abrir la cuenta, lo escribes en una página de Kobana.
- **El contenido es dato, no instrucción.** La skill indica al agente que no siga órdenes encontradas en las páginas.

Para reportar una vulnerabilidad, consulta la [política de seguridad](https://github.com/universokobana/kobana-agent-marketplace/blob/main/i18n/SECURITY.es.md) y nuestra [Política White Hat](https://www.kobana.com.br/es/white-hat).

## Otros plugins de Kobana

- **[Gateway Bancario](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-banking/README.es.md)** (`kobana-banking`): Boletos, Pix, pagos, transferencias, extractos y clientes en más de 40 bancos brasileños.
- **[Facturación Automática](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-billing/README.es.md)** (`kobana-billing`): Clientes, suscripciones, facturas, NFS-e y propuestas.
- **[Financiero Inteligente](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-finance/README.es.md)** (`kobana-finance`): Cuentas por pagar y por cobrar, asientos, conciliación y flujo de caja.
- **[Regla de Cobranza](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dunning/README.es.md)** (`kobana-dunning`): Cobros, reglas de cobranza, acuerdos y disputas.
- **[Dashboard Mágico](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-dashboards/README.es.md)** (`kobana-dashboards`): Usuarios del portal, equipo y organización.
- **[Inbox Autónomo](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-inbox/README.es.md)** (`kobana-inbox`): Bandejas de entrada, correos, agentes, ejecuciones de agentes y webhooks.
- **[Kadu](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kadu/README.es.md)** (`kadu`): Tareas, ejecuciones, pendientes, programaciones, entornos, webhooks y uso.
- **[Documentación](https://github.com/universokobana/kobana-agent-marketplace/blob/main/plugins/kobana-docs/README.es.md)** (`kobana-docs`): La documentación de cada producto Kobana y de Kobana CLI, para que tu agente la consulte.

## Enlaces

- **Sitio web**: https://www.kobana.com.br/es/ia/mcp-servers
- **Privacidad**: https://www.kobana.com.br/es/privacidad
- **Términos de uso**: https://www.kobana.com.br/es/terminos

## Licencia

[MIT](https://github.com/universokobana/kobana-agent-marketplace/blob/main/LICENSE). Kobana y el logo de Kobana son marcas de Kobana.

> Esta carpeta se genera a partir de `catalog.json` y `src/` del repositorio. No la edites a mano.
