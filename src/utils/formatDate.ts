// utils/formatDate.ts
export function formatDate(input: string | Date): string {
  const date = typeof input === 'string' ? new Date(input) : input;

  if (Number.isNaN(date.getTime())) return '';

  // Build parts to ensure the comma before year like "Tuesday 11 Nov, 2025"
  const weekday = date.toLocaleString('en-US', { weekday: 'long' });
  const day = date.toLocaleString('en-US', { day: '2-digit' });
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();

  return `${weekday} ${day} ${month}, ${year}`;
}
