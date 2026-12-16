import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/forms/auth-card";
import { AuthForm } from "@/components/forms/auth-form";
import { RegisterFormFromUrl } from "@/components/forms/url-forms";

export const metadata: Metadata = { title: "Criar conta" };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Criar conta"
      description="Regista-te como cliente para marcar serviços, ou como Business para oferecer os teus."
    >
      {/* O tipo de conta pode vir do URL (?tipo=business), lido no browser. */}
      <Suspense fallback={<AuthForm mode="registar" />}>
        <RegisterFormFromUrl />
      </Suspense>
    </AuthCard>
  );
}
