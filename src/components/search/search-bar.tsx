import Form from "next/form";
import { MapPin, Search } from "lucide-react";
import type { Location } from "@/lib/data/types";
import { cn } from "@/lib/utils";

/**
 * Barra de pesquisa de serviços com seleção de localização.
 * Funciona sem JavaScript (formulário GET para /pesquisa) e usa
 * navegação no cliente quando o JavaScript está disponível.
 */
export function SearchBar({
  locations,
  defaultQuery = "",
  defaultLocation = "",
  category,
  idPrefix,
  className,
}: {
  locations: Location[];
  defaultQuery?: string;
  defaultLocation?: string;
  category?: string;
  /** Prefixo único por página (as páginas escondidas continuam no DOM). */
  idPrefix: string;
  className?: string;
}) {
  return (
    <Form
      action="/pesquisa"
      role="search"
      aria-label="Pesquisar serviços"
      className={cn(
        "flex w-full flex-col gap-2 rounded-2xl border border-line bg-white p-2 md:flex-row md:items-center md:gap-0 md:rounded-full",
        className,
      )}
    >
      <div className="relative flex-1">
        <label htmlFor={`${idPrefix}-q`} className="sr-only">
          O que procuras?
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id={`${idPrefix}-q`}
          name="q"
          type="search"
          defaultValue={defaultQuery}
          placeholder="Serviço, profissional ou empresa"
          autoComplete="off"
          maxLength={100}
          className="h-12 w-full rounded-full bg-transparent pl-12 pr-4 text-sm text-ink placeholder:text-muted md:text-base"
        />
      </div>

      <div className="relative md:w-64 md:border-l md:border-line">
        <label htmlFor={`${idPrefix}-local`} className="sr-only">
          Localização
        </label>
        <MapPin
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gold"
          aria-hidden="true"
        />
        <select
          id={`${idPrefix}-local`}
          name="local"
          defaultValue={defaultLocation}
          className="h-12 w-full appearance-auto rounded-full bg-transparent pl-12 pr-4 text-sm text-ink md:text-base"
        >
          <option value="">Todo o país</option>
          {locations.map((location) => (
            <option key={location.slug} value={location.slug}>
              {location.name}
            </option>
          ))}
        </select>
      </div>

      {category && <input type="hidden" name="categoria" value={category} />}

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/85 md:text-base"
      >
        <Search className="size-4 md:hidden" aria-hidden="true" />
        Pesquisar
      </button>
    </Form>
  );
}
