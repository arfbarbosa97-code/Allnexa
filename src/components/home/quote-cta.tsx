import { FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function QuoteCta() {
  return (
    <section aria-labelledby="orcamento-titulo" className="pb-16 sm:pb-20">
      <Container>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-ink p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <FileText className="size-8 text-gold" aria-hidden="true" />
            <h2 id="orcamento-titulo" className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Precisas de um serviço à medida?
            </h2>
            <p className="mt-2 text-white/80">
              Descreve o que precisas e recebe orçamentos de profissionais e empresas da tua zona.
              Sem compromisso.
            </p>
          </div>
          <ButtonLink href="/orcamento" variant="accent" size="lg">
            Solicitar orçamento
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
