import { yamContact } from '../content/yam.ts';
import type { Inquiry } from './validation.ts';

// Use ordinary browser POST navigation so Google's real confirmation is the receipt.
// Never infer success from an opaque cross-origin fetch or iframe load.
export function googleInquiryFields(data: Inquiry): Record<string, string> {
  const fields = yamContact.googleForm.fields;
  const details = [
    ['Source', 'YAM Estimation website'],
    ['Area of interest', data.interest],
    ['Project name', data.projectName],
    ['Project type', data.projectType],
    ['Project city / state', data.location],
    ['Requested deadline', data.deadline],
    ['Trade / scope of work', data.trade],
    ['Approximate scope', data.scope],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  return {
    [fields.name]: data.name,
    [fields.email]: data.email,
    [fields.organization]: data.organization,
    [fields.phone]: data.phone,
    [fields.kind]: data.kind === 'quote' ? 'Estimate request' : 'General inquiry',
    [fields.services]: data.services.join(', '),
    [fields.project]: details,
    [fields.message]: data.message,
    [fields.consent]: data.consent ? yamContact.googleForm.consentValue : '',
  };
}
