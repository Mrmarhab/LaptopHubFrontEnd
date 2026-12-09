import { DEFAULT_TIMEZONE } from '@/shared/config/constants';

export function formatColomboDate(isoOrString: string): string {
  const parsed = new Date(isoOrString);
  if (Number.isNaN(parsed.getTime())) {
    return isoOrString;
  }
  return new Intl.DateTimeFormat('en-LK', {
    timeZone: DEFAULT_TIMEZONE,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}
