import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "gold" | "ink" | "outline";

const tones: Record<Tone, string> = {
  neutral: "bg-sand text-ink",
  gold: "bg-gold/15 text-gold-dark",
  ink: "bg-ink text-white",
  outline: "border border-line text-muted",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Etiqueta que identifica claramente conteúdo fictício. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <Badge tone="outline" className={className}>
      <span aria-hidden="true">●</span> Demo
      <span className="sr-only">: dados fictícios de demonstração</span>
    </Badge>
  );
}
