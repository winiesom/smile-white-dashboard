// utils/localStorage.ts
export const saveResultsToLocalStorage = (results: any[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('labResults', JSON.stringify(results));
  };
  
  export const loadResultsFromLocalStorage = (): any[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem('labResults');
    return data ? JSON.parse(data) : [];
  };
  