'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { site } from '@/content/site';
import { serviceInquiryMessage } from '@/lib/service-inquiry';
import { yamContact } from '@/content/yam';
import { googleInquiryFields } from '@/lib/google-inquiry';
import {
  interestOptions,
  projectTypes,
  serviceOptions,
  tradeOptions,
  validateInquiry,
  type InquiryKind,
} from '@/lib/validation';

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  options?: readonly string[];
  error?: string;
  help?: string;
  defaultValue?: string;
  full?: boolean;
  autoComplete?: string;
};
function Field({
  name,
  label,
  type = 'text',
  required = false,
  maxLength,
  options,
  error,
  help,
  defaultValue,
  full = false,
  autoComplete,
}: FieldProps) {
  const shared = {
    id: name,
    name,
    required,
    defaultValue,
    'aria-invalid': !!error,
    'aria-describedby':
      [error ? `${name}-error` : '', help ? `${name}-help` : ''].filter(Boolean).join(' ') ||
      undefined,
  };
  return (
    <div className={`field ${full ? 'full' : ''}`}>
      <label htmlFor={name}>
        {label}
        {required ? ' *' : <span className="optional"> (optional)</span>}
      </label>
      {options ? (
        <select {...shared}>
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea {...shared} maxLength={maxLength} rows={5} />
      ) : (
        <input {...shared} type={type} maxLength={maxLength} autoComplete={autoComplete} />
      )}
      {help && (
        <span className="field-help" id={`${name}-help`}>
          {help}
        </span>
      )}
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const params = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transferForm = useRef<HTMLFormElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{
    message: string;
    success: boolean;
    mock?: boolean;
  } | null>(null);
  const googleDelivery = site.edition === 'construction';
  const available = googleDelivery || !!site.inquiryEndpoint;
  useEffect(() => {
    const restore = () => {
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      transferForm.current?.remove();
      transferForm.current = null;
      setSending(false);
    };
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('pageshow', restore);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      transferForm.current?.remove();
    };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setResult(null);
    const fields = new FormData(event.currentTarget);
    const input = {
      ...Object.fromEntries(fields.entries()),
      kind,
      services: fields.getAll('services'),
      consent: fields.get('consent') === 'on',
    };
    const validation = validateInquiry(input);
    if (!validation.success) {
      setErrors(validation.errors);
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setErrors({});
    if (googleDelivery) {
      if (validation.data.website) {
        setResult({ success: false, message: 'This inquiry could not be accepted.' });
        requestAnimationFrame(() => resultRef.current?.focus());
        return;
      }
      setSending(true);
      try {
        const transfer = document.createElement('form');
        transferForm.current = transfer;
        transfer.action = yamContact.googleForm.action;
        transfer.method = 'POST';
        transfer.hidden = true;
        for (const [name, value] of Object.entries(googleInquiryFields(validation.data))) {
          const field = document.createElement('input');
          field.type = 'hidden';
          field.name = name;
          field.value = value;
          transfer.append(field);
        }
        document.body.append(transfer);
        navigationTimer.current = setTimeout(() => {
          transfer.remove();
          transferForm.current = null;
          setSending(false);
          setResult({
            success: false,
            message: `Submission could not be confirmed. Your entries remain on this page. Please try again or email ${yamContact.email}.`,
          });
          requestAnimationFrame(() => resultRef.current?.focus());
        }, 15000);
        HTMLFormElement.prototype.submit.call(transfer);
      } catch {
        if (navigationTimer.current) clearTimeout(navigationTimer.current);
        transferForm.current?.remove();
        transferForm.current = null;
        setSending(false);
        setResult({
          success: false,
          message: `Your inquiry could not be submitted. Please try again or email ${yamContact.email}.`,
        });
        requestAnimationFrame(() => resultRef.current?.focus());
      }
      return;
    }
    if (!available) {
      setResult({
        success: false,
        message:
          'Inquiry delivery is not available yet. Your information has not been sent. Please check back soon.',
      });
      requestAnimationFrame(() => resultRef.current?.focus());
      return;
    }
    const endpoint = new URL(site.inquiryEndpoint, window.location.origin);
    if (
      endpoint.origin !== window.location.origin ||
      !site.inquiryEndpoint.startsWith('/') ||
      site.inquiryEndpoint.startsWith('//')
    ) {
      setResult({
        success: false,
        message: 'Inquiry delivery is not available yet. Please check back soon.',
      });
      return;
    }
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
        signal: AbortSignal.timeout(15000),
      });
      const data = (await response.json()) as {
        message?: string;
        errors?: Record<string, string>;
        mode?: string;
      };
      if (data.errors) setErrors(data.errors);
      setResult({
        success: response.ok,
        message: data.message || 'Your inquiry could not be delivered. Please try again later.',
        mock: data.mode === 'mock',
      });
      if (response.ok) form.current?.reset();
    } catch {
      setResult({
        success: false,
        message:
          'Delivery could not be confirmed. Please try again later. Your entries have been kept on this page.',
      });
    } finally {
      setSending(false);
      requestAnimationFrame(() => resultRef.current?.focus());
    }
  }
  if (result?.success)
    return (
      <div className="inquiry-form submission-success" ref={resultRef} tabIndex={-1} role="status">
        <p className="eyebrow">{result.mock ? 'Local test only' : 'Inquiry received'}</p>
        <h2>
          {result.mock ? 'Test complete. No email was sent.' : 'Thank you for getting in touch.'}
        </h2>
        <p>{result.message}</p>
        <button className="button button-outline" onClick={() => setResult(null)}>
          Start another inquiry
        </button>
      </div>
    );
  return (
    <>
      <form
        ref={form}
        onSubmit={submit}
        className={`inquiry-form${googleDelivery ? ' google-inquiry-form' : ''}`}
        method="post"
        noValidate
        aria-label={kind === 'quote' ? 'Construction estimate inquiry' : 'General business inquiry'}
      >
        {!available && (
          <p className="form-notice">
            Inquiry delivery is not available yet. Please check back soon.
          </p>
        )}
        {googleDelivery && (
          <p className="form-notice">
            Your inquiry is processed using Google Forms. After submitting, Google will show your
            confirmation.
          </p>
        )}
        <p className="required-hint">Fields marked * are required.</p>
        {Object.keys(errors).length > 0 && (
          <div ref={summary} className="error-summary" tabIndex={-1} role="alert">
            <strong>Please review the highlighted fields.</strong>
            {Object.entries(errors).map(([key, message]) => (
              <a href={`#${key === 'services' ? 'services-group' : key}`} key={key}>
                {key === 'organization' && kind === 'quote' ? 'company' : key}: {message}
              </a>
            ))}
          </div>
        )}
        <div className="form-grid">
          <Field
            name="name"
            label="Name"
            required
            maxLength={100}
            autoComplete="name"
            error={errors.name}
          />
          <Field
            name="email"
            label="Work email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            error={errors.email}
          />
          <Field
            name="organization"
            label={kind === 'quote' ? 'Company' : 'Organization'}
            required
            maxLength={160}
            autoComplete="organization"
            error={errors.organization}
          />
          <Field
            name="phone"
            label="Phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            error={errors.phone}
          />
          {kind === 'general' ? (
            <Field
              name="interest"
              label="Area of interest"
              full
              required
              options={site.edition === 'construction' ? [interestOptions[0]] : interestOptions}
              defaultValue={
                (params.get('interest') || site.edition) === 'healthcare'
                  ? interestOptions[1]
                  : (params.get('interest') || site.edition) === 'technology'
                    ? interestOptions[2]
                    : site.edition === 'construction'
                      ? interestOptions[0]
                      : ''
              }
              error={errors.interest}
            />
          ) : (
            <>
              <Field
                name="projectName"
                label="Project name"
                required
                maxLength={160}
                error={errors.projectName}
              />
              <Field
                name="projectType"
                label="Project type"
                required
                options={projectTypes}
                error={errors.projectType}
              />
              <Field
                name="location"
                label="Project city / state"
                maxLength={160}
                error={errors.location}
              />
              <Field
                name="deadline"
                label="Requested deadline"
                type="date"
                help="A requested date, not a promised turnaround. Timing is confirmed in the quotation."
                error={errors.deadline}
              />
              <fieldset
                id="services-group"
                className="field full"
                aria-describedby={errors.services ? 'services-error' : undefined}
              >
                <legend>Requested services *</legend>
                <div className="checkbox-grid">
                  {serviceOptions.map((service) => (
                    <label className="checkbox-label" key={service}>
                      <input type="checkbox" name="services" value={service} />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
                {errors.services && (
                  <p className="field-error" id="services-error">
                    {errors.services}
                  </p>
                )}
              </fieldset>
              <Field
                name="trade"
                label="Trade / scope of work"
                required
                full
                options={tradeOptions}
                help="Select the trade you need and describe any additional requirements below."
                error={errors.trade}
              />
              <Field
                name="scope"
                label="Approximate scope"
                required
                full
                type="textarea"
                maxLength={500}
                help="High-level project size and requirements only; 500 characters maximum."
                error={errors.scope}
              />
            </>
          )}
          <Field
            name="message"
            defaultValue={serviceInquiryMessage(params.get('service'))}
            label="Message"
            required
            full
            type="textarea"
            maxLength={3000}
            help="3,000 characters maximum. Please share business context only."
            error={errors.message}
          />
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" autoComplete="off" tabIndex={-1} />
        </div>
        <p className="sensitive-notice">
          {googleDelivery ? (
            'Business information only. Do not include confidential drawings, passwords, payment details or other sensitive information. Share project files through an agreed channel after initial contact.'
          ) : (
            <>
              Business information only. Do not include confidential drawings, patient records,
              protected health information (PHI), provider credentials or other sensitive
              information. Secure document transfer can be arranged after initial contact.
            </>
          )}
        </p>
        <div className="consent">
          <label className="checkbox-label" htmlFor="consent">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
            />
            <span>
              I consent to being contacted about this inquiry and the handling of my information as
              described in the <Link href="/privacy">Privacy notice</Link>. *
            </span>
          </label>
          {errors.consent && (
            <p className="field-error" id="consent-error">
              {errors.consent}
            </p>
          )}
        </div>
        <button className="button form-submit" disabled={sending} type="submit">
          {sending ? 'Sending inquiry…' : kind === 'quote' ? 'Request an estimate' : 'Send inquiry'}
        </button>
        {result && (
          <div ref={resultRef} tabIndex={-1} role="alert" className="form-result error">
            {result.message}
            {googleDelivery && (
              <p>
                <a href={yamContact.googleForm.viewUrl}>Open the inquiry form directly</a>
              </p>
            )}
          </div>
        )}
      </form>
    </>
  );
}
