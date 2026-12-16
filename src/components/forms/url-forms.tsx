"use client";

/**
 * Versões dos formulários que leem valores iniciais do endereço (URL).
 *
 * O Next.js 16 mantém as páginas visitadas montadas (React <Activity>).
 * Ler os parâmetros no browser com `useSearchParams` garante que o valor
 * inicial acompanha sempre o URL atual; a `key` cria um formulário novo
 * quando esse valor muda. Devem ser usados dentro de <Suspense>.
 */
import { useSearchParams } from "next/navigation";
import type { Category, Location } from "@/lib/data/types";
import { AuthForm } from "./auth-form";
import { QuoteForm } from "./quote-form";

export function QuoteFormFromUrl({
  categories,
  locations,
}: {
  categories: Category[];
  locations: Location[];
}) {
  const slug = useSearchParams().get("categoria") ?? "";
  const defaultCategory = categories.some((c) => c.slug === slug) ? slug : "";
  return (
    <QuoteForm
      key={defaultCategory}
      categories={categories}
      locations={locations}
      defaultCategory={defaultCategory}
    />
  );
}

export function RegisterFormFromUrl() {
  const defaultType = useSearchParams().get("tipo") === "business" ? "business" : "cliente";
  return <AuthForm key={defaultType} mode="registar" defaultType={defaultType} />;
}
