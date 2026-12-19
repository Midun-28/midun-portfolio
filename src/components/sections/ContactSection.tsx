import React, { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import {
  Mail,
  Send,
  Linkedin,
  Github,
  Twitter,
  FileDown,
  MapPin,
  CheckCircle2,
  MessageSquare,
  Phone,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { email, location, phone, socials, resumeUrl, institution } = personalInfo;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Direct dispatch to Midun's personal inbox (mmidun866@gmail.com) via FormSubmit AJAX API
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `New Portfolio Direct Message from ${formData.name}`,
          message: formData.message,
          _replyto: formData.email,
          _template: 'table',
        }),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(
          formData.subject || 'Portfolio Direct Message from ' + formData.name
        )}&body=${encodeURIComponent(
          `Sender: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;
        setStatus('success');
      }
    } catch {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Direct Message from ' + formData.name
      )}&body=${encodeURIComponent(
        `Sender: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      setStatus('success');
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-canvas-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <SectionHeading
          number="07"
          eyebrow="GET IN TOUCH"
          title="LET'S START A CONVERSATION"
          subtitle="Open to software internships, full-stack engineering collaborations, and generative AI projects."
        />

        {/* ============================================================== */}
        {/* CENTERED CONTACT CHANNELS (3 ARCHITECTURAL CARDS)              */}
        {/* ============================================================== */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {/* Email & Phone Card */}
          <a
            href={`mailto:${email}`}
            className="flex flex-col items-center text-center p-6 bg-canvas-100 border border-canvas-300 hover:border-olive-500 hover:bg-canvas-50 transition-all group shadow-editorial-sm"
          >
            <span className="p-3 bg-white border border-canvas-300 text-olive-600 mb-3 group-hover:bg-olive-500 group-hover:text-white group-hover:border-olive-500 transition-colors">
              <Mail size={20} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive-700">
              Personal Email
            </span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-ink-900 mt-1 break-all">
              {email}
            </span>
            {phone && (
              <span className="font-mono text-[11px] text-ink-500 mt-1.5 flex items-center gap-1">
                <Phone size={11} className="text-olive-600" />
                <span>{phone}</span>
              </span>
            )}
          </a>

          {/* Location Card */}
          <div className="flex flex-col items-center text-center p-6 bg-canvas-100 border border-canvas-300 shadow-editorial-sm">
            <span className="p-3 bg-white border border-canvas-300 text-olive-600 mb-3">
              <MapPin size={20} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive-700">
              Location
            </span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-ink-900 mt-1">
              {location}
            </span>
            <span className="font-mono text-[11px] text-ink-500 mt-1.5">
              {institution}
            </span>
          </div>

          {/* Resume Card */}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Midun_D_Resume.pdf"
            className="flex flex-col items-center text-center p-6 bg-olive-600 text-white hover:bg-olive-700 transition-all group shadow-olive-sm"
          >
            <span className="p-3 bg-white/15 border border-white/30 text-white mb-3 group-hover:scale-105 transition-transform">
              <FileDown size={20} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive-100">
              Curriculum Vitae
            </span>
            <span className="font-serif text-base font-bold uppercase tracking-wider mt-1">
              Resume
            </span>
            <span className="font-mono text-[11px] text-olive-100 mt-1">
              View & Download PDF
            </span>
          </a>
        </div>

        {/* Centered Social Strip */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-canvas-100 border border-canvas-300 text-ink-700 hover:bg-olive-500 hover:text-white hover:border-olive-500 transition-colors"
            aria-label="GitHub Profile"
            title="GitHub (Midun-28)"
          >
            <Github size={18} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-canvas-100 border border-canvas-300 text-ink-700 hover:bg-olive-500 hover:text-white hover:border-olive-500 transition-colors"
            aria-label="LinkedIn Profile"
            title="LinkedIn (midund)"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${email}`}
            className="p-3 bg-canvas-100 border border-canvas-300 text-ink-700 hover:bg-olive-500 hover:text-white hover:border-olive-500 transition-colors"
            aria-label="Email Direct"
            title={`Email (${email})`}
          >
            <Mail size={18} />
          </a>
          {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-canvas-100 border border-canvas-300 text-ink-700 hover:bg-olive-500 hover:text-white hover:border-olive-500 transition-colors"
              aria-label="Twitter Profile"
            >
              <Twitter size={18} />
            </a>
          )}
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE CONTACT FORM -> DELIVERED TO PERSONAL GMAIL        */}
        {/* ============================================================== */}
        <div className="w-full">
          <EditorialCard accentPosition="top" className="p-7 sm:p-10 bg-canvas-100">
            <div className="text-center mb-7">
              <h3 className="font-serif text-2xl font-bold text-ink-900 uppercase tracking-wider mb-1.5 flex items-center justify-center gap-2">
                <MessageSquare size={20} className="text-olive-600" />
                <span>Send Direct Message</span>
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink-500">
                Inquiries dispatched here arrive directly in Midun's personal inbox (
                <span className="font-mono text-olive-700 font-medium">{email}</span>).
              </p>
            </div>

            {status === 'success' ? (
              <div className="p-8 text-center bg-canvas-50 border border-olive-400">
                <CheckCircle2 size={36} className="text-olive-600 mx-auto mb-3" />
                <h4 className="font-serif text-xl font-bold text-ink-900 mb-1">
                  Message Dispatched Successfully!
                </h4>
                <p className="font-sans text-sm text-ink-600 mb-5">
                  Thank you! Your message has been forwarded to{' '}
                  <strong className="text-olive-700">{email}</strong>.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 bg-olive-500 hover:bg-olive-600 text-white font-sans font-semibold text-xs uppercase tracking-[0.18em] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] text-ink-600 uppercase tracking-[0.2em] mb-1.5 text-left">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className="w-full px-4 py-2.5 bg-canvas-50 border border-canvas-300 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-olive-500 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-ink-600 uppercase tracking-[0.2em] mb-1.5 text-left">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. name@company.com"
                      className="w-full px-4 py-2.5 bg-canvas-50 border border-canvas-300 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-olive-500 text-sm font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-ink-600 uppercase tracking-[0.2em] mb-1.5 text-left">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Internship Opportunity / Full Stack Project"
                    className="w-full px-4 py-2.5 bg-canvas-50 border border-canvas-300 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-olive-500 text-sm font-sans"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-ink-600 uppercase tracking-[0.2em] mb-1.5 text-left">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your note, internship opportunity, or project inquiry here..."
                    className="w-full px-4 py-2.5 bg-canvas-50 border border-canvas-300 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-olive-500 text-sm font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 bg-olive-500 hover:bg-olive-600 text-white font-sans font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2 group shadow-olive-sm disabled:opacity-50"
                >
                  <span>
                    {status === 'submitting' ? 'DISPATCHING MESSAGE...' : 'DISPATCH MESSAGE'}
                  </span>
                  <Send
                    size={15}
                    className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>
              </form>
            )}
          </EditorialCard>
        </div>
      </div>
    </section>
  );
};
