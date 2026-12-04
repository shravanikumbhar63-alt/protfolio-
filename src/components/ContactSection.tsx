import { Check, CheckCircle2, Copy, Github, Linkedin, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { type FormEvent, useEffect, useState } from 'react';
import { EDITABLE_LINKS, SERVICES } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  fullName: string;
  email: string;
  country: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
}

interface SubmissionResult {
  inquiryId: string;
  submittedAt: string;
  message: string;
}

const BUDGET_OPTIONS = [
  'Internship / Full-Time Role',
  'Under $300 / ₹25,000',
  '$300 – $800 / ₹25,000 – ₹65,000',
  '$800 – $2,000 / ₹65,000 – ₹1,60,000',
  '$2,000+ / Custom Scope',
];

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  country: '',
  companyName: '',
  serviceRequired: SERVICES[0].title,
  projectBudget: BUDGET_OPTIONS[1],
  projectDescription: '',
};

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [linkNotice, setLinkNotice] = useState<string>('');

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.country.trim().length < 2) {
      errors.country = 'Please enter your country.';
    }
    if (!form.serviceRequired) {
      errors.serviceRequired = 'Please select a service.';
    }
    if (!form.projectBudget) {
      errors.projectBudget = 'Please select a budget range.';
    }
    if (form.projectDescription.trim().length < 15) {
      errors.projectDescription = 'Please share at least 15 characters about your project or role.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    setResult(null);

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        inquiryId?: string;
        submittedAt?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(payload.error || 'Unable to submit your inquiry. Please check your details.');
        return;
      }

      setResult({
        inquiryId: payload.inquiryId || 'INQ-SAVED',
        submittedAt: payload.submittedAt || new Date().toISOString(),
        message: payload.message || 'Your inquiry has been received.',
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError('Network error while contacting the server. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EDITABLE_LINKS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setLinkNotice(`Email: ${EDITABLE_LINKS.email}`);
    }
  };

  const handlePlaceholderNotice = (channelName: string) => {
    setLinkNotice(
      `${channelName} link can be personalized in src/data/portfolioData.ts under EDITABLE_LINKS.`
    );
    window.setTimeout(() => setLinkNotice(''), 4000);
  };

  const serviceOptions = [...SERVICES.map((s) => s.title), 'Internship / Collaboration'];

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading & Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-emerald-400">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Have an Idea? Let&apos;s Build Something Amazing.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                I&apos;m open to internships, freelance projects, collaborations, and opportunities
                to work with innovative businesses around the world.
              </p>

              {/* Direct Contact Channels */}
              <div className="mt-8 space-y-3">
                {/* Email */}
                <div className="glass-surface flex items-center justify-between gap-3 rounded-xl px-4 py-3.5">
                  <a
                    href={`mailto:${EDITABLE_LINKS.email}`}
                    className="flex items-center gap-3 min-w-0 text-sm text-slate-200 hover:text-emerald-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="truncate">{EDITABLE_LINKS.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-emerald-400/40 hover:text-white transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                {!EDITABLE_LINKS.linkedin.isPlaceholder && EDITABLE_LINKS.linkedin.url ? (
                  <a
                    href={EDITABLE_LINKS.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-4 w-4 shrink-0 text-violet-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">LinkedIn</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.linkedin.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-emerald-400 shrink-0">Connect</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderNotice('LinkedIn')}
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-4 w-4 shrink-0 text-violet-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">LinkedIn</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.linkedin.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">Connect</span>
                  </button>
                )}

                {/* GitHub */}
                {!EDITABLE_LINKS.github.isPlaceholder && EDITABLE_LINKS.github.url ? (
                  <a
                    href={EDITABLE_LINKS.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">GitHub</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.github.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-emerald-400 shrink-0">Repositories</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderNotice('GitHub')}
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">GitHub</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.github.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">Repositories</span>
                  </button>
                )}

                {/* WhatsApp */}
                {!EDITABLE_LINKS.whatsapp.isPlaceholder && EDITABLE_LINKS.whatsapp.url ? (
                  <a
                    href={EDITABLE_LINKS.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">WhatsApp</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.whatsapp.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-emerald-400 shrink-0">Message</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderNotice('WhatsApp')}
                    className="glass-surface glass-surface-hover flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white">WhatsApp</div>
                        <div className="text-xs text-slate-400 truncate">
                          {EDITABLE_LINKS.whatsapp.display}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">Message</span>
                  </button>
                )}

                {linkNotice && (
                  <p role="status" className="text-xs text-violet-300 pt-1">
                    {linkNotice}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-8 text-xs text-slate-500">
              Based in Maharashtra, India · Available for remote projects worldwide.
            </p>
          </motion.div>

          {/* Right Column: Validated Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              {result ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Inquiry Received
                  </h3>
                  <p className="mt-2 mx-auto max-w-md text-sm leading-relaxed text-slate-300">
                    {result.message}
                  </p>
                  <div className="mt-5 inline-block rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-xs text-slate-300 font-mono">
                    Reference: {result.inquiryId}
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-slate-300">
                        Full Name <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-rose-400">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                        Email Address <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="country" className="block text-xs font-medium text-slate-300">
                        Country <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="country"
                        name="country"
                        type="text"
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        placeholder="India, USA, UK, Germany..."
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                      {fieldErrors.country && (
                        <p className="mt-1 text-xs text-rose-400">{fieldErrors.country}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-xs font-medium text-slate-300">
                        Company Name <span className="text-slate-500">(Optional)</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Organization or startup"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Service Required <span className="text-emerald-400">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={form.serviceRequired}
                        onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.serviceRequired && (
                        <p className="mt-1 text-xs text-rose-400">{fieldErrors.serviceRequired}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectBudget"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Project Budget <span className="text-emerald-400">*</span>
                      </label>
                      <select
                        id="projectBudget"
                        name="projectBudget"
                        value={form.projectBudget}
                        onChange={(e) => setForm({ ...form, projectBudget: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.projectBudget && (
                        <p className="mt-1 text-xs text-rose-400">{fieldErrors.projectBudget}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Project Description <span className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      required
                      value={form.projectDescription}
                      onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                      placeholder="Tell me about your goals, timeline, or internship opportunity..."
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1 text-xs text-rose-400">{fieldErrors.projectDescription}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                    <p className="text-xs text-slate-400">
                      Validated and recorded directly on the backend server.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
