import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/quote-form";
import { Container } from "@/components/ui/container";
import { getCategories, getCategoryBySlug, getLocations } from "@/lib/data";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Pedir orçamento" };

async function QuoteFormWithDefaults({
  searchParams,
}: Pick<PageProps<"/orcamento">, "searchParams">) {
  const [params, categories, locations] = await Promise.all([
    searchParams,
    getCategories(),
    getLocations(),
  ]);
  const slug = readParam(params, "categoria");
  const defaultCategory = getCategoryBySlug(slug) ? slug : "";
  return <QuoteForm categories={categories} locations={locations} defaultCategory={defaultCategory} />;
}

export default async function QuotePage({ searchParams }: PageProps<"/orcamento">) {
  const [categories, locations] = await Promise.all([getCategories(), getLocations()]);

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-medium text-gold-dark">Pedido de orçamento</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Diz-nos o que precisas
        </h1>
        <p className="mt-3 text-muted">
          Descreve o serviço e recebe propostas de profissionais e empresas da tua zona.
          É gratuito e sem compromisso.
        </p>
        <div className="mt-10 rounded-3xl border border-line p-6 sm:p-8">
          <Suspense fallback={<QuoteForm categories={categories} locations={locations} />}>
            <QuoteFormWithDefaults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </Container>
  );
}
