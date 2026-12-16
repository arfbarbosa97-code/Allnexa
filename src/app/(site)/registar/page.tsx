import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/forms/auth-card";
import { AuthForm } from "@/components/forms/auth-form";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Criar conta" };

async function RegisterForm({ searchParams }: Pick<PageProps<"/registar">, "searchParams">) {
  const tipo = readParam(await searchParams, "tipo");
  return <AuthForm mode="registar" defaultType={tipo === "business" ? "business" : "cliente"} />;
}

export default function RegisterPage({ searchParams }: PageProps<"/registar">) {
  return (
    <AuthCard
      title="Criar conta"
      description="Regista-te como cliente para marcar serviços, ou como Business para oferecer os teus."
    >
      <Suspense fallback={<AuthForm mode="registar" />}>
        <RegisterForm searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
