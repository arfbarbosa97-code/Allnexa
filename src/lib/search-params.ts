import { getCategoryBySlug, getLocationBySlug } from "@/lib/data";
import type { SearchFilters } from "@/lib/data/types";

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

/**
 * Converte parâmetros do URL em filtros validados.
 * Valores desconhecidos são ignorados (nunca confiar no input do utilizador).
 */
export function parseSearchFilters(params: RawParams): SearchFilters {
  const query = first(params.q).slice(0, 100);
  const location = first(params.local);
  const category = first(params.categoria);

  return {
    query: query || undefined,
    location: getLocationBySlug(location) ? location : undefined,
    category: getCategoryBySlug(category) ? category : undefined,
  };
}

/** Lê um único valor de texto de um parâmetro do URL. */
export function readParam(params: RawParams, key: string): string {
  return first(params[key]);
}
