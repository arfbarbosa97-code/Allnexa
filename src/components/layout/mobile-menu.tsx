"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/config/site";
import { buttonStyles } from "@/components/ui/button";

/** Menu de navegação para ecrãs pequenos (telemóvel e tablet). */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-sand"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white"
      >
        <nav aria-label="Menu principal (telemóvel)" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-sand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-2">
              <Link
                href="/business"
                onClick={close}
                className="block rounded-lg px-3 py-3 text-base font-medium text-gold-dark hover:bg-sand"
              >
                Allnexa Business
              </Link>
            </li>
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link href="/entrar" onClick={close} className={buttonStyles({ variant: "secondary" })}>
              Entrar
            </Link>
            <Link href="/registar" onClick={close} className={buttonStyles()}>
              Registar
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
