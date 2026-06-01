const DEFAULT_TIME_ZONE = 'America/Sao_Paulo';

export function formatDateToIsoDay(
  date: Date | string | number,
  timeZone = DEFAULT_TIME_ZONE
): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date));
}

export function getCurrentIsoDay(timeZone = DEFAULT_TIME_ZONE): string {
  return formatDateToIsoDay(new Date(), timeZone);
}