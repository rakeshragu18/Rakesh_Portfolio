import { useEffect, useState } from 'react';
import { RESUME_DATA } from '../data/portfolioData';

export interface ResumeAvailabilityState {
  isChecking: boolean;
  isAvailable: boolean;
}

export function useResumeAvailability(): ResumeAvailabilityState {
  const [state, setState] = useState<ResumeAvailabilityState>({
    isChecking: true,
    isAvailable: false,
  });

  useEffect(() => {
    let isMounted = true;

    async function checkPdf() {
      try {
        const response = await fetch(RESUME_DATA.pdfPath, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';
        const isPdf = response.ok && contentType.toLowerCase().includes('application/pdf');
        if (isMounted) {
          setState({ isChecking: false, isAvailable: isPdf });
        }
      } catch {
        if (isMounted) {
          setState({ isChecking: false, isAvailable: false });
        }
      }
    }

    checkPdf();
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
