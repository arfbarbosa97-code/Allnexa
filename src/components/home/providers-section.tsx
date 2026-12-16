import { ArrowRight } from "lucide-react";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Provider } from "@/lib/data/types";
import { ProviderCard } from "./provider-card";

export function ProvidersSection({ providers }: { providers: Provider[] }) {
  return (
    <section id="profissionais" aria-labelledby="profissionais-titulo" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="profissionais-titulo"
          eyebrow="Profissionais e empresas"
          title="Em destaque na Allnexa"
          description={
            <span className="flex flex-wrap items-center gap-2">
              Empresas e profissionais independentes avaliados pelos clientes.
              <DemoBadge />
            </span>
          }
          action={
            <ButtonLink href="/pesquisa" variant="secondary" size="sm">
              Explorar <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => (
            <li key={provider.id}>
              <ProviderCard provider={provider} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
