import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${senderName.trim()}\n${senderEmail.trim()}`
    );
    setPreparedMailto(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`);
  };

  const handleReset = () => {
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setPreparedMailto(null);
    setError('');
  };

  return (
    <section id="contact" className="border-t border-[#DEDED8] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono text-[#6E717B]">Contact &amp; Opportunities</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-[#121316] leading-[1.08]">
              Open to Data Analytics, ML, and{' '}
              <span className="font-editorial italic font-normal text-[#1D4ED8]">AI Agents</span>{' '}
              opportunities.
            </h2>
            <p className="text-base text-[#52555E] leading-relaxed max-w-lg">
              Whether you are hiring for an analytics or applied AI team, collaborating on open
              source, or want to discuss any project across SQL, Power BI, machine learning, and
              agentic apps, feel free to reach out directly.
            </p>

            {/* Copyable email bar */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DEDED8] bg-[#F6F6F3] text-[#121316] hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#52555E]" />
                    <span className="font-mono text-xs md:text-sm">{PROFILE.email}</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Email Directly</span>
              </a>
            </div>

            {/* Verified external profiles */}
            <div className="pt-6 border-t border-[#E8E8E2] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#121316]">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E717B]" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E717B]" />
              </a>
              <a
                href={PROFILE.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>Kaggle</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E717B]" />
              </a>
            </div>
          </div>

          {/* Right column: Inquiry composer */}
          <div className="lg:col-span-6 lg:pl-6">
            {preparedMailto ? (
              <div className="p-6 md:p-8 rounded-lg border border-[#DEDED8] bg-[#F6F6F3] space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#1D4ED8]">Draft ready</p>
                  <h3 className="font-display text-xl font-semibold text-[#121316]">
                    Your note is ready to send
                  </h3>
                  <p className="text-sm text-[#52555E] leading-relaxed">
                    Open your default mail client below with your pre-filled message addressed to{' '}
                    <span className="font-mono text-[#121316]">{PROFILE.email}</span>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open in your email app</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-sm font-medium rounded-md border border-[#DEDED8] bg-white text-[#121316] hover:border-[#121316] transition-colors whitespace-nowrap"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 rounded-lg border border-[#DEDED8] bg-[#F6F6F3] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#52555E]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Verma"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DEDED8] bg-white text-[#121316] placeholder:text-[#9A9DA6] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#52555E]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DEDED8] bg-white text-[#121316] placeholder:text-[#9A9DA6] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#52555E]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a role, analytics problem, or project you'd like to discuss..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DEDED8] bg-white text-[#121316] placeholder:text-[#9A9DA6] focus:border-[#1D4ED8] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#6E717B]">
                    Based in {PROFILE.location}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Prepare Email</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
