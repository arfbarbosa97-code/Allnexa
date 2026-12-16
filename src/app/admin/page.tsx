import {
  BadgeCheck,
  ChartColumn,
  FolderTree,
  Lock,
  MessageSquareWarning,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Administração",
  robots: { index: false, follow: false },
};

const modules = [
  { icon: Users, title: "Utilizadores", text: "Gestão de clientes e contas Business." },
  { icon: BadgeCheck, title: "Verificação", text: "Validação de empresas e profissionais." },
  { icon: FolderTree, title: "Categorias", text: "Gestão de categorias e serviços." },
  { icon: MessageSquareWarning, title: "Moderação", text: "Avaliações, denúncias e conteúdos." },
  { icon: ChartColumn, title: "Relatórios", text: "Indicadores e atividade da plataforma." },
];

/**
 * Área de administração (privada). Nesta fase é apenas um marcador:
 * o acesso real exigirá autenticação e permissões de administrador.
 */
export default function AdminPage() {
  return (
    <main id="conteudo" className="flex flex-1 flex-col bg-sand">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo href={null} className="text-xl" />
            <Badge tone="ink">Administração</Badge>
          </div>
          <Link href="/" className="text-sm font-medium text-muted hover:text-ink">
            Voltar ao site
          </Link>
        </div>
      </header>
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-8">
          <Lock className="size-8 text-gold" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
            Área restrita em desenvolvimento
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Esta área será protegida por autenticação e permissões de administrador numa fase
            futura. Por agora, apresenta apenas os módulos previstos. Nenhum dado real é
            apresentado.
          </p>
        </div>
        <h2 className="mt-10 text-lg font-semibold text-ink">Módulos previstos</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-white p-5">
              <Icon className="size-5 text-gold" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-sm text-ink">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
