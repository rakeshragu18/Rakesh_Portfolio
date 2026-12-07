import React, { useState } from 'react';
import { Mail, Linkedin, Github, Download, Send, CheckCircle2, Copy, Check, Phone } from 'lucide-react';
import { CONTACT_DATA, RESUME_DATA } from '../data/portfolioData';

interface ContactProps {
  resumeAvailable: boolean;
}

export const Contact: React.FC<ContactProps> = ({ resumeAvailable }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAFAFA] border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black mb-5"
            >
              {CONTACT_DATA.heading}
            </h2>
            <p className="text-base sm:text-[17px] text-[#404040] leading-relaxed mb-8">
              {CONTACT_DATA.description}
            </p>

            <div className="space-y-3">
              <div className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-black" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#666666]">
                      Professional Email
                    </p>
                    <p className="text-sm font-semibold text-black group-hover:underline truncate">
                      {CONTACT_DATA.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-[8px] border border-[#E0E0E0] text-[#404040] hover:text-black hover:bg-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-black" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={`tel:${CONTACT_DATA.phone}`}
                className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center gap-3 hover:border-black transition-colors"
              >
                <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-black" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#666666]">Phone</p>
                  <p className="text-sm font-semibold text-black truncate">{CONTACT_DATA.phoneLabel}</p>
                </div>
              </a>

              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center gap-3 hover:border-black transition-colors"
              >
                <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4 text-black" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#666666]">LinkedIn</p>
                  <p className="text-sm font-semibold text-black truncate">
                    {CONTACT_DATA.linkedinLabel}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center gap-3 hover:border-black transition-colors"
              >
                <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4 text-black" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#666666]">GitHub</p>
                  <p className="text-sm font-semibold text-black truncate">
                    {CONTACT_DATA.githubLabel}
                  </p>
                </div>
              </a>

              {resumeAvailable ? (
                <a
                  href={RESUME_DATA.pdfPath}
                  download={RESUME_DATA.pdfFileName}
                  className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center gap-3 hover:border-black transition-colors"
                >
                  <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                    <Download className="w-4 h-4 text-black" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#666666]">Resume</p>
                    <p className="text-sm font-semibold text-black">
                      Download {RESUME_DATA.pdfFileName}
                    </p>
                  </div>
                </a>
              ) : (
                <a
                  href="#resume"
                  className="bg-white border border-[#E0E0E0] rounded-[10px] p-4 flex items-center gap-3 hover:border-black transition-colors"
                >
                  <div className="w-9 h-9 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                    <Download className="w-4 h-4 text-black" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#666666]">Resume</p>
                    <p className="text-sm font-semibold text-black">
                      View Resume Section
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Mailto-Based Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-8 shadow-[0_1px_8px_rgba(0,0,0,0.03)] space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-black tracking-tight">
                  Send a Message
                </h3>
                <p className="text-sm text-[#666666] mt-1">
                  Opens your default email client with a pre-filled message.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-black mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 text-sm text-black bg-white border border-[#E0E0E0] rounded-[8px] placeholder:text-[#666666]/70 focus:border-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-black mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 text-sm text-black bg-white border border-[#E0E0E0] rounded-[8px] placeholder:text-[#666666]/70 focus:border-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-black mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a role, project, or collaboration..."
                  className="w-full px-4 py-2.5 text-sm text-black bg-white border border-[#E0E0E0] rounded-[8px] placeholder:text-[#666666]/70 focus:border-black focus:outline-none transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-black bg-[#F5F5F5] border border-black rounded-[8px] px-4 py-2.5">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 text-sm text-black bg-[#FAFAFA] border border-[#E0E0E0] rounded-[8px] px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-black mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Email draft prepared for <strong>{CONTACT_DATA.email}</strong>. If your mail app did not open automatically, you can copy the email address on the left.
                  </span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-black rounded-[8px] hover:bg-[#333333] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
