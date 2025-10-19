import { updateLabResult } from '@/api/api';
import { LabResult } from '@/types/LabResult';

describe('updateResult', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('sends only status and returns updated result', async () => {
    const original: LabResult = {
      id: 1,
      patientName: 'Alice',
      testType: 'Blood',
      result: '95',
      status: 'Pending',
      updatedAt: '2025-10-17T08:30:00Z'
    };

    const serverResponse = { status: 'Completed' };
    (fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => serverResponse });

    const updated = await updateLabResult({ ...original, status: 'Completed' });
    expect(updated.status).toBe('Completed');
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/results/1'),
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Completed' }),
      })
    );
  });

  it('throws an error if fetch fails', async () => {
    (fetch as jest.Mock).mockResolvedValue({ ok: false });
    await expect(updateLabResult({ id: 1, patientName: '', testType: '', result: '', status: 'Pending', updatedAt: '' })).rejects.toThrow('Failed to update result');
  });
});
