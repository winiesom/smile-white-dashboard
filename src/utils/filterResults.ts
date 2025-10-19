import { LabResult } from '../types/LabResult';

export const filterResults = (
  results: LabResult[],
  search: string,
  status: string,
  testType: string
): LabResult[] => {
  return results.filter(r =>
    (r.patientName.toLowerCase().includes(search.toLowerCase()) ||
   r.testType.toLowerCase().includes(search.toLowerCase())) &&
    (status === '' || r.status === status) &&
    (testType === '' || r.testType === testType)
  );
};
