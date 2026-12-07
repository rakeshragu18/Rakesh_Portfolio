import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-[8px] bg-black text-white border border-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] hover:bg-[#333333] transition-colors flex items-center justify-center cursor-pointer no-print"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
};
