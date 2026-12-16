/**
 * Camada de acesso a dados da Allnexa.
 *
 * Nesta fase devolve apenas DADOS DE DEMONSTRAÇÃO guardados em memória.
 * As funções são assíncronas de propósito: quando o Supabase for
 * integrado, basta substituir a implementação interna por consultas à
 * base de dados, sem alterar os componentes que as usam.
 */
import { categories } from "./demo/categories";
import { locations } from "./demo/locations";
import { opportunities } from "./demo/opportunities";
import { providers } from "./demo/providers";
import type {
  Category,
  Location,
  Opportunity,
  Provider,
  SearchFilters,
} from "./types";
import { normalize } from "../utils";

export type * from "./types";

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getLocations(): Promise<Location[]> {
  return locations;
}

export async function getOpportunities(): Promise<Opportunity[]> {
  return opportunities;
}

export async function getFeaturedProviders(): Promise<Provider[]> {
  return providers.filter((p) => p.verified).slice(0, 6);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

/** Verifica se um texto livre corresponde a um conjunto de campos. */
function matchesQuery(query: string, fields: string[]): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = normalize(fields.join(" "));
  return terms.every((term) => haystack.includes(term));
}

function categoryName(slug: string): string {
  return getCategoryBySlug(slug)?.name ?? "";
}

/** Pesquisa síncrona sobre listas — reutilizável e fácil de testar. */
export function filterProviders(list: Provider[], filters: SearchFilters): Provider[] {
  return list.filter(
    (p) =>
      (!filters.category || p.categorySlug === filters.category) &&
      (!filters.location || p.locationSlug === filters.location) &&
      matchesQuery(filters.query ?? "", [
        p.name,
        p.description,
        p.city,
        categoryName(p.categorySlug),
        ...p.services,
      ]),
  );
}

export function filterOpportunities(
  list: Opportunity[],
  filters: SearchFilters,
): Opportunity[] {
  return list.filter(
    (o) =>
      (!filters.category || o.categorySlug === filters.category) &&
      (!filters.location || o.locationSlug === filters.location) &&
      matchesQuery(filters.query ?? "", [
        o.title,
        o.providerName,
        o.city,
        categoryName(o.categorySlug),
      ]),
  );
}

export async function searchCatalog(filters: SearchFilters) {
  return {
    providers: filterProviders(providers, filters),
    opportunities: filterOpportunities(opportunities, filters),
  };
}
