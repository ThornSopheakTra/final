export function formatDate(value, withTime = false) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return '—';
  const options = withTime ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' };
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}
