/**
 * "$29.99", "Item total: $29.99", "Tax: $2.40" gibi metinlerden sayısal değeri çıkarır.
 */
export function parsePrice(text: string): number {
  const match = text.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) {
    throw new Error(`Fiyat ayrıştırılamadı: "${text}"`);
  }
  return Number(match[1]);
}

export function sum(values: readonly number[]): number {
  return Math.round(values.reduce((acc, v) => acc + v, 0) * 100) / 100;
}
