import {
  BarChart3,
  Building2,
  CalendarCheck,
  CreditCard,
  FileText,
  Timer,
  User,
  UserRoundCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Allnexa Business",
  description:
    "A área da Allnexa para empresas e profissionais independentes: marcações, vagas de última hora e pedidos de orçamento.",
};

const features = [
  { icon: UserRoundCheck, title: "Perfil profissional", text: "Apresenta serviços, preços, horários e avaliações num perfil verificado.", soon: false },
  { icon: CalendarCheck, title: "Agenda e marcações", text: "Recebe marcações online e evita trocas de mensagens e chamadas.", soon: false },
  { icon: Timer, title: "Vagas de última hora", text: "Preenche horários cancelados com oportunidades e promoções.", soon: false },
  { icon: FileText, title: "Pedidos de orçamento", text: "Recebe pedidos da tua zona e responde com propostas à medida.", soon: false },
  { icon: CreditCard, title: "Pagamentos seguros", text: "Pagamentos online e sinais de reserva com Stripe Connect.", soon: true },
  { icon: BarChart3, title: "Estatísticas", text: "Acompanha visitas, marcações e faturação do teu negócio.", soon: true },
];

const audiences = [
  { icon: Building2, title: "Empresas", text: "Clínicas, salões, ginásios, restaurantes, oficinas, alojamentos e outros negócios com equipa." },
  { icon: User, title: "Profissionais independentes", text: "Trabalhadores por conta própria que querem mais clientes e menos tempo em gestão." },
];

const steps = [
  "Cria a tua conta Business gratuitamente.",
  "Configura o perfil, os serviços e a disponibilidade.",
  "Recebe marcações e pedidos de orçamento de todo o país.",
];

export default function BusinessPage() {
  return (
    <>
      <section aria-labelledby="business-hero" className="border-b border-line">
        <Container className="py-14 sm:py-20">
          <div className="max-w-3xl">
            <Logo business href={null} className="text-3xl" />
            <h1 id="business-hero" className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Faz crescer o teu negócio com a Allnexa.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              Uma plataforma pensada para empresas e profissionais independentes chegarem a novos
              clientes, gerirem marcações e transformarem horários livres em receita.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/registar?tipo=business" size="lg">
                Registar o meu negócio
              </ButtonLink>
              <ButtonLink href="/entrar" variant="secondary" size="lg">
                Entrar na área Business
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="business-funcionalidades" className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            id="business-funcionalidades"
            eyebrow="Funcionalidades"
            title="Tudo o que precisas num só painel"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text, soon }) => (
              <li key={title} className="rounded-2xl border border-line p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-gold" aria-hidden="true" />
                  {soon && <Badge tone="gold">Brevemente</Badge>}
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="business-para-quem" className="border-y border-line bg-sand py-16 sm:py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading id="business-para-quem" eyebrow="Para quem" title="Feita para quem presta serviços" className="mb-6" />
            <ul className="space-y-4">
              {audiences.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <Icon className="size-6 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-sm text-ink">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Começa em três passos
            </h2>
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="text-ink">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-ink">
              Os planos e preços da Allnexa Business serão anunciados antes do lançamento.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
