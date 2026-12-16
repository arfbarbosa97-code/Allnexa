import { Clock, MapPin } from "lucide-react";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getCategoryBySlug } from "@/lib/data";
import type { Opportunity } from "@/lib/data/types";
import { discountPercent, formatPrice } from "@/lib/format";

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const discount = discountPercent(opportunity.originalPrice, opportunity.price);
  const category = getCategoryBySlug(opportunity.categorySlug);
  const lastSpot = opportunity.spotsLeft === 1;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-gold">
      <div className="flex items-center justify-between gap-2">
        <Badge tone={opportunity.kind === "vaga" ? "ink" : "gold"}>
          {opportunity.kind === "vaga" ? "Vaga de última hora" : "Promoção"}
        </Badge>
        <DemoBadge />
      </div>

      <h3 className="mt-4 text-base font-semibold text-ink">{opportunity.title}</h3>
      <p className="mt-1 text-sm text-muted">
        {opportunity.providerName}
        {category && <> · {category.name}</>}
      </p>

      <ul className="mt-4 space-y-1.5 text-sm text-ink">
        <li className="flex items-center gap-2">
          <Clock className="size-4 text-gold" aria-hidden="true" />
          {opportunity.whenLabel}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-4 text-gold" aria-hidden="true" />
          {opportunity.city}
        </li>
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div>
          <p className="text-xl font-semibold text-ink">
            <span className="sr-only">Preço: </span>
            {formatPrice(opportunity.price)}
          </p>
          <p className="text-sm text-muted">
            <span className="sr-only">Preço original: </span>
            <s>{formatPrice(opportunity.originalPrice)}</s>
            {discount > 0 && <span className="ml-2 font-medium text-gold-dark">−{discount}%</span>}
          </p>
        </div>
        <ButtonLink
          href="/entrar"
          size="sm"
          aria-label={`Reservar ${opportunity.title} — requer sessão iniciada`}
        >
          Reservar
        </ButtonLink>
      </div>
      <p className="mt-3 text-xs text-muted">
        {lastSpot ? "Última vaga disponível" : `${opportunity.spotsLeft} vagas disponíveis`}
      </p>
    </article>
  );
}
