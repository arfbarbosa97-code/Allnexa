/** Configuração geral do site Allnexa. */
export const siteConfig = {
  name: "Allnexa",
  businessName: "Allnexa Business",
  slogan: "Descobre. Marca. Contrata.",
  description:
    "A plataforma nacional que liga consumidores, empresas e profissionais independentes: marcações de serviços, oportunidades de última hora e pedidos de orçamento.",
  locale: "pt-PT",
  copyrightYear: 2026,
} as const;

/**
 * Modo de demonstração. Enquanto estiver ativo, todos os dados são
 * fictícios e nenhum formulário envia ou guarda informação.
 */
export const DEMO_MODE = true;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Categorias", href: "/#categorias" },
  { label: "Oportunidades", href: "/#oportunidades" },
  { label: "Profissionais", href: "/#profissionais" },
  { label: "Pedir orçamento", href: "/orcamento" },
];
