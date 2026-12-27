import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | backend_missing | error
  const [preparedData, setPreparedData] = useState(null);

  const validate = () => {
    const nextErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || name.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!email || !EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message || message.length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback silently if clipboard permission is unavailable
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedData) return;
    const text = `Name: ${preparedData.name}\nEmail: ${preparedData.email}\n\n${preparedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Fallback silently
    }
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    setPreparedData(payload);

    // If no real backend endpoint is configured, DO NOT fake a "Message sent!" success.
    if (!PERSONAL_INFO.contactFormEndpoint) {
      setStatus('backend_missing');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(PERSONAL_INFO.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const mailtoHref = preparedData
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${preparedData.name}`
      )}&body=${encodeURIComponent(
        `Hi Jyothika,\n\n${preparedData.message}\n\nFrom: ${preparedData.name} (${preparedData.email})`
      )}`
    : `mailto:${PERSONAL_INFO.email}`;

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            description="I am a fresher looking for entry-level opportunities in Cloud Support, IT Support, and Junior DevOps. Feel free to reach out!"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="space-y-4">
              {/* Email */}
              <div className="panel panel-hover rounded-2xl p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-white hover:text-cyan-300 transition-colors truncate"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
                  aria-label="Copy email address"
                  title={copiedEmail ? 'Copied!' : 'Copy email'}
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-hover rounded-2xl p-5 flex items-center gap-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-300">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-medium text-white truncate">
                    github.com/jyothika-br
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              {PERSONAL_INFO.linkedin ? (
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel panel-hover rounded-2xl p-5 flex items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-cyan-300">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-white truncate">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>
              ) : (
                <div className="panel rounded-2xl p-5 flex items-center gap-3.5 border-dashed">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 text-slate-500">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">
                      [Add later] — Profile URL not added yet
                    </p>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="panel rounded-2xl p-5 flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-medium text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="panel rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {PERSONAL_INFO.contactFormEndpoint
                    ? 'Fill out the form below to send a message directly.'
                    : 'Inputs are validated here. Since no backend email server is connected yet, submitting prepares a direct email option instead of pretending to send.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#060D1E] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-700/90 focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#060D1E] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-700/90 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your message about an opportunity, project, or question..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl border bg-[#060D1E] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none resize-y ${
                    errors.message
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-slate-700/90 focus:border-cyan-400'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="glow-btn-primary inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === 'submitting'
                    ? 'Sending...'
                    : PERSONAL_INFO.contactFormEndpoint
                    ? 'Send Message'
                    : 'Prepare Message'}
                </span>
              </button>

              {/* Real success ONLY when backend responds 2xx */}
              {status === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200 flex items-start gap-2.5"
                >
                  <Check className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                  <p>
                    Thank you! Your message has been submitted successfully. I
                    will get back to you soon.
                  </p>
                </div>
              )}

              {/* Honest notice when no backend endpoint is configured */}
              {status === 'backend_missing' && (
                <div
                  role="status"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-amber-100">
                    <AlertCircle className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Your message was validated, not sent automatically
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-amber-100/85 leading-relaxed">
                        No backend email service is connected yet. To actually
                        deliver this message, click below to open it in your
                        email app or copy it and send to{' '}
                        <span className="font-mono text-white">
                          {PERSONAL_INFO.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-7">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-500/20 border border-cyan-400/50 px-3.5 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/30 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Real error state when backend fails */}
              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200 flex items-start gap-2.5"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
                  <p>
                    Something went wrong while sending your message. Please try
                    emailing directly at{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="underline font-medium text-white"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
