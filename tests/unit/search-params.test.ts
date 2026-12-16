import { describe, expect, it } from "vitest";
import { parseSearchFilters } from "@/lib/search-params";

describe("parseSearchFilters", () => {
  it("aceita valores válidos", () => {
    expect(parseSearchFilters({ q: " corte ", local: "porto", categoria: "saude" })).toEqual({
      query: "corte",
      location: "porto",
      category: "saude",
    });
  });

  it("ignora localizações e categorias desconhecidas", () => {
    expect(parseSearchFilters({ local: "<script>", categoria: "inventada" })).toEqual({
      query: undefined,
      location: undefined,
      category: undefined,
    });
  });

  it("usa o primeiro valor quando há parâmetros repetidos e limita o tamanho", () => {
    const filters = parseSearchFilters({ q: ["a".repeat(300), "b"] });
    expect(filters.query).toHaveLength(100);
  });
});
