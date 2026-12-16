import { CalendarCheck, Check, FileText, Timer } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const benefits = [
  { icon: CalendarCheck, text: "Agenda online e gestão de marcações" },
  { icon: Timer, text: "Publicação de vagas de última hora e promoções" },
  { icon: FileText, text: "Receção e resposta a pedidos de orçamento" },
];

export function BusinessCta() {
  return (
    <section aria-labelledby="business-titulo" className="border-t border-line bg-sand py-16 sm:py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Logo business href={null} />
          <h2 id="business-titulo" className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Tens um negócio ou trabalhas por conta própria?
          </h2>
          <p className="mt-3 text-ink">
            Junta-te à Allnexa Business para chegar a novos clientes em todo o país, preencher
            horários livres e gerir tudo a partir de um só painel.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/business">Conhecer a Allnexa Business</ButtonLink>
            <ButtonLink href="/registar?tipo=business" variant="secondary">
              Registar o meu negócio
            </ButtonLink>
          </div>
        </div>
        <ul className="space-y-3">
          {benefits.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
              <Icon className="size-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="flex-1 text-sm font-medium text-ink">{text}</span>
              <Check className="size-4 text-gold-dark" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
