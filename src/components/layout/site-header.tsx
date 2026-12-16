import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { mainNav } from "@/lib/config/site";
import { DemoBanner } from "./demo-banner";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <>
      <DemoBanner />
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="relative">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/business"
              className="rounded-full px-3 py-2 text-sm font-medium text-gold-dark hover:text-ink"
            >
              Allnexa Business
            </Link>
            <ButtonLink href="/entrar" variant="ghost" size="sm">
              Entrar
            </ButtonLink>
            <ButtonLink href="/registar" size="sm">
              Registar
            </ButtonLink>
          </div>

          <MobileMenu items={mainNav} />
        </div>
      </div>
      </header>
    </>
  );
}
