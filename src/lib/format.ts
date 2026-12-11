import { restaurant } from '../config/restaurant.config';
import type { CurrencyConfig } from '../types';

const currency: CurrencyConfig = restaurant.currency;

const numberFormatter = new Intl.NumberFormat(currency.locale, {
  minimumFractionDigits: currency.decimals,
  maximumFractionDigits: currency.decimals,
});

/** 450 → "RD$450" */
export function formatPrice(amount: number): string {
  return `${currency.symbol}${numberFormatter.format(amount)}`;
}

/** "3 productos" / "1 producto" */
export function pluralizeItems(count: number): string {
  return `${count} ${count === 1 ? 'producto' : 'productos'}`;
}

/** Quita tildes y signos para buscar sin acentos. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
