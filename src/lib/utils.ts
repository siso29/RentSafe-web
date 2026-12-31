export type ClassValue = string | number | null | false | undefined;

/**
 * Joins truthy class names into a single string without external dependencies.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}

/**
 * Formats an amount in Ethiopian Birr (e.g. 12000 -> "12,000 ETB").
 */
export function formatEtb(amount: number, currency = "ETB"): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} ${currency}`;
}
