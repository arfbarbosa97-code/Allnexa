"use client";

import { Building2, User } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form-field";
import { cn } from "@/lib/utils";
import { DemoSubmitted } from "./demo-submitted";

export type AccountType = "cliente" | "business";

const accountTypes: { value: AccountType; label: string; text: string; icon: typeof User }[] = [
  { value: "cliente", label: "Cliente", text: "Quero marcar e contratar serviços", icon: User },
  { value: "business", label: "Business", text: "Sou empresa ou profissional independente", icon: Building2 },
];

/**
 * Formulário de início de sessão / registo.
 * Nesta fase NÃO existe autenticação real: a submissão apenas mostra
 * uma mensagem de demonstração. Será ligado ao Supabase Auth.
 */
export function AuthForm({
  mode,
  defaultType = "cliente",
}: {
  mode: "entrar" | "registar";
  defaultType?: AccountType;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState<AccountType>(defaultType);
  const isRegister = mode === "registar";
  // IDs únicos: as páginas escondidas pelo Next.js continuam no DOM.
  const uid = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <DemoSubmitted
        title={isRegister ? "Registo simulado com sucesso" : "Início de sessão simulado"}
        onReset={() => setSubmitted(false)}
      >
        <p>
          A autenticação ainda não está ativa nesta versão de demonstração. Numa próxima fase
          {isRegister
            ? type === "business"
              ? " serias encaminhado para configurar o perfil do teu negócio na Allnexa Business."
              : " a tua conta de cliente seria criada e poderias fazer marcações."
            : " entrarias na tua área pessoal."}
        </p>
      </DemoSubmitted>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {isRegister && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">Tipo de conta</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {accountTypes.map(({ value, label, text, icon: Icon }) => (
              <label
                key={value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-dark",
                  type === value ? "border-ink bg-sand" : "border-line hover:border-muted",
                )}
              >
                <input
                  type="radio"
                  name={`${uid}-tipo`}
                  value={value}
                  checked={type === value}
                  onChange={() => setType(value)}
                  className="sr-only"
                />
                <Icon className="mt-0.5 size-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-ink">{label}</span>
                  <span className="block text-xs text-muted">{text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {isRegister && (
        <Field id={`${uid}-nome`} label={type === "business" ? "Nome do negócio ou profissional" : "Nome"}>
          <Input id={`${uid}-nome`} name="nome" required autoComplete={type === "business" ? "organization" : "name"} maxLength={80} />
        </Field>
      )}

      <Field id={`${uid}-email`} label="Email">
        <Input id={`${uid}-email`} name="email" type="email" required autoComplete="email" maxLength={120} />
      </Field>

      <Field
        id={`${uid}-password`}
        label="Palavra-passe"
        hint={isRegister ? "Mínimo de 8 caracteres." : undefined}
      >
        <Input
          id={`${uid}-password`}
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={isRegister ? "new-password" : "current-password"}
          aria-describedby={isRegister ? `${uid}-password-hint` : undefined}
        />
      </Field>

      {isRegister && (
        <label className="flex items-start gap-3 text-sm text-ink">
          <input type="checkbox" name="termos" required className="mt-1 size-4 accent-ink" />
          <span>Aceito os Termos de Utilização e a Política de Privacidade (a publicar).</span>
        </label>
      )}

      <Button type="submit" size="lg" className="w-full">
        {isRegister ? "Criar conta" : "Entrar"}
      </Button>

      <p className="text-center text-sm text-muted">
        {isRegister ? (
          <>
            Já tens conta?{" "}
            <Link href="/entrar" className="font-medium text-ink underline underline-offset-4">
              Entrar
            </Link>
          </>
        ) : (
          <>
            Ainda não tens conta?{" "}
            <Link href="/registar" className="font-medium text-ink underline underline-offset-4">
              Registar
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
