import { CURRENCY, LOCALE } from './constants';

const formatter = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY });

export function formatCurrency(value) {
  return formatter.format(Number(value) || 0);
}
