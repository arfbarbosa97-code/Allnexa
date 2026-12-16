import { describe, expect, it } from "vitest";
import {
  getCategories,
  getLocations,
  getOpportunities,
  getFeaturedProviders,
  searchCatalog,
} from "@/lib/data";
import { categories } from "@/lib/data/demo/categories";
import { providers } from "@/lib/data/demo/providers";
import { opportunities } from "@/lib/data/demo/opportunities";

describe("dados de demonstração", () => {
  it("inclui as 17 categorias definidas no projeto, com identificadores únicos", async () => {
    const list = await getCategories();
    expect(list).toHaveLength(17);
    expect(new Set(list.map((c) => c.slug)).size).toBe(17);
    expect(list.map((c) => c.name)).toContain("Serviços para animais");
  });

  it("inclui os 18 distritos e as 2 regiões autónomas", async () => {
    expect(await getLocations()).toHaveLength(20);
  });

  it("marca todos os registos como fictícios", async () => {
    expect(providers.every((p) => p.isDemo)).toBe(true);
    expect((await getOpportunities()).every((o) => o.isDemo)).toBe(true);
  });

  it("usa apenas categorias e profissionais existentes", () => {
    const slugs = new Set(categories.map((c) => c.slug));
    const ids = new Set(providers.map((p) => p.id));
    for (const p of providers) expect(slugs.has(p.categorySlug)).toBe(true);
    for (const o of opportunities) {
      expect(slugs.has(o.categorySlug)).toBe(true);
      expect(ids.has(o.providerId)).toBe(true);
    }
  });

  it("destaca apenas perfis verificados", async () => {
    expect((await getFeaturedProviders()).every((p) => p.verified)).toBe(true);
  });
});

describe("pesquisa", () => {
  it("sem filtros devolve tudo", async () => {
    const result = await searchCatalog({});
    expect(result.providers).toHaveLength(providers.length);
    expect(result.opportunities).toHaveLength(opportunities.length);
  });

  it("ignora acentos e maiúsculas", async () => {
    const result = await searchCatalog({ query: "MASSAGEM relaxamento" });
    expect(result.providers.map((p) => p.id)).toContain("demo-p2");
    const accents = await searchCatalog({ query: "fisioterápia" });
    expect(accents.providers.map((p) => p.id)).toContain("demo-p3");
  });

  it("filtra por localização e categoria", async () => {
    const result = await searchCatalog({ location: "lisboa", category: "beleza-estetica" });
    expect(result.providers.map((p) => p.id)).toEqual(["demo-p1"]);
    expect(result.opportunities.map((o) => o.id)).toEqual(["demo-o2"]);
  });

  it("devolve listas vazias quando não há correspondência", async () => {
    const result = await searchCatalog({ query: "xyzinexistente" });
    expect(result.providers).toHaveLength(0);
    expect(result.opportunities).toHaveLength(0);
  });
});
