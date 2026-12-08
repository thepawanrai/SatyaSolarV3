import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { trackConversionEvent } from '../../utils/analytics';
import {
  WEB3FORMS_ACCESS_KEY,
  isValidTenDigitPhone,
  submitToWeb3Forms,
} from '../../utils/web3forms';
import { PrimaryButton } from './Button';
import { LoadingIndicator } from './LoadingIndicator';

interface ContactFormProps {
  defaultSegment?: string;
  mode?: 'contact' | 'site_visit';
  source?: string;
  submitLabel?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const REQUIREMENT_MCQ_OPTIONS = [
  'Residential Rooftop Solar',
  'Commercial / Industrial Solar',
  'Free Solar Site Visit & Consultation',
] as const;

export function ContactForm({
  defaultSegment = 'Residential',
  mode = 'contact',
  source,
  submitLabel,
  compact = false,
  onSuccess,
}: ContactFormProps) {
  const initialOption =
    defaultSegment.includes('Commercial') || defaultSegment.includes('Industrial')
      ? REQUIREMENT_MCQ_OPTIONS[1]
      : mode === 'site_visit'
        ? REQUIREMENT_MCQ_OPTIONS[2]
        : REQUIREMENT_MCQ_OPTIONS[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [selectedOption, setSelectedOption] = useState<string>(initialOption);
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot spam trap

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteUrl.trim()) {
      setStatus('success');
      setFeedback('Thank you! Your request has been recorded.');
      return;
    }

    if (fullName.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your full name.');
      return;
    }
    if (!isValidTenDigitPhone(phone)) {
      setStatus('error');
      setFeedback('Please provide a valid 10-digit mobile number.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const endpoint = mode === 'site_visit' ? '/api/v1/leads' : '/api/v1/contact';
    const effectiveSource = source || (mode === 'site_visit' ? 'site_visit_form' : 'contact_form');
    const inferredCategory =
      selectedOption === REQUIREMENT_MCQ_OPTIONS[1] ? 'Commercial' : 'Residential';

    const formattedMessage = [
      `Requirement: ${selectedOption}`,
      `Mobile: ${phone.trim()}`,
      `City: ${city.trim() || 'Lucknow'}`,
      `Source: ${effectiveSource}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: fullName,
          email: email || undefined,
          phone,
          city: city || 'Lucknow',
          requirement: selectedOption,
          source: effectiveSource,
          subject: `${mode === 'site_visit' ? 'Site Visit Request' : 'Solar Enquiry'} - ${fullName.trim()} (${city.trim() || 'Lucknow'})`,
          message: formattedMessage,
        }),
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            mobile: phone,
            phone,
            email,
            city,
            customerCategory: inferredCategory,
            interestedService: selectedOption,
            interestedSolution: selectedOption,
            message: message.trim(),
            source: effectiveSource,
            enquirySource: effectiveSource,
            website_url: websiteUrl,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setStatus('error');
        setFeedback(web3Result.message || dbResult.message || 'Please check your input and try again.');
        return;
      }

      setStatus('success');
      setFeedback(
        dbResult.ok && dbResult.message
          ? dbResult.message
          : 'Thank you for contacting Satya Solar Solution. Our Lucknow team has received your enquiry and will respond shortly.',
      );
      trackConversionEvent(
        mode === 'site_visit' ? 'site_visit_submission' : 'contact_submission',
        { category: inferredCategory, source: effectiveSource },
      );
      setFullName('');
      setPhone('');
      setEmail('');
      setCity('Lucknow');
      setSelectedOption(initialOption);
      setMessage('');
      if (onSuccess) onSuccess();
    } catch {
      setStatus('error');
      setFeedback('Unable to send right now. Please call or WhatsApp +91 9889285285.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-[#217B3F]/30 bg-[#EAF5EE] dark:bg-[#1F2937] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h4 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
              Thank You - Request Recorded
            </h4>
            <p className="mt-1 text-sm text-[#164059]/80 dark:text-[#CBD5E1]">{feedback}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-4 text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full h-[44px] rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 text-sm text-[#164059] dark:text-[#F9FAFB] placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FBD40B] focus:border-transparent transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1.5 whitespace-nowrap';

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      {/* Hidden Spam Honeypot */}
      <input
        type="text"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        value={websiteUrl}
        onChange={(e) => setWebsiteUrl(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      {status === 'error' ? (
        <div
          role="alert"
          className="rounded-lg border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/40 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {/* Vertical stack showcasing all form fields cleanly */}
      <div className="flex flex-col space-y-3.5">
        <div>
          <label htmlFor="contact-fullName" className={labelClass}>
            Name *
          </label>
          <input
            id="contact-fullName"
            name="name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              Mobile Number *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-city" className={labelClass}>
              City *
            </label>
            <input
              id="contact-city"
              name="city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Lucknow"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-requirement" className={labelClass}>
              Requirement *
            </label>
            <select
              id="contact-requirement"
              name="requirement"
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              className={inputClass}
            >
              {REQUIREMENT_MCQ_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!compact ? (
          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message / Rooftop Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your approximate roof area, monthly electricity bill, or preferred callback time..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-[#F9FAFB] placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FBD40B] focus:border-transparent transition-colors"
            />
          </div>
        ) : null}

        <div className="pt-1">
          {status === 'submitting' ? (
            <div className="h-[44px] flex items-center justify-center">
              <LoadingIndicator label="Submitting..." />
            </div>
          ) : (
            <PrimaryButton type="submit" className="w-full h-[46px] whitespace-nowrap">
              {submitLabel ||
                (mode === 'site_visit' ? 'Book Site Visit' : 'Submit Enquiry')}
            </PrimaryButton>
          )}
        </div>
      </div>
    </form>
  );
}
