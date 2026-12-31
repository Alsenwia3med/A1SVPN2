import { type FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { INQUIRY_OPTIONS } from '../data/content';
import { BrandLockup } from './BrandMark';
import { ScrollReveal } from './ScrollReveal';

const WHATSAPP_NUMBER_RAW = '60143646834';

interface FormState {
  name: string;
  company: string;
  email: string;
  interest: string;
  details: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  interest: INQUIRY_OPTIONS[0],
  details: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello A1S VPN Team, I would like to inquire about the VPN website and platform.',
      '',
      `Name: ${form.name.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Email: ${form.email.trim()}`,
      `Interested In: ${form.interest}`,
      `Project Details: ${form.details.trim()}`,
    ].filter((line) => line !== null);
    return lines.join('\n');
  }, [form]);

  const whatsappUrl = useMemo(
    () => `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(formattedMessage)}`,
    [formattedMessage]
  );

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.details.trim()) {
      nextErrors.details = 'Please describe your VPN project briefly.';
    } else if (form.details.trim().length < 10) {
      nextErrors.details = 'Please share a bit more detail (at least 10 characters) so our team can assist you.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    setCopied(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="contact" data-nav-theme="dark" className="bg-[#060B11] text-white">
      {/* Contact Inquiry Card */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-[#0EA5B7]/12 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          <ScrollReveal>
            <div className="grid gap-12 rounded-3xl border border-white/10 bg-[#0B141E] p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
              {/* Left Info Column */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-wider text-[#38D9E8]">
                    Let’s Build Your VPN Brand
                  </p>
                  <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px] text-balance">
                    Tell us about your vision.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    Share a few details about your VPN project and our team will unlock
                    your direct WhatsApp brief immediately.
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
                  <div className="flex items-center gap-3 text-slate-200">
                    <MessageCircle className="h-4 w-4 text-[#38D9E8]" aria-hidden="true" />
                    <span className="font-medium">
                      Direct WhatsApp unlocked after form submission
                    </span>
                  </div>
                  <a
                    href="mailto:hello@a1svpn.com"
                    className="flex items-center gap-3 text-slate-200 transition-colors hover:text-[#38D9E8]"
                  >
                    <Mail className="h-4 w-4 text-[#38D9E8]" aria-hidden="true" />
                    <span className="font-medium">hello@a1svpn.com</span>
                  </a>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Globe className="h-4 w-4 text-[#38D9E8]" aria-hidden="true" />
                    <span>Kuala Lumpur, Malaysia — Remote-first team</span>
                  </div>
                </div>
              </div>

              {/* Right Interactive Form Column */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="flex h-full min-h-[340px] flex-col items-start justify-center rounded-2xl border border-[#38D9E8]/30 bg-[#0EA5B7]/10 p-7 sm:p-8">
                    <CheckCircle2
                      className="h-10 w-10 text-[#38D9E8]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      Your message is ready to send, {form.name.trim().split(' ')[0]}.
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-200">
                      Click below to start a private conversation with our team on WhatsApp
                      with your VPN inquiry pre-filled.
                    </p>

                    <pre className="mt-4 w-full overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#060B11]/70 p-4 font-mono text-xs leading-relaxed text-slate-300">
                      {formattedMessage}
                    </pre>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-[#06110A] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#38D9E8]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg px-3 text-xs font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your name"
                          className="h-11 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38D9E8] focus:outline-none focus:ring-1 focus:ring-[#38D9E8]"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-company"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Company
                        </label>
                        <input
                          id="inquiry-company"
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm({ ...form, company: e.target.value })
                          }
                          placeholder="Your company"
                          className="h-11 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38D9E8] focus:outline-none focus:ring-1 focus:ring-[#38D9E8]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@company.com"
                          className="h-11 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38D9E8] focus:outline-none focus:ring-1 focus:ring-[#38D9E8]"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-interest"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Interested In
                        </label>
                        <select
                          id="inquiry-interest"
                          value={form.interest}
                          onChange={(e) =>
                            setForm({ ...form, interest: e.target.value })
                          }
                          className="h-11 w-full rounded-lg border border-white/15 bg-[#0E1924] px-3.5 text-sm text-white transition-colors focus:border-[#38D9E8] focus:outline-none focus:ring-1 focus:ring-[#38D9E8]"
                        >
                          {INQUIRY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#0B141E]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-details"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="inquiry-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => {
                          setForm({ ...form, details: e.target.value });
                          if (errors.details)
                            setErrors({ ...errors, details: undefined });
                        }}
                        placeholder="Tell us about your VPN brand vision..."
                        className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38D9E8] focus:outline-none focus:ring-1 focus:ring-[#38D9E8]"
                      />
                      {errors.details && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.details}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0EA5B7] to-[#38D9E8] px-6 text-sm font-semibold text-[#060B11] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B141E]"
                    >
                      <span>Send Inquiry via WhatsApp</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center">
                <BrandLockup tone="dark" size="md" />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Premium white-label VPN technology for brands, agencies, and
                enterprises.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 text-sm md:col-span-7">
              <div>
                <p className="mb-3 text-xs font-semibold text-white">Company</p>
                <ul className="space-y-2.5 text-slate-400">
                  <li>
                    <a href="#services" className="transition-colors hover:text-white">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#white-label" className="transition-colors hover:text-white">
                      White-Label
                    </a>
                  </li>
                  <li>
                    <a href="#why" className="transition-colors hover:text-white">
                      Why Us
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold text-white">Product</p>
                <ul className="space-y-2.5 text-slate-400">
                  <li>
                    <a href="#dashboard" className="transition-colors hover:text-white">
                      Dashboard
                    </a>
                  </li>
                  <li>
                    <a href="#process" className="transition-colors hover:text-white">
                      Process
                    </a>
                  </li>
                  <li>
                    <a href="#audience" className="transition-colors hover:text-white">
                      Customers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold text-white">Get In Touch</p>
                <ul className="space-y-2.5 text-slate-400">
                  <li>
                    <a
                      href="#contact"
                      className="text-xs transition-colors hover:text-white"
                    >
                      Start Project Inquiry
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:hello@a1svpn.com"
                      className="transition-colors hover:text-white"
                    >
                      hello@a1svpn.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400">
            <p>© 2026 A1S VPN. All rights reserved.</p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-[#38D9E8]/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
