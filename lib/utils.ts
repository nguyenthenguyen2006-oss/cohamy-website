import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

function createPriceFormatter(locale: string, currency: string): Intl.NumberFormat {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

let defaultPriceFormatter: Intl.NumberFormat | undefined;

export function formatPrice(
  amount: number,
  locale: string = "vi-VN",
  currency: string = "VND",
): string {
  const formatter = locale === "vi-VN" && currency === "VND"
    ? (defaultPriceFormatter ??= createPriceFormatter(locale, currency))
    : createPriceFormatter(locale, currency);
  return formatter.format(amount);
}
