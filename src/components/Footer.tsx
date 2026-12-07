import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-black no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-[#E0E0E0]">
          <div>
            <p
              className="text-base font-bold text-black tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Designed with purpose. Built with curiosity.
            </p>
            <p className="text-sm text-[#666666] mt-1">
              Rakesh Gopal | Project Management &amp; AI Product Management
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-[8px] border border-[#E0E0E0] flex items-center justify-center text-[#404040] hover:text-black hover:border-black transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-[8px] border border-[#E0E0E0] flex items-center justify-center text-[#404040] hover:text-black hover:border-black transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              aria-label="Email Rakesh Gopal"
              className="w-10 h-10 rounded-[8px] border border-[#E0E0E0] flex items-center justify-center text-[#404040] hover:text-black hover:border-black transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#666666]">
          <p className="tabular-nums">
            &copy; {currentYear} Rakesh Gopal. All rights reserved.
          </p>
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4">
            <a href="#home" className="hover:text-black transition-colors">
              Home
            </a>
            <a href="#experience" className="hover:text-black transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-black transition-colors">
              Projects
            </a>
            <a href="#resume" className="hover:text-black transition-colors">
              Resume
            </a>
            <a href="#contact" className="hover:text-black transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
