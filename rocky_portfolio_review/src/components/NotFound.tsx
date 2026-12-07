import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  onReturnHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onReturnHome }) => {
  return (
    <main className="min-h-[75vh] bg-white flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full border border-[#E0E0E0] rounded-[12px] p-8 sm:p-10 bg-[#FAFAFA] text-center">
        <p className="text-xs font-semibold text-[#666666] tabular-nums mb-3">
          404 · Page Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-black tracking-tight mb-4">
          This page could not be found.
        </h1>
        <p className="text-base text-[#404040] leading-relaxed mb-8">
          The route you requested does not exist. Return to the main portfolio to explore Rakesh Gopal&apos;s experience, skills, and projects.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-black rounded-[8px] hover:bg-[#333333] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </main>
  );
};
