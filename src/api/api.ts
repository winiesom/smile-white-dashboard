import { LabResult } from '@/types/LabResult';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function fetchLabResults(): Promise<LabResult[]> {
  const res = await fetch(API_URL + '/results');
  if (!res.ok) throw new Error('Failed to fetch lab results');
  return res.json();
}

export async function updateLabResult(result: LabResult): Promise<LabResult> {
  const res = await fetch(`${API_URL}/results/${result.id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: result.status }), 
  });

  if (!res.ok) throw new Error('Failed to update result');
  const data = await res.json();

  // Return updated full object for React Query cache
  return { ...result, status: data.status };
}

