# Allnexa

**Descobre. Marca. Contrata.**

A Allnexa é uma plataforma digital de âmbito nacional que liga consumidores, empresas e
profissionais independentes através de três vertentes:

1. **Marcações de serviços**
2. **Oportunidades, promoções e vagas de última hora**
3. **Prestação de serviços e pedidos de orçamento**

> **Estado atual: protótipo de demonstração (fase 1).**
> Todos os profissionais, empresas, preços e vagas são **fictícios**. Não existem pagamentos
> reais, autenticação real nem base de dados de produção. Os formulários não enviam nem guardam dados.

---

## Áreas da plataforma

| Área | Público | Rota | Estado |
| --- | --- | --- | --- |
| Allnexa | Consumidores | `/` | Página inicial, pesquisa, pedido de orçamento, registo e entrada (demonstração) |
| Allnexa Business | Empresas e profissionais independentes | `/business` | Página de apresentação + registo Business (demonstração) |
| Administração | Gestão interna (privada) | `/admin` | Marcador com os módulos previstos; sem dados, sem ligação pública |

### Páginas disponíveis

| Rota | Descrição |
| --- | --- |
| `/` | Página de boas-vindas: logótipo, slogan, pesquisa com localização, categorias, oportunidades de última hora, profissionais e empresas, como funciona, pedido de orçamento e Allnexa Business |
| `/pesquisa` | Resultados de pesquisa (parâmetros `q`, `local`, `categoria`) sobre os dados de demonstração |
| `/orcamento` | Formulário de pedido de orçamento (aceita `?categoria=`) |
| `/entrar` | Início de sessão (simulado) |
| `/registar` | Criação de conta Cliente ou Business (aceita `?tipo=business`) |
| `/business` | Apresentação da Allnexa Business |
| `/admin` | Área de administração (marcador, não indexada) |

---

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- TypeScript (modo estrito)
- Tailwind CSS 4
- [Lucide Icons](https://lucide.dev) (`lucide-react`)
- Tipografia Inter (via `next/font`, alojada pelo próprio site)
- Testes: Vitest + Testing Library (jsdom)
- Qualidade: ESLint (`eslint-config-next`)

Todas as ferramentas são gratuitas e de código aberto.

---

## Pré-visualizar a aplicação

### Requisitos

- [Node.js](https://nodejs.org) 20.9 ou superior (recomendado: 22 LTS)

### Passos

```bash
npm install        # instala as dependências (apenas na primeira vez)
npm run dev        # inicia o servidor de desenvolvimento
```

Depois abre <http://localhost:3000> no navegador.

### Comandos disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com recarregamento automático |
| `npm run build` | Compila a versão de produção |
| `npm start` | Executa a versão de produção (depois do `build`) |
| `npm run lint` | Verifica a qualidade do código (ESLint) |
| `npm run typecheck` | Verifica os tipos TypeScript |
| `npm test` | Executa os testes automáticos |
| `npm run check` | Executa lint, tipos e testes de uma vez |

---

## Estrutura do projeto

```
src/
├── app/                      # Rotas (App Router)
│   ├── layout.tsx            # Layout raiz: Inter, metadados, idioma pt-PT
│   ├── globals.css           # Tokens de design (cores da marca)
│   ├── icon.svg              # Ícone do site
│   ├── not-found.tsx         # Página 404
│   ├── (site)/               # Área pública (cabeçalho + rodapé)
│   │   ├── page.tsx          # Página inicial
│   │   ├── pesquisa/         # Resultados de pesquisa
│   │   ├── orcamento/        # Pedido de orçamento
│   │   ├── entrar/           # Início de sessão
│   │   ├── registar/         # Registo
│   │   └── business/         # Allnexa Business
│   └── admin/                # Administração (layout próprio)
├── components/
│   ├── brand/                # Logótipo
│   ├── layout/               # Cabeçalho, menu móvel, rodapé, aviso de demonstração
│   ├── ui/                   # Botões, etiquetas, campos, contentores, ícones
│   ├── home/                 # Secções da página inicial e cartões
│   ├── search/               # Barra e resultados de pesquisa
│   └── forms/                # Formulários (orçamento, autenticação)
└── lib/
    ├── config/site.ts        # Nome, slogan, navegação, DEMO_MODE
    ├── data/                 # Camada de dados
    │   ├── types.ts          # Tipos de domínio
    │   ├── index.ts          # Funções de acesso (getCategories, searchCatalog…)
    │   └── demo/             # Dados fictícios
    ├── format.ts             # Formatação de preços e classificações
    ├── search-params.ts      # Validação de parâmetros do URL
    └── utils.ts
tests/                        # Testes automáticos (unit + componentes)
```

---

## Identidade visual

| Token Tailwind | Cor | Utilização |
| --- | --- | --- |
| `ink` | `#1F2937` preto suave | Texto principal, botões primários |
| `gold` | `#B38A61` bege dourado | Logótipo ("nexa"), ícones, contornos, botões com texto preto |
| `gold-dark` | `#8A6643` | Texto dourado pequeno (variante acessível do bege dourado) |
| `sand` | `#F8F6F2` bege claro | Fundos de secção |
| `line` | `#E5E7EB` cinzento claro | Linhas e contornos |
| `muted` | `#6B7280` cinzento escuro | Texto secundário sobre branco |

O bege dourado `#B38A61` tem contraste de 3,1:1 sobre branco, insuficiente para texto pequeno
segundo as regras de acessibilidade WCAG AA (mínimo 4,5:1). Por isso foi criado o tom `gold-dark`
(5,2:1) para textos e mantido o `gold` para elementos gráficos e títulos grandes.

---

## Próximas fases (preparadas, não implementadas)

- **Supabase** — base de dados e autenticação. A camada `src/lib/data/index.ts` já expõe funções
  assíncronas; basta substituir a implementação de demonstração por consultas.
- **Stripe Connect** — pagamentos e sinais de reserva para contas Business.
- **Vercel** — alojamento. O projeto compila sem configuração adicional.

As variáveis de ambiente futuras estão descritas em `.env.example`. **Nesta fase não é necessária
qualquer chave.**

---

## Segurança

- Cabeçalhos de segurança HTTP definidos em `next.config.ts`.
- Parâmetros do URL validados contra listas conhecidas (`src/lib/search-params.ts`).
- Sem segredos no código; `.env*` ignorado pelo Git (exceto `.env.example`).
- Site marcado como `noindex` enquanto for protótipo.
