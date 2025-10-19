import { fetchLabResults } from '@/api/api';
import { LabResult } from '@/types/LabResult';

describe('fetchResults', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('returns results from the API', async () => {
    const mockData: LabResult[] = [
      { id: 1, patientName: 'Alice', testType: 'Blood Glucose', result: '95', status: 'Pending', updatedAt: '2025-10-17T08:30:00Z' },
    ];
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const results = await fetchLabResults();
    expect(results).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/results'));
  });

  it('throws error when API fails', async () => {
    (fetch as jest.Mock).mockResolvedValue({ ok: false });
    await expect(fetchLabResults()).rejects.toThrow('Failed to fetch lab results');
  });
});
