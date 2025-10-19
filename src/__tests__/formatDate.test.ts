// __tests__/formatDate.test.ts
import { formatDate } from '@/utils/formatDate';

describe('formatDate', () => {
  it('formats date strings into weekday, dd Mon, yyyy', () => {
    const formatted = formatDate('2025-11-11T10:30:00Z'); // 11 Nov 2025
    // should include weekday and year
    expect(formatted).toMatch(/^[A-Za-z]+ \d{2} [A-Za-z]{3}, \d{4}$/);
  });

  it('returns empty string for invalid date', () => {
    expect(formatDate('not-a-date')).toBe('');
  });
});
