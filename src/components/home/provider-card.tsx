import { BadgeCheck, Building2, MapPin, Star, User } from "lucide-react";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getCategoryBySlug } from "@/lib/data";
import type { Provider } from "@/lib/data/types";
import { formatPrice, formatRating } from "@/lib/format";

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ProviderCard({ provider }: { provider: Provider }) {
  const category = getCategoryBySlug(provider.categorySlug);
  const isCompany = provider.type === "empresa";
  const TypeIcon = isCompany ? Building2 : User;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-gold">
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sand text-sm font-semibold text-gold-dark"
        >
          {initials(provider.name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-base font-semibold text-ink">
              <span className="truncate">{provider.name}</span>
              {provider.verified && (
                <BadgeCheck className="size-4 shrink-0 text-gold" aria-label="Perfil verificado" role="img" />
              )}
            </h3>
            <DemoBadge className="shrink-0" />
          </div>
          <p className="mt-0.5 text-sm text-muted">{category?.name}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink">{provider.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>
          <TypeIcon className="size-3.5" aria-hidden="true" />
          {isCompany ? "Empresa" : "Profissional independente"}
        </Badge>
        {provider.acceptsQuotes && <Badge tone="gold">Aceita pedidos de orçamento</Badge>}
      </div>

      <div className="mt-auto pt-5">
      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <div className="flex items-center gap-3 text-ink">
          <span className="flex items-center gap-1">
            <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
            <span className="font-medium">{formatRating(provider.rating)}</span>
            <span className="text-muted">({provider.reviewCount})</span>
            <span className="sr-only">avaliações</span>
          </span>
          <span className="flex items-center gap-1 text-muted">
            <MapPin className="size-4" aria-hidden="true" />
            {provider.city}
          </span>
        </div>
        <span className="text-muted">
          {provider.startingPrice !== null
            ? `Desde ${formatPrice(provider.startingPrice)}`
            : "Sob orçamento"}
        </span>
      </div>

      <ButtonLink
        href={provider.acceptsQuotes ? `/orcamento?categoria=${provider.categorySlug}` : "/entrar"}
        variant="secondary"
        size="sm"
        className="mt-4 w-full"
        aria-label={`${provider.acceptsQuotes ? "Pedir orçamento a" : "Marcar com"} ${provider.name}`}
      >
        {provider.acceptsQuotes ? "Pedir orçamento" : "Marcar serviço"}
      </ButtonLink>
      </div>
    </article>
  );
}
