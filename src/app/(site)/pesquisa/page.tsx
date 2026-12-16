import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { SearchResults } from "@/components/search/search-results";

export const metadata: Metadata = {
  title: "Pesquisar serviços",
};

export default function SearchPage({ searchParams }: PageProps<"/pesquisa">) {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">Pesquisar serviços</h1>
      <p className="mt-2 text-muted">
        Resultados de demonstração — os perfis e oportunidades são fictícios.
      </p>
      <Suspense
        fallback={
          <p role="status" className="mt-10 text-sm text-muted">
            A carregar resultados…
          </p>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
