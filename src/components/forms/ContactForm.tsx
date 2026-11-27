import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { VEHICLES } from '../../lib/data/vehicles';
import { validateContactSubmission } from '../../lib/validation/contact';
import { ContactApiResponse, ContactSubmissionInput } from '../../types/automotive';

interface ContactFormProps {
  defaultModel?: string;
}

const REGIONS = ['Europe', 'North America', 'Middle East', 'Asia Pacific', 'Other'];
const ENQUIRY_TYPES: ContactSubmissionInput['enquiryType'][] = [
  'Private Commission',
  'Atelier Viewing',
  'Track Experience',
  'Press & Media',
];

export function ContactForm({ defaultModel }: ContactFormProps) {
  const [form, setForm] = useState<ContactSubmissionInput>({
    fullName: '',
    email: '',
    phone: '',
    preferredModel: defaultModel || VEHICLES[0].name,
    enquiryType: 'Private Commission',
    region: 'Europe',
    message: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ContactApiResponse | null>(null);

  const updateField = <K extends keyof ContactSubmissionInput>(
    key: K,
    value: ContactSubmissionInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateContactSubmission(form);
    if (!validation.success) {
      setFieldErrors(validation.errors || {});
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as ContactApiResponse;
      if (!response.ok || !payload.success) {
        if (payload.errors) {
          setFieldErrors(payload.errors);
        }
        setServerError(
          payload.message || 'Unable to submit your enquiry. Please check your entries.'
        );
        return;
      }

      setConfirmation(payload);
    } catch {
      setServerError('Network error while contacting the Valmora Atelier API. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        data-testid="contact-confirmation"
        className="bg-[#111216] border border-[#E5A93C]/50 p-8 md:p-10"
      >
        <div className="flex items-center gap-3 text-[#E5A93C] mb-4">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <span className="font-mono text-xs uppercase tracking-[0.2em]">
            Commission Dossier Registered
          </span>
        </div>
        <h3 className="font-display text-3xl md:text-4xl uppercase text-white">
          Thank You, {form.fullName}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{confirmation.message}</p>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Reference ID
            </dt>
            <dd className="font-mono text-base text-white mt-1 tabular-nums">
              {confirmation.referenceId}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Selected Vehicle
            </dt>
            <dd className="text-white mt-1">{form.preferredModel}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setForm((prev) => ({ ...prev, message: '' }));
          }}
          className="mt-8 px-6 py-3 border border-white/20 text-xs font-mono uppercase tracking-[0.16em] text-white hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#111216] border border-white/10 p-6 sm:p-8 md:p-10 space-y-6"
    >
      {/* Hidden Honeypot Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-950/50 border border-red-500/40 text-red-200 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Lorenzo Visconti"
            aria-invalid={!!fieldErrors.fullName}
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C] transition-colors"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="lorenzo@atelier.it"
            aria-invalid={!!fieldErrors.email}
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C] transition-colors"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Telephone (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+39 051 681 7611"
            aria-invalid={!!fieldErrors.phone}
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C] transition-colors"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="region"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Region *
          </label>
          <select
            id="region"
            name="region"
            value={form.region}
            onChange={(e) => updateField('region', e.target.value)}
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5A93C] transition-colors"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="preferredModel"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Vehicle of Interest *
          </label>
          <select
            id="preferredModel"
            name="preferredModel"
            value={form.preferredModel}
            onChange={(e) => updateField('preferredModel', e.target.value)}
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5A93C] transition-colors"
          >
            {VEHICLES.map((v) => (
              <option key={v.slug} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
          >
            Enquiry Type *
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={form.enquiryType}
            onChange={(e) =>
              updateField('enquiryType', e.target.value as ContactSubmissionInput['enquiryType'])
            }
            className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5A93C] transition-colors"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-[0.15em] text-zinc-300 mb-2"
        >
          Specification &amp; Commission Notes *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Share preferred exterior finish, delivery timeline, or private studio viewing preferences..."
          aria-invalid={!!fieldErrors.message}
          className="w-full px-4 py-3 bg-[#09090b] border border-white/15 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C] transition-colors resize-y"
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-zinc-500">
          Validated server-side via Zod. Direct response within 24 business hours.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f0b94f] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Registering...</span>
            </>
          ) : (
            <>
              <span>Submit Commission Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
