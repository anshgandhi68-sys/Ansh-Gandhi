'use client';

import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { socialLinks, contactDetails } from '@/data/social-links';
import Reveal from './Reveal';

const EMPTY_FORM = {
  name: '',
  email: '',
  subject: 'Venture & Collaboration',
  message: '',
  honeypot: '',
};

const fieldClass =
  'w-full px-4 py-3 rounded-xl bg-night/70 border border-cream/10 text-cream placeholder-cream/30 text-sm focus:outline-none focus:border-amber/70 transition-colors';
const labelClass = 'block text-[11px] uppercase tracking-[0.2em] text-ash mb-2';

export default function Contact() {
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessageId, setSubmittedMessageId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactDetails.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formState.name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }
    if (!formState.email.trim() || !formState.email.includes('@')) {
      setErrorMessage('Please provide a valid professional email address.');
      return;
    }
    if (formState.message.trim().length < 10) {
      setErrorMessage('Message must contain at least 10 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to dispatch message relay. Please try again or email directly.');
      } else {
        setSubmittedMessageId(data.messageId);
      }
    } catch {
      setErrorMessage('Network error communicating with contact relay server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-40 border-t border-cream/[0.06] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[90vw] h-[60vh] rounded-[50%] bg-amber/[0.06] blur-3xl pointer-events-none"
      />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-6xl">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ash">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Open for internships, AI collaborations &amp; venture talks
          </span>
          <h2 className="mt-6 text-[clamp(42px,7.5vw,112px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            Have a project in mind?
            <span className="block text-cream/35">Let&apos;s build it together.</span>
          </h2>
          <p className="mt-7 max-w-xl text-[15px] sm:text-base leading-relaxed text-ash">
            For startup conversations, technology collaboration, research discussions and professional opportunities.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contactDetails.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cream text-night text-[13px] font-semibold hover:bg-lamp transition-colors"
            >
              <Icon icon="solar:letter-linear" className="w-4 h-4" />
              {contactDetails.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-cream/15 text-cream text-[13px] hover:bg-cream/[0.06] transition-colors"
            >
              <Icon icon={copied ? 'solar:check-circle-linear' : 'solar:copy-linear'} className="w-4 h-4" />
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a
              href="#ventures"
              className="inline-flex items-center gap-2 px-4 py-3 text-[13px] text-ash hover:text-cream transition-colors"
            >
              View my work <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Profiles */}
          <Reveal className="lg:col-span-5">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-ash">Official profiles</h3>
            <ul className="mt-5 border-t border-cream/10">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 border-b border-cream/10"
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-cream/[0.05] text-amber grid place-items-center">
                        <Icon icon={item.icon} className="w-4 h-4" />
                      </span>
                      <span>
                        <span className="block text-[14px] font-semibold text-cream group-hover:text-lamp transition-colors">
                          {item.name}
                        </span>
                        <span className="block text-[12px] text-ash">
                          {item.handle}
                          {item.note && <span className="text-cream/35"> · {item.note}</span>}
                        </span>
                      </span>
                    </span>
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      className="w-4 h-4 text-cream/40 group-hover:text-cream group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12.5px] text-ash">
              Ventures: <span className="text-cream/80">{contactDetails.ventureEmail}</span> · {contactDetails.location} ·{' '}
              {contactDetails.timezone}
            </p>
          </Reveal>

          {/* Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="p-6 sm:p-9 rounded-[28px] bg-coal border border-cream/[0.08]">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-cream/[0.07]">
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-cream">Send a message</h3>
                  <p className="text-[12px] text-ash mt-0.5">I read every one.</p>
                </div>
                <Icon icon="solar:chat-square-like-linear" className="w-6 h-6 text-amber" />
              </div>

              {submittedMessageId ? (
                <div className="py-10 text-center">
                  <span className="mx-auto w-14 h-14 rounded-full bg-emerald-400/15 text-emerald-300 grid place-items-center">
                    <Icon icon="solar:check-circle-bold" className="w-8 h-8" />
                  </span>
                  <h4 className="mt-5 text-2xl font-medium tracking-tight text-cream">Message received</h4>
                  <p className="mt-2 text-[13.5px] text-ash max-w-sm mx-auto">
                    Your inquiry has been validated and recorded on the platform record.
                  </p>
                  <p className="mt-4 inline-block px-3 py-2 rounded-xl bg-night/70 border border-cream/10 text-[11.5px] text-amber">
                    Ref: {submittedMessageId}
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`mailto:${contactDetails.email}?subject=${encodeURIComponent(`[${formState.subject}] Inquiry from ${formState.name}`)}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\nRef: ${submittedMessageId}\n\nMessage:\n${formState.message}`)}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-cream text-night text-[12.5px] font-semibold hover:bg-lamp transition-colors"
                    >
                      Open in email
                      <Icon icon="solar:letter-linear" className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMessageId(null);
                        setFormState(EMPTY_FORM);
                      }}
                      className="px-4 py-2.5 rounded-full border border-cream/15 text-[12.5px] text-cream hover:bg-cream/[0.06] transition-colors"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMessage && (
                    <div role="alert" className="p-3.5 rounded-xl bg-coral/15 border border-coral/30 text-[13px] text-cream flex items-center gap-2">
                      <Icon icon="solar:danger-triangle-bold" className="w-4 h-4 text-coral shrink-0" />
                      {errorMessage}
                    </div>
                  )}

                  {/* Honeypot (hidden from real visitors) */}
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="hp_field">Do not fill</label>
                    <input
                      id="hp_field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.honeypot}
                      onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>Your name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Founder, Investor, or Collaborator"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="name@organization.com"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>Topic</label>
                    <select
                      id="subject"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="Venture & Collaboration">Venture &amp; Collaboration</option>
                      <option value="flomera.in Discussion">flomera.in (Old name: Polyglot) Discussion</option>
                      <option value="Workivo Discussion">Workivo Marketplace Discussion</option>
                      <option value="Technology & AI Architecture">Technology &amp; AI Architecture</option>
                      <option value="Research & Theoretical Inquiries">Research &amp; Theoretical Inquiries</option>
                      <option value="General Professional Connection">General Professional Connection</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Message</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share context on what you are building or exploring..."
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full py-3.5 rounded-full bg-cream text-night text-[13px] font-semibold hover:bg-lamp transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending…' : 'Send message'}
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
