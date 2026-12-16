import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/lib/config/site";

const columns = [
  {
    title: "Explorar",
    links: [
      { label: "Categorias", href: "/#categorias" },
      { label: "Oportunidades", href: "/#oportunidades" },
      { label: "Profissionais e empresas", href: "/#profissionais" },
      { label: "Pesquisar serviços", href: "/pesquisa" },
    ],
  },
  {
    title: "Clientes",
    links: [
      { label: "Pedir orçamento", href: "/orcamento" },
      { label: "Criar conta", href: "/registar" },
      { label: "Entrar", href: "/entrar" },
    ],
  },
  {
    title: "Allnexa Business",
    links: [
      { label: "Conhecer a Allnexa Business", href: "/business" },
      { label: "Registar o meu negócio", href: "/registar?tipo=business" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted">{siteConfig.slogan}</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold text-ink">{column.title}</h2>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted sm:px-6 lg:px-8">
          © {siteConfig.copyrightYear} {siteConfig.name}. Protótipo em desenvolvimento —
          os dados apresentados são fictícios e servem apenas para demonstração.
        </p>
      </div>
    </footer>
  );
}
