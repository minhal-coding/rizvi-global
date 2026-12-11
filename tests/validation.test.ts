import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  interestOptions,
  projectTypes,
  serviceOptions,
  validateInquiry,
} from '../lib/validation.ts';

export const general = {
  kind: 'general',
  name: 'Example Contact',
  email: 'contact@example.com',
  organization: 'Example Company',
  interest: interestOptions[0],
  message: 'Please discuss a construction estimating scope.',
  consent: true,
};
export const quote = {
  ...general,
  kind: 'quote',
  interest: '',
  projectName: 'Example project',
  projectType: projectTypes[0],
  trade: 'To be scoped',
  scope: 'High-level project scope',
  services: [serviceOptions[0]],
  deadline: '2027-01-20',
};
test('valid general and quote inquiries normalize whitespace and ignore unknown fields', () => {
  const result = validateInquiry({
    ...general,
    name: '  Example Contact  ',
    unexpected: 'discard',
  });
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, 'Example Contact');
    assert.equal('unexpected' in result.data, false);
  }
  assert.equal(validateInquiry(quote).success, true);
});
test('required general fields and contact consent are enforced', () => {
  for (const field of ['name', 'email', 'organization', 'interest', 'message', 'consent'])
    assert.equal(validateInquiry({ ...general, [field]: '' }).success, false, field);
  assert.equal(validateInquiry({ ...general, consent: 'true' }).success, false);
});
test('quote requires project type, name, services, trade and approximate scope', () => {
  for (const field of ['projectName', 'projectType', 'trade', 'scope'])
    assert.equal(validateInquiry({ ...quote, [field]: '' }).success, false, field);
  assert.equal(validateInquiry({ ...quote, services: [] }).success, false);
});
test('invalid types, enum values and unknown services are rejected', () => {
  for (const payload of [
    null,
    [],
    'text',
    123,
    { ...general, name: [] },
    { ...general, interest: 'unknown' },
    { ...quote, services: ['unapproved'] },
    { ...quote, projectType: 'unknown' },
    { ...general, kind: 'unknown' },
  ])
    assert.equal(validateInquiry(payload).success, false);
});
test('header injection and control characters are rejected while multiline messages work', () => {
  assert.equal(
    validateInquiry({ ...general, email: 'contact@example.com\r\nBcc: x@example.com' }).success,
    false,
  );
  assert.equal(validateInquiry({ ...general, name: 'Contact\nInjected' }).success, false);
  assert.equal(validateInquiry({ ...general, message: 'First line\nSecond line' }).success, true);
});
test('field lengths are limited', () => {
  for (const [field, length] of [
    ['name', 101],
    ['email', 255],
    ['organization', 161],
    ['message', 3001],
    ['phone', 41],
  ] as const)
    assert.equal(
      validateInquiry({ ...general, [field]: 'a'.repeat(length) }).success,
      false,
      field,
    );
});
test('deadline rejects impossible and malformed dates', () => {
  for (const deadline of ['2027-02-30', 'tomorrow', '2027-13-01'])
    assert.equal(validateInquiry({ ...quote, deadline }).success, false);
  assert.equal(validateInquiry({ ...quote, deadline: '' }).success, true);
});
