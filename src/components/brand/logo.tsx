import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logótipo tipográfico Allnexa: "All" em preto suave e "nexa" em bege dourado.
 * Com `business`, acrescenta o sufixo "Business".
 */
export function Logo({
  business = false,
  className,
  href = "/",
}: {
  business?: boolean;
  className?: string;
  href?: string | null;
}) {
  const mark = (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 text-2xl font-semibold tracking-tight",
        className,
      )}
    >
      <span>
        <span className="text-ink">All</span>
        <span className="text-gold">nexa</span>
      </span>
      {business && (
        <span className="text-sm font-medium tracking-normal text-muted">Business</span>
      )}
    </span>
  );

  if (href === null) return mark;

  return (
    <Link
      href={href}
      className="rounded-md"
      aria-label={business ? "Allnexa Business — página inicial" : "Allnexa — página inicial"}
    >
      {mark}
    </Link>
  );
}
