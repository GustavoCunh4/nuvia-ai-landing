# Wireframe (baixa fidelidade) — Nuvia

Wireframe textual/estrutural aprovado antes do início da codificação, usado como referência para o HTML/CSS.

```
┌─────────────────────────────────────────────┐
│ [Logo Nuvia]   Como funciona  Funcionalidades│
│                 Depoimentos    [Agendar demo]│
├─────────────────────────────────────────────┤
│  EYEBROW: ATENDIMENTO COM IA                 │
│  H1: Responda seus clientes em segundos,     │
│      24 horas por dia                        │   [ilustração
│  parágrafo de apoio                          │    chat/IA]
│  [Agendar demonstração] [Ver como funciona]  │
│  • sem cartão de crédito • setup em 1 dia    │
├─────────────────────────────────────────────┤
│  COMO FUNCIONA                               │
│  [1. Conecte] → [2. Treine] → [3. Atenda]    │
├─────────────────────────────────────────────┤
│  FUNCIONALIDADES                             │
│  [card] [card] [card] [card]                 │
├─────────────────────────────────────────────┤
│  DEPOIMENTOS                                 │
│  [quote] [quote] [quote]                     │
├─────────────────────────────────────────────┤
│  AGENDAR DEMONSTRAÇÃO                        │
│  texto + benefícios        [form: nome,      │
│                               e-mail, empresa,│
│                               porte, envio]   │
├─────────────────────────────────────────────┤
│  RODAPÉ: logo · contato · redes · copyright  │
└─────────────────────────────────────────────┘
```

## Decisões de layout
- Mobile-first: no mobile, menu vira "hambúrguer"; no desktop (≥720px), navegação em linha.
- Etapas de "Como funciona" em coluna única no mobile, em linha no desktop.
- Cards de funcionalidades em coluna única no mobile, 2 colunas em tablet, 4 em desktop.
- Formulário de demonstração fica ao lado do texto de benefícios em telas largas, e empilhado no mobile.
- CTA de "Agendar demonstração" sempre visível no cabeçalho (sticky) para reduzir fricção.
