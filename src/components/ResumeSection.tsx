import React from 'react';
import { Download, Printer, Calendar } from 'lucide-react';
import { RESUME_DATA } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  const handlePrint = () => window.print();

  return (
    <section id="resume" aria-labelledby="resume-heading" className="bg-white border-b border-[#E0E0E0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">Curriculum Vitae</p>
          <h2 id="resume-heading" className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black mb-5">
            {RESUME_DATA.heading}
          </h2>
          <p className="text-base sm:text-[17px] text-[#404040] leading-relaxed mb-8">{RESUME_DATA.description}</p>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <a href={RESUME_DATA.pdfPath} download={RESUME_DATA.pdfFileName}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-black rounded-[8px] hover:bg-[#333333] transition-colors whitespace-nowrap">
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
            <button type="button" onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-black bg-white border border-[#E0E0E0] rounded-[8px] hover:border-black hover:bg-[#F5F5F5] transition-colors whitespace-nowrap cursor-pointer no-print">
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Overview</span>
            </button>
          </div>
          <div className="pt-5 border-t border-[#E0E0E0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#666666]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-black" aria-hidden="true" />
              <span>Last updated: {RESUME_DATA.lastUpdated}</span>
            </span>
            <span>File: {RESUME_DATA.pdfFileName}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
