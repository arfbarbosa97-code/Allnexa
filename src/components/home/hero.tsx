import { CalendarCheck, FileText, Timer } from "lucide-react";
import Link from "next/link";
import { SearchBar } from "@/components/search/search-bar";
import { Container } from "@/components/ui/container";
import type { Location } from "@/lib/data/types";

const pillars = [
  { icon: CalendarCheck, title: "Marcações", text: "Agenda serviços em poucos cliques." },
  { icon: Timer, title: "Última hora", text: "Vagas e promoções perto de ti." },
  { icon: FileText, title: "Orçamentos", text: "Recebe propostas de profissionais." },
];

const popular = [
  { label: "Massagem", q: "massagem" },
  { label: "Cabeleireiro", q: "corte" },
  { label: "Fisioterapia", q: "fisioterapia" },
  { label: "Limpeza", q: "limpeza" },
  { label: "Fotógrafo", q: "fotografia" },
];

export function Hero({ locations }: { locations: Location[] }) {
  return (
    <section aria-labelledby="hero-titulo" className="border-b border-line">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-gold-dark">
            Serviços, oportunidades e profissionais em todo o país
          </p>
          <h1
            id="hero-titulo"
            className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Descobre. Marca. <span className="text-gold">Contrata.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg">
            A Allnexa liga-te a empresas e profissionais independentes de confiança.
            Marca serviços, aproveita vagas de última hora e pede orçamentos — tudo num só lugar.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <SearchBar locations={locations} idPrefix="inicio-pesquisa" />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-muted">Populares:</span>
            {popular.map((item) => (
              <Link
                key={item.q}
                href={`/pesquisa?q=${encodeURIComponent(item.q)}`}
                className="rounded-full border border-line px-3 py-1 text-ink transition-colors hover:border-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand">
                <Icon className="size-5 text-gold-dark" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="block text-sm text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
