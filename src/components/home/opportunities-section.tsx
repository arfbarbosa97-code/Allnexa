import { ArrowRight } from "lucide-react";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Opportunity } from "@/lib/data/types";
import { OpportunityCard } from "./opportunity-card";

export function OpportunitiesSection({ opportunities }: { opportunities: Opportunity[] }) {
  return (
    <section
      id="oportunidades"
      aria-labelledby="oportunidades-titulo"
      className="border-y border-line bg-sand py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="oportunidades-titulo"
          eyebrow="Oportunidades de última hora"
          title="Vagas e promoções disponíveis agora"
          description={
            <span className="flex flex-wrap items-center gap-2 text-ink">
              Horários libertados e campanhas com preço especial.
              <DemoBadge />
            </span>
          }
          action={
            <ButtonLink href="/pesquisa" variant="secondary" size="sm">
              Ver todas <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((opportunity) => (
            <li key={opportunity.id}>
              <OpportunityCard opportunity={opportunity} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
