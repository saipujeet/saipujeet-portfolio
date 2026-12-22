import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { SectionHeader } from '../components/ui/SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'no-backend' | 'error';

export function ContactPage() {
  const emailSocial = profileData.socials.find((s) => s.id === 'email');
  const githubSocial = profileData.socials.find((s) => s.id === 'github');
  const linkedinSocial = profileData.socials.find((s) => s.id === 'linkedin');

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const realEmail =
    emailSocial && !emailSocial.isPlaceholder && emailSocial.url
      ? emailSocial.url.replace(/^mailto:/i, '')
      : null;

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (data.message.trim().length < 15) {
      next.message = 'Please include a message (at least 15 characters).';
    }
    return next;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('idle');
      return;
    }

    // Never pretend a message was delivered if no backend endpoint is configured
    if (!profileData.contactForm.endpointUrl) {
      setSubmitState('no-backend');
      return;
    }

    setSubmitState('submitting');
    try {
      const res = await fetch(profileData.contactForm.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setSubmitState('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState('error');
    }
  };

  const formattedDraft = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;

  const mailtoHref = realEmail
    ? `mailto:${realEmail}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      )}`
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="Contact"
        title="Get in touch about Java & Backend roles."
        description="Connect directly via GitHub, LinkedIn, or email—or compose a validated message below."
      />

      {/* Social Links Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card interactive className="flex flex-col justify-between p-5">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-white">Email</h2>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">
              {emailSocial?.value ?? '[your.email@example.com]'}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {realEmail ? (
              <>
                <a
                  href={`mailto:${realEmail}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 hover:text-white"
                >
                  <span>Email Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('email', realEmail)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  {copiedId === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <PlaceholderTag
                label="Set email in profile.ts"
                title={emailSocial?.placeholderNote}
              />
            )}
          </div>
        </Card>

        <Card interactive className="flex flex-col justify-between p-5">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-white">
              <Github className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-white">GitHub</h2>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">
              {githubSocial?.value}
            </p>
          </div>
          <div className="mt-4">
            {githubSocial?.url ? (
              <a
                href={githubSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:border-sky-400/50 hover:bg-slate-800"
              >
                <span>View GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <PlaceholderTag label="Set GitHub URL" />
            )}
          </div>
        </Card>

        <Card interactive className="flex flex-col justify-between p-5">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-white">LinkedIn</h2>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">
              {linkedinSocial?.value}
            </p>
          </div>
          <div className="mt-4">
            {linkedinSocial && !linkedinSocial.isPlaceholder && linkedinSocial.url ? (
              <a
                href={linkedinSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25 hover:text-white"
              >
                <span>Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <PlaceholderTag
                label="Set LinkedIn URL"
                title={linkedinSocial?.placeholderNote}
              />
            )}
          </div>
        </Card>
      </div>

      {/* Form + Optional City-Level Map */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Validated Contact Form */}
        <Card className="p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-white">Send a Message</h2>
            {!profileData.contactForm.endpointUrl ? (
              <PlaceholderTag
                label="Form endpoint unconfigured"
                title="Set contactForm.endpointUrl in src/data/profile.ts to enable live submission."
              />
            ) : null}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Includes full client-side validation. Until a real backend/form endpoint is configured, validated messages offer a direct copy or email-client fallback instead of faking delivery.
          </p>

          <form onSubmit={(e) => void handleSubmit(e)} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1 text-xs text-rose-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-1 text-xs text-rose-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }));
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Java / Backend Developer Opportunity"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
              {errors.subject ? (
                <p id="contact-subject-error" className="mt-1 text-xs text-rose-400">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share a quick note about the role, team, or project..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="mt-1.5 w-full resize-y rounded-lg border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
              {errors.message ? (
                <p id="contact-message-error" className="mt-1 text-xs text-rose-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={submitState === 'submitting'}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {submitState === 'submitting' ? 'Sending…' : 'Validate & Send Message'}
              </span>
            </Button>

            {/* Honest feedback panels */}
            {submitState === 'sent' ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>Thank you! Your message has been submitted.</p>
              </div>
            ) : null}

            {submitState === 'no-backend' ? (
              <div
                role="status"
                className="space-y-3 rounded-xl border border-amber-500/35 bg-amber-500/[0.08] p-4 text-xs leading-relaxed text-slate-200 sm:text-sm"
              >
                <div className="flex items-start gap-2 text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>
                    Your message passed validation, but no live form backend is configured yet
                    (set <code className="font-mono text-xs">contactForm.endpointUrl</code> in{' '}
                    <code className="font-mono text-xs">src/data/profile.ts</code>). Nothing was
                    sent over the network.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {mailtoHref ? (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-100 hover:bg-sky-500/30"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => void handleCopy('draft', formattedDraft)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    {copiedId === 'draft' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Draft Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : null}

            {submitState === 'error' ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>Could not submit the message right now. Please try email or GitHub instead.</p>
              </div>
            ) : null}
          </form>
        </Card>

        {/* Optional City-Level Map */}
        <Card className="flex flex-col p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">Location (City-Level Only)</h2>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            For privacy, this portfolio never exposes a precise residential address.
          </p>

          <div className="mt-5 flex-1">
            {profileData.cityMap.enabled && profileData.cityMap.embedUrl ? (
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                <iframe
                  title={`City-level map of ${profileData.cityMap.cityLabel}`}
                  src={profileData.cityMap.embedUrl}
                  loading="lazy"
                  className="h-72 w-full border-0 grayscale-[20%] contrast-[1.05]"
                />
                <div className="border-t border-slate-800 px-3.5 py-2.5 text-xs text-slate-300">
                  {profileData.cityMap.cityLabel}
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-950/55 p-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-sky-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-white">
                  {profileData.cityMap.cityLabel}
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400">
                  Optional city-level map is disabled by default. To enable it, set{' '}
                  <code className="font-mono text-slate-200">cityMap.enabled: true</code> and a
                  city-zoom OpenStreetMap embed URL in{' '}
                  <code className="font-mono text-slate-200">src/data/profile.ts</code>.
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
