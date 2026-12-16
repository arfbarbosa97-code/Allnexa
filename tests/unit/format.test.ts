import { describe, expect, it } from "vitest";
import { discountPercent, formatPrice, formatRating } from "@/lib/format";

describe("formatação", () => {
  it("formata preços em euros à portuguesa", () => {
    expect(formatPrice(35)).toMatch(/^35\s€$/);
    expect(formatPrice(12.5)).toMatch(/^12,5\s€$/);
  });

  it("calcula a percentagem de desconto", () => {
    expect(discountPercent(50, 35)).toBe(30);
    expect(discountPercent(0, 10)).toBe(0);
    expect(discountPercent(20, 25)).toBe(0);
  });

  it("formata a classificação com vírgula decimal", () => {
    expect(formatRating(4.8)).toBe("4,8");
    expect(formatRating(5)).toBe("5,0");
  });
});
