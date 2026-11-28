const enPluralRules = new Intl.PluralRules('en-US');

/**
 * Selects singular or plural form using Intl.PluralRules('en-US').
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  const category = enPluralRules.select(count);
  if (category === 'one') {
    return singular;
  }
  return plural ?? `${singular}s`;
}

/**
 * Formats a numeric count with its properly pluralized English label.
 */
export function formatCountLabel(count: number, singular: string, plural?: string): string {
  return `${count} ${pluralize(count, singular, plural)}`;
}

const rtf = new Intl.RelativeTimeFormat('en-US', { numeric: 'auto' });
const absDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric'
});

/**
 * Formats dates as relative within 7 days, switching to absolute formatted dates afterward.
 */
export function formatEditorialDate(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return String(dateInput);
  }
  const diffMs = date.getTime() - Date.now();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  if (Math.abs(diffDays) <= 7) {
    return rtf.format(diffDays, 'day');
  }
  return absDateFormatter.format(date);
}
