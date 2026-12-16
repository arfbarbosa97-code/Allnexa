import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="border-b border-line bg-sand">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs text-ink sm:text-sm">
        <Info className="size-4 shrink-0 text-gold-dark" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Versão de demonstração.</strong> Todos os
          profissionais, empresas, preços e vagas apresentados são fictícios.
        </span>
      </p>
    </div>
  );
}
