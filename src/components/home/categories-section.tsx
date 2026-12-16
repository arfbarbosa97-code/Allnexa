import Link from "next/link";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Category } from "@/lib/data/types";

export function CategoriesSection({ categories }: { categories: Category[] }) {
  return (
    <section id="categorias" aria-labelledby="categorias-titulo" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="categorias-titulo"
          eyebrow="Categorias"
          title="Encontra o serviço certo"
          description="Explora as áreas disponíveis na Allnexa, da beleza à consultoria."
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/pesquisa?categoria=${category.slug}`}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-line p-4 transition-colors hover:border-gold hover:bg-sand"
              >
                <CategoryIcon name={category.icon} className="size-6 text-gold" />
                <span className="text-sm font-medium leading-snug text-ink">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
