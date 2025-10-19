import { filterResults } from '@/utils/filterResults';
import { LabResult } from '@/types/LabResult';

const data: LabResult[] = [
  { id: 1, patientName: 'Alice', testType: 'Blood', result: '95', status: 'Pending', updatedAt: '' },
  { id: 2, patientName: 'Bob', testType: 'Urine', result: '5', status: 'Completed', updatedAt: '' },
  { id: 3, patientName: 'Alice', testType: 'Urine', result: '7', status: 'Flagged', updatedAt: '' },
];

describe('filterResults', () => {
  it('returns all results when no filters', () => {
    const res = filterResults(data, '', '', '');
    expect(res.length).toBe(3);
  });

  it('filters by search (name)', () => {
    const res = filterResults(data, 'alice', '', '');
    expect(res.length).toBe(2);
  });

  it('filters by search (testType)', () => {
    const res = filterResults(data, 'urine', '', '');
    expect(res.length).toBe(2);
  });

  it('filters by status only', () => {
    const res = filterResults(data, '', 'Completed', '');
    expect(res.length).toBe(1);
  });

  it('filters by testType only', () => {
    const res = filterResults(data, '', '', 'Blood');
    expect(res.length).toBe(1);
  });

  it('applies multiple filters', () => {
    const res = filterResults(data, 'alice', 'Flagged', 'Urine');
    expect(res.length).toBe(1);
  });

  it('returns empty when no match', () => {
    const res = filterResults(data, 'x', 'Pending', 'Blood');
    expect(res.length).toBe(0);
  });
});
