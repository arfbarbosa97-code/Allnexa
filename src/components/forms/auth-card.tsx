import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Container className="flex justify-center py-12 sm:py-16">
      <div className="w-full max-w-lg rounded-3xl border border-line bg-white p-6 sm:p-10">
        <Logo href={null} />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
    </Container>
  );
}
