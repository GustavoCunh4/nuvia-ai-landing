# Nuvia — Landing Page

Landing page fictícia desenvolvida como estudo de caso para a atividade prática de gestão ágil com Kanban.

**Projeto**: Nuvia (fictícia) — SaaS de atendimento ao cliente com IA para pequenas empresas, integrando WhatsApp, Instagram e site em um único painel de conversas.

## Como rodar

Não há build nem dependências. Basta abrir `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
npx serve .
```

## Estrutura

- `index.html` — marcação semântica da página (Hero, Como funciona, Funcionalidades, Depoimentos, Formulário de demonstração)
- `styles.css` — estilos mobile-first, responsivo, tokens de cor em `:root`
- `script.js` — menu mobile e validação client-side do formulário
- `docs/` — pesquisa/planejamento e wireframe que precederam a codificação

## Acessibilidade

- Skip link para o conteúdo principal
- Contraste de texto ≥ 4.5:1 nas cores base
- Foco visível (`:focus-visible`) em todos os elementos interativos
- Labels associadas a todos os campos do formulário
- Navegação 100% operável via teclado

## Gestão do projeto

O desenvolvimento foi conduzido com um board Kanban (To Do / In Progress / Done, WIP limit = 2 na coluna In Progress). As tarefas estão registradas como *issues* neste repositório.
