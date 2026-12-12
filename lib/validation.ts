import { divisionNames } from '../content/division-names.ts';

export const interestOptions = [
  divisionNames.construction,
  `${divisionNames.healthcare} · Planning inquiry`,
  divisionNames.technology,
  'General business inquiry',
] as const;
export const serviceOptions = [
  'Quantity takeoffs',
  'Material takeoffs',
  'Cost estimation',
  'Bid preparation support',
  'Full construction takeoff',
  'Project scheduling support',
  'Revisions & scope changes',
] as const;
export const tradeOptions = [
  'Painting',
  'Flooring',
  'Drywall & framing',
  'Roofing',
  'Full construction / multiple trades',
  'Other / scope review',
] as const;
export const projectTypes = [
  'Residential',
  'Commercial',
  'Mixed use',
  'Other / to be discussed',
] as const;

export type InquiryKind = 'general' | 'quote';
export type Inquiry = {
  kind: InquiryKind;
  name: string;
  email: string;
  organization: string;
  phone: string;
  interest: string;
  projectName: string;
  projectType: string;
  location: string;
  services: string[];
  trade: string;
  scope: string;
  deadline: string;
  message: string;
  consent: true;
  website: string;
};
export type ValidationResult =
  { success: true; data: Inquiry } | { success: false; errors: Record<string, string> };
export const EMAIL = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;

export function validateInquiry(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    return { success: false, errors: { form: 'Please provide a valid inquiry.' } };
  const value = input as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const text = (key: string, max: number, required = false, multiline = false): string => {
    const raw = value[key];
    if (raw !== undefined && typeof raw !== 'string') {
      errors[key] = 'Please enter text.';
      return '';
    }
    const str = typeof raw === 'string' ? raw.trim() : '';
    if (required && !str) errors[key] = 'This field is required.';
    else if (str.length > max) errors[key] = `Please use ${max} characters or fewer.`;
    else if (multiline ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(str) : /[\x00-\x1f\x7f]/.test(str))
      errors[key] = 'Please remove unsupported characters.';
    return str;
  };
  const kind = value.kind === 'quote' ? 'quote' : 'general';
  if (value.kind !== 'general' && value.kind !== 'quote')
    errors.kind = 'Please select a valid inquiry type.';
  const name = text('name', 100, true);
  const email = text('email', 254, true);
  if (email && !EMAIL.test(email)) errors.email = 'Enter a valid email address.';
  const organization = text('organization', 160, true);
  const phone = text('phone', 40);
  const interest = text('interest', 80, kind === 'general');
  if (
    kind === 'general' &&
    interest &&
    !interestOptions.includes(interest as (typeof interestOptions)[number])
  )
    errors.interest = 'Choose an area of interest.';
  const projectName = text('projectName', 160, kind === 'quote');
  const projectType = text('projectType', 80, kind === 'quote');
  if (
    kind === 'quote' &&
    projectType &&
    !projectTypes.includes(projectType as (typeof projectTypes)[number])
  )
    errors.projectType = 'Choose a project type.';
  const location = text('location', 160);
  const trade = text('trade', 160, kind === 'quote');
  const scope = text('scope', 500, kind === 'quote', true);
  const deadline = text('deadline', 10);
  if (
    deadline &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
      Number.isNaN(Date.parse(deadline)) ||
      new Date(deadline).toISOString().slice(0, 10) !== deadline)
  )
    errors.deadline = 'Enter a valid date.';
  const message = text('message', 3000, true, true);
  const website = text('website', 200);
  let services: string[] = [];
  if (value.services !== undefined) {
    if (
      !Array.isArray(value.services) ||
      value.services.length > serviceOptions.length ||
      value.services.some(
        (x) =>
          typeof x !== 'string' || !serviceOptions.includes(x as (typeof serviceOptions)[number]),
      )
    )
      errors.services = 'Choose services from the list.';
    else services = [...new Set(value.services as string[])];
  }
  if (kind === 'quote' && !services.length)
    errors.services = 'Select at least one requested service.';
  if (value.consent !== true)
    errors.consent = 'Please consent to being contacted about this inquiry.';
  if (Object.keys(errors).length) return { success: false, errors };
  return {
    success: true,
    data: {
      kind,
      name,
      email,
      organization,
      phone,
      interest,
      projectName,
      projectType,
      location,
      services,
      trade,
      scope,
      deadline,
      message,
      consent: true,
      website,
    },
  };
}
