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
    <section id="contact" className="relative py-24 bg-cream-150">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <SectionHeading
          eyebrow="CONNECT WITH ME"
          title="Start A Conversation"
          subtitle="Open to internships, full-stack projects, and intelligent software collaborations."
        />

        {/* Centered 3 Direct Channel Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {/* Email & Phone */}
          <a
            href={`mailto:${email}`}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-cream-300/80 hover:border-apricot-400 shadow-luxe-sm hover:shadow-luxe-md transition-all group"
          >
            <span className="w-11 h-11 rounded-xl btn-gold-sheen text-white flex items-center justify-center mb-3">
              <Mail size={20} />
            </span>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-apricot-600">
              Personal Email
            </span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-charcoal-900 mt-1 break-all">
              {email}
            </span>
            {phone && (
              <span className="font-mono text-[11px] text-charcoal-500 mt-1.5 flex items-center gap-1">
                <Phone size={11} className="text-apricot-600" />
                <span>{phone}</span>
              </span>
            )}
          </a>

          {/* Location */}
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-cream-300/80 shadow-luxe-sm">
            <span className="w-11 h-11 rounded-xl btn-gold-sheen text-white flex items-center justify-center mb-3">
              <MapPin size={20} />
            </span>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-apricot-600">
              Location
            </span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-charcoal-900 mt-1">
              {location}
            </span>
            <span className="font-sans text-[11px] text-charcoal-500 mt-1.5">
              {institution}
            </span>
          </div>

          {/* Resume Card */}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Midun_D_Resume.pdf"
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-satin text-white border border-apricot-400/40 shadow-luxe-md hover:-translate-y-0.5 transition-all group card-gloss-shine"
          >
            <span className="w-11 h-11 rounded-xl btn-gold-sheen text-emeraldLuxe-950 flex items-center justify-center mb-3">
              <FileDown size={20} />
            </span>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-apricot-300">
              Curriculum Vitae
            </span>
            <span className="font-serif text-2xl font-normal text-white mt-0.5">
              Resume
            </span>
            <span className="font-sans text-[11px] text-emeraldLuxe-100 mt-1">
              View & Download PDF
            </span>
          </a>
        </div>

        {/* Social Bar */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors shadow-sm"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${email}`}
            className="p-3 rounded-xl bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors shadow-sm"
            aria-label="Email Direct"
          >
            <Mail size={18} />
          </a>
          {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors shadow-sm"
              aria-label="Twitter Profile"
            >
              <Twitter size={18} />
            </a>
          )}
        </div>

        {/* Direct Message Card */}
        <div className="w-full">
          <EditorialCard variant="white" className="p-7 sm:p-10">
            <div className="text-center mb-7">
              <h3 className="font-serif text-3xl font-normal text-charcoal-900 mb-1.5 flex items-center justify-center gap-2.5">
                <MessageSquare size={22} className="text-apricot-600" />
                <span>Send Direct Message</span>
              </h3>
              <p className="font-sans text-xs sm:text-sm text-charcoal-600">
                Messages submitted here are delivered directly to Midun's inbox (
                <span className="font-mono text-emeraldLuxe-800 font-semibold">{email}</span>).
              </p>
            </div>

            {status === 'success' ? (
              <div className="p-8 text-center rounded-2xl bg-cream-150 border border-apricot-400">
                <CheckCircle2 size={38} className="text-emeraldLuxe-700 mx-auto mb-3" />
                <h4 className="font-serif text-2xl text-charcoal-900 mb-1">
                  Message Dispatched Successfully!
                </h4>
                <p className="font-sans text-sm text-charcoal-600 mb-5">
                  Thank you! Your message has been sent straight to{' '}
                  <strong className="text-emeraldLuxe-800">{email}</strong>.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-lg btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-xs uppercase tracking-wider"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-charcoal-700 mb-1.5 text-left">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-charcoal-900 placeholder-charcoal-500/60 focus:outline-none focus:border-emeraldLuxe-700 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-charcoal-700 mb-1.5 text-left">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. name@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-charcoal-900 placeholder-charcoal-500/60 focus:outline-none focus:border-emeraldLuxe-700 text-sm font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-charcoal-700 mb-1.5 text-left">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Internship Opportunity / Full Stack Project"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-charcoal-900 placeholder-charcoal-500/60 focus:outline-none focus:border-emeraldLuxe-700 text-sm font-sans"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-charcoal-700 mb-1.5 text-left">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your note, internship opportunity, or project inquiry here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-charcoal-900 placeholder-charcoal-500/60 focus:outline-none focus:border-emeraldLuxe-700 text-sm font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 rounded-xl btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-xs sm:text-sm tracking-[0.16em] uppercase flex items-center justify-center gap-2 group disabled:opacity-50"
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
