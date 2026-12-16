# CLAUDE.md — Guia para assistentes de IA no projeto Allnexa

@AGENTS.md

## Contexto

- Allnexa: plataforma nacional (Portugal) que liga consumidores, empresas e profissionais
  independentes. Slogan: **"Descobre. Marca. Contrata."**
- Três vertentes: marcações de serviços; oportunidades/promoções/vagas de última hora;
  prestação de serviços e pedidos de orçamento.
- Três áreas: **Allnexa** (consumidores, `/`), **Allnexa Business** (empresas e profissionais,
  `/business`), **Administração** (privada, `/admin`).
- O responsável do projeto **não tem conhecimentos de programação**: executar as tarefas
  técnicas de forma autónoma e explicar em **português de Portugal** apenas o que exigir a
  sua intervenção.

## Regras obrigatórias

- Todo o texto da interface em **português de Portugal** (tu informal: "Descobre", "Marca",
  "pede"; nunca "você"/brasileirismos: usar "ecrã", "telemóvel", "registar", "palavra-passe").
- O nome escreve-se sempre **Allnexa** (A maiúsculo). Logótipo: "All" `text-ink`, "nexa" `text-gold`
  — usar o componente `Logo`.
- **Fase atual = demonstração**: sem pagamentos reais, sem autenticação real, sem base de dados
  de produção. Dados fictícios têm `isDemo: true` e são mostrados com `DemoBadge`/`DemoBanner`.
- **Não contratar serviços pagos nem pedir chaves de acesso** sem autorização explícita.
- Nunca trabalhar diretamente na branch `main`; usar branches de desenvolvimento.
- Nunca colocar segredos no código. Variáveis novas documentam-se em `.env.example` (sem valores).

## Design

- Minimalista, moderno, elegante. Fundo branco predominante. **Sem degradês**, sem sombras
  excessivas, sem decoração desnecessária. Contornos finos (`border-line`) em vez de sombras.
- Tipografia Inter (`next/font/google`, variável `--font-inter`).
- Usar só os tokens definidos em `src/app/globals.css`: `ink`, `gold`, `gold-dark`, `sand`,
  `line`, `muted`. Não usar hexadecimais soltos.
- `gold` **não** serve para texto pequeno (contraste 3,1:1). Para texto dourado usar `gold-dark`.
  Botão dourado: `bg-gold text-ink` (variante `accent`).
- Ícones: `lucide-react`, sempre com `aria-hidden="true"` quando decorativos.
- Cantos: `rounded-2xl` em cartões, `rounded-full` em botões e etiquetas.

## Arquitetura

- Next.js 16 App Router com `cacheComponents` + `partialPrefetching` ativos. Consequências:
  - Ler `searchParams`, `cookies()`, `headers()` ou dados dinâmicos **dentro de `<Suspense>`**
    (ver `src/app/(site)/pesquisa/page.tsx`).
  - Valores iniciais de formulários vindos do URL: ler no browser com `useSearchParams` e dar
    uma `key` ao formulário (ver `src/components/forms/url-forms.tsx`); caso contrário, uma página
    reaproveitada mostra valores antigos.
  - Não usar `new Date()`/`Date.now()` em Server Components fora de Suspense/`use cache`.
  - Componentes ficam montados (React `<Activity>`) entre navegações: estado de menus e
    formulários pode persistir; fechar menus no clique dos links.
  - As páginas escondidas continuam no DOM: **nunca usar IDs fixos em campos**. Usar `useId()`
    em Client Components ou um prefixo único por página (ex.: `idPrefix` do `SearchBar`).
- Ler a documentação em `node_modules/next/dist/docs/` antes de usar APIs do Next.js.
- Server Components por omissão; `"use client"` só onde há interatividade
  (`mobile-menu`, `forms/*`).
- Dados: aceder **sempre** através de `src/lib/data/index.ts` (funções assíncronas). Ao integrar
  Supabase, trocar a implementação interna sem alterar componentes. Tipos em `src/lib/data/types.ts`.
- Validar todo o input do utilizador (ver `src/lib/search-params.ts`).
- Componentes reutilizáveis em `src/components/ui`; secções específicas por domínio
  (`home`, `search`, `forms`, `layout`, `brand`).
- Alias de importação: `@/` → `src/`.

## Acessibilidade

- Etiquetas (`<label>`) em todos os campos; `aria-describedby` para dicas.
- Navegação por teclado: ligação "Saltar para o conteúdo", foco visível, Escape fecha o menu.
- Contraste mínimo WCAG AA. Mensagens de estado com `role="status"`.
- Idioma do documento: `pt-PT`.

## Comandos

```bash
npm run dev        # desenvolvimento (http://localhost:3000)
npm run build      # compilação de produção
npm run lint       # ESLint
npm run typecheck  # gera tipos de rotas + tsc
npm test           # Vitest
npm run check      # lint + typecheck + testes
```

Antes de cada commit: `npm run check` e `npm run build` devem passar.

## Integrações futuras (não implementadas)

- Supabase (base de dados + Auth), Stripe Connect (pagamentos Business), Vercel (alojamento).
- Variáveis previstas em `.env.example`. A CSP completa será definida em `next.config.ts`
  quando estes domínios forem conhecidos.
