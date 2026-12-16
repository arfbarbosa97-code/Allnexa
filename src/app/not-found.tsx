import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="flex flex-1 items-center justify-center px-4 py-24 text-center">
        <div>
          <p className="text-sm font-medium text-gold-dark">Erro 404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Página não encontrada</h1>
          <p className="mt-3 text-muted">A página que procuras não existe ou foi movida.</p>
          <ButtonLink href="/" className="mt-8">
            Voltar à página inicial
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
