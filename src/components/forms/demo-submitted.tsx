"use client";

import { CircleCheck } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

/**
 * Mensagem apresentada após submeter um formulário em modo de demonstração.
 * Recebe o foco para ser anunciada por leitores de ecrã.
 */
export function DemoSubmitted({
  title,
  children,
  onReset,
  resetLabel = "Voltar ao formulário",
}: {
  title: string;
  children: ReactNode;
  onReset: () => void;
  resetLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-2xl border border-gold bg-sand p-6"
    >
      <CircleCheck className="size-8 text-gold-dark" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-semibold text-ink">{title}</h2>
      <div className="mt-2 space-y-2 text-sm text-ink">{children}</div>
      <p className="mt-4 text-xs text-muted">
        Modo de demonstração: nenhum dado foi enviado nem guardado.
      </p>
      <Button variant="secondary" size="sm" className="mt-5" onClick={onReset}>
        {resetLabel}
      </Button>
    </div>
  );
}
