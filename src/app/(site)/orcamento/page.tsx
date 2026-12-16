import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/quote-form";
import { QuoteFormFromUrl } from "@/components/forms/url-forms";
import { Container } from "@/components/ui/container";
import { getCategories, getLocations } from "@/lib/data";

export const metadata: Metadata = { title: "Pedir orçamento" };

export default async function QuotePage() {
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
          {/* A categoria pode vir do URL (?categoria=...), lida no browser. */}
          <Suspense fallback={<QuoteForm categories={categories} locations={locations} />}>
            <QuoteFormFromUrl categories={categories} locations={locations} />
          </Suspense>
        </div>
      </div>
    </Container>
  );
}
