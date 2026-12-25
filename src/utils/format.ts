import type { CautionLevel, Locale } from '../types/domain';
import { assertNever } from '../types/result';

export function formatShortDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(locale === 'qu' ? 'qu-PE' : 'es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/** Esempio di exhaustiveness check con `assertNever` su una union TypeScript. */
export function getCautionClassName(level: CautionLevel): string {
  switch (level) {
    case 'bajo':
      return 'badge--success';
    case 'medio':
      return 'badge--warning';
    case 'alto':
      return 'badge--danger';
    default:
      return assertNever(level);
  }
}
