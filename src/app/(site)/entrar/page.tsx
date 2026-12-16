import type { Metadata } from "next";
import { AuthCard } from "@/components/forms/auth-card";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Entrar na Allnexa"
      description="Acede às tuas marcações, pedidos de orçamento e, se tiveres negócio, à área Allnexa Business."
    >
      <AuthForm mode="entrar" />
    </AuthCard>
  );
}
