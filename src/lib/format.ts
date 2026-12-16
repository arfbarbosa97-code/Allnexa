const euro = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Formata um valor em euros (ex.: 35 → "35 €"). */
export function formatPrice(value: number): string {
  return euro.format(value);
}

/** Percentagem de desconto arredondada (ex.: 50 → 35 = 30). */
export function discountPercent(original: number, price: number): number {
  if (original <= 0 || price >= original) return 0;
  return Math.round(((original - price) / original) * 100);
}

/** Classificação com uma casa decimal, à portuguesa (ex.: 4.8 → "4,8"). */
export function formatRating(value: number): string {
  return value.toLocaleString("pt-PT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
