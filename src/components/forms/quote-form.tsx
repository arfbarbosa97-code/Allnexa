"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form-field";
import type { Category, Location } from "@/lib/data/types";
import { DemoSubmitted } from "./demo-submitted";

/** Formulário de pedido de orçamento (demonstração — não envia dados). */
export function QuoteForm({
  categories,
  locations,
  defaultCategory = "",
}: {
  categories: Category[];
  locations: Location[];
  defaultCategory?: string;
}) {
  const [submitted, setSubmitted] = useState<string | null>(null);
  // IDs únicos: as páginas escondidas pelo Next.js continuam no DOM.
  const uid = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const slug = String(data.get("categoria") ?? "");
    const name = categories.find((c) => c.slug === slug)?.name ?? "o serviço pedido";
    setSubmitted(name);
  }

  if (submitted) {
    return (
      <DemoSubmitted title="Pedido de orçamento registado" onReset={() => setSubmitted(null)} resetLabel="Fazer novo pedido">
        <p>
          Numa versão final, o teu pedido para <strong>{submitted}</strong> seria enviado a
          profissionais e empresas da tua zona, que te responderiam com propostas.
        </p>
      </DemoSubmitted>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-categoria`} label="Categoria">
          <Select id={`${uid}-categoria`} name="categoria" required defaultValue={defaultCategory}>
            <option value="" disabled>
              Seleciona uma categoria
            </option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field id={`${uid}-local`} label="Localização">
          <Select id={`${uid}-local`} name="local" required defaultValue="">
            <option value="" disabled>
              Seleciona o distrito ou região
            </option>
            {locations.map((location) => (
              <option key={location.slug} value={location.slug}>
                {location.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        id={`${uid}-descricao`}
        label="Descreve o que precisas"
        hint="Inclui detalhes úteis: dimensões, quantidade, preferências, etc. (mínimo 20 caracteres)"
      >
        <Textarea
          id={`${uid}-descricao`}
          name="descricao"
          required
          minLength={20}
          maxLength={2000}
          aria-describedby={`${uid}-descricao-hint`}
          placeholder="Ex.: Preciso de uma limpeza profunda num apartamento T2 antes de uma mudança."
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-data`} label="Data pretendida (opcional)">
          <Input id={`${uid}-data`} name="data" type="date" />
        </Field>
        <Field id={`${uid}-orcamento`} label="Orçamento máximo em € (opcional)">
          <Input id={`${uid}-orcamento`} name="orcamento" type="number" inputMode="numeric" min={0} step={1} placeholder="Ex.: 150" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-nome`} label="Nome">
          <Input id={`${uid}-nome`} name="nome" required autoComplete="name" maxLength={80} />
        </Field>
        <Field id={`${uid}-email`} label="Email">
          <Input id={`${uid}-email`} name="email" type="email" required autoComplete="email" maxLength={120} />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Demonstração: os dados não são enviados nem guardados.
        </p>
        <Button type="submit" size="lg">
          Enviar pedido de orçamento
        </Button>
      </div>
    </form>
  );
}
