import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleInquiryFields } from '../lib/google-inquiry.ts';
import { validateInquiry } from '../lib/validation.ts';
import { yamContact } from '../content/yam.ts';

test('Google Forms preserves validated contact and quotation details without URL data', () => {
  const validation = validateInquiry({
    kind: 'quote',
    name: 'Example Contact',
    email: 'contact@example.com',
    organization: 'Example & Co',
    phone: '+1 202 555 0148',
    projectName: 'Example project',
    projectType: 'Commercial',
    location: 'Newark, DE',
    deadline: '2027-02-01',
    services: ['Quantity takeoffs', 'Material takeoffs'],
    trade: 'Flooring',
    scope: 'Ground floor\n2,000 square feet',
    message: 'Please review flooring & finishes.',
    consent: true,
  });
  assert.ok(validation.success);
  const fields = googleInquiryFields(validation.data);
  const map = yamContact.googleForm.fields;
  assert.equal(fields[map.name], 'Example Contact');
  assert.equal(fields[map.email], 'contact@example.com');
  assert.equal(fields[map.organization], 'Example & Co');
  assert.equal(fields[map.phone], '+1 202 555 0148');
  assert.equal(fields[map.kind], 'Estimate request');
  assert.equal(fields[map.services], 'Quantity takeoffs, Material takeoffs');
  for (const detail of [
    'Example project',
    'Commercial',
    'Newark, DE',
    '2027-02-01',
    'Flooring',
    '2,000 square feet',
  ])
    assert.ok(fields[map.project].includes(detail));
  assert.equal(fields[map.message], validation.data.message);
  assert.equal(fields[map.consent], yamContact.googleForm.consentValue);
  assert.equal(new URL(yamContact.googleForm.action).search, '');
  assert.ok(Object.keys(fields).every((key) => /^entry\.\d+$/.test(key)));
});
