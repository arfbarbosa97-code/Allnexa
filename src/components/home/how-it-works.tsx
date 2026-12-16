import { CalendarCheck, Handshake, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: Search,
    title: "Descobre",
    text: "Pesquisa por serviço, categoria ou localização e compara perfis e avaliações.",
  },
  {
    icon: CalendarCheck,
    title: "Marca",
    text: "Escolhe o horário que te convém ou aproveita uma vaga de última hora.",
  },
  {
    icon: Handshake,
    title: "Contrata",
    text: "Para trabalhos à medida, pede orçamentos e escolhe a melhor proposta.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="como-funciona-titulo" className="border-t border-line py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="como-funciona-titulo"
          eyebrow="Como funciona"
          title="Três passos simples"
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="rounded-2xl border border-line p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <Icon className="size-5 text-gold" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
