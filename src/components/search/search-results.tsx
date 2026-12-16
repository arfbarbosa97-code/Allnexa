import { SearchX } from "lucide-react";
import Link from "next/link";
import { OpportunityCard } from "@/components/home/opportunity-card";
import { ProviderCard } from "@/components/home/provider-card";
import { ButtonLink } from "@/components/ui/button";
import {
  getCategories,
  getCategoryBySlug,
  getLocationBySlug,
  getLocations,
  searchCatalog,
} from "@/lib/data";
import { parseSearchFilters } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";

function buildHref(params: { q?: string; local?: string; categoria?: string }) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return query ? `/pesquisa?${query}` : "/pesquisa";
}

export async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filters = parseSearchFilters(await searchParams);
  const [categories, locations, results] = await Promise.all([
    getCategories(),
    getLocations(),
    searchCatalog(filters),
  ]);

  const category = filters.category ? getCategoryBySlug(filters.category) : undefined;
  const location = filters.location ? getLocationBySlug(filters.location) : undefined;
  const total = results.providers.length + results.opportunities.length;

  const summary = [
    filters.query && `“${filters.query}”`,
    category?.name,
    location ? `em ${location.name}` : "em todo o país",
  ]
    .filter(Boolean)
    .join(" · ");

  const chip = (active: boolean) =>
    cn(
      "whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition-colors",
      active ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink",
    );

  return (
    <div className="mt-8">
      <SearchBar
        key={`${filters.query ?? ""}|${filters.location ?? ""}|${filters.category ?? ""}`}
        locations={locations}
        idPrefix="resultados-pesquisa"
        defaultQuery={filters.query}
        defaultLocation={filters.location}
        category={filters.category}
      />

      <nav aria-label="Filtrar por categoria" className="mt-6 -mx-4 overflow-x-auto px-4 lg:mx-0 lg:overflow-visible lg:px-0">
        <ul className="flex gap-2 pb-2 lg:flex-wrap">
          <li>
            <Link
              href={buildHref({ q: filters.query, local: filters.location })}
              className={chip(!filters.category)}
              aria-current={!filters.category ? "page" : undefined}
            >
              Todas
            </Link>
          </li>
          {categories.map((item) => (
            <li key={item.slug}>
              <Link
                href={buildHref({ q: filters.query, local: filters.location, categoria: item.slug })}
                className={chip(filters.category === item.slug)}
                aria-current={filters.category === item.slug ? "page" : undefined}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <p role="status" className="mt-6 text-sm text-muted">
        {total === 1 ? "1 resultado" : `${total} resultados`} · {summary}
      </p>

      {total === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-line px-6 py-14 text-center">
          <SearchX className="size-10 text-gold" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-semibold text-ink">Sem resultados para esta pesquisa</h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            Experimenta outros termos ou outra localização. Também podes descrever o que
            precisas e pedir orçamentos a profissionais.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/pesquisa" variant="secondary">
              Limpar filtros
            </ButtonLink>
            <ButtonLink href="/orcamento">Pedir orçamento</ButtonLink>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {results.opportunities.length > 0 && (
            <section aria-labelledby="res-oportunidades">
              <h2 id="res-oportunidades" className="mb-4 text-xl font-semibold text-ink">
                Oportunidades de última hora
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.opportunities.map((opportunity) => (
                  <li key={opportunity.id}>
                    <OpportunityCard opportunity={opportunity} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {results.providers.length > 0 && (
            <section aria-labelledby="res-profissionais">
              <h2 id="res-profissionais" className="mb-4 text-xl font-semibold text-ink">
                Profissionais e empresas
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.providers.map((provider) => (
                  <li key={provider.id}>
                    <ProviderCard provider={provider} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
